import { useEffect, useRef } from "react";
import { hintSweep, usesAutomaticHints } from "./hint-path";
import { HINT_PALETTE } from "./hint-palette";

const WORDS = ["context", "sleep 6h", "ukulele", "3 calls", "next week", "coffee", "hr 92", "memory", "music", "insight", "focus", "family", "11:00", "walk", "pattern", "action"];

/** Shared, viewport-paused pointer field for the opening and closing invitation. */
export function HintField({ invitation = false }: { invitation?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const css = getComputedStyle(document.documentElement);
    const palette = HINT_PALETTE.map(v => css.getPropertyValue(v).trim());
    const ink = css.getPropertyValue("--ink").trim();
    const size = 34;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    let w = 0, h = 0, cols = 0, rows = 0, frame = 0, time = 0, visible = false;
    let lastFrame = 0;
    let heat = new Float32Array(0);
    let seeds = new Uint8Array(0);
    const labels = new Map<string, { lines: string[]; fontSize: number }>();
    const labelLayout = (text: string, tileSize: number) => {
      const available = Math.floor(tileSize) - 6;
      const key = `${text}:${available}`;
      const cached = labels.get(key);
      if (cached) return cached;
      // Keep phrases inside their own tile, not over neighbouring grid cells.
      const lines = text.split(" ");
      let fontSize = 8;
      ctx.font = `500 ${fontSize}px 'Geist Mono', monospace`;
      while (fontSize > 6 && lines.some(line => ctx.measureText(line).width > available)) {
        fontSize -= 0.5;
        ctx.font = `500 ${fontSize}px 'Geist Mono', monospace`;
      }
      const layout = { lines, fontSize };
      if (lines.some(line => ctx.measureText(line).width > available)) return null;
      labels.set(key, layout);
      return layout;
    };
    const pointer = { x: -999, y: -999, tx: -999, ty: -999, active: false };
    const resize = () => {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / size); rows = Math.ceil(h / size);
      heat = new Float32Array(cols * rows);
      seeds = new Uint8Array(cols * rows).map(() => Math.floor(Math.random() * 255));
      if (time === 0) { const start = hintSweep(0, true, w); pointer.x = w * start.x; pointer.y = h * start.y; }
    };
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      if (usesAutomaticHints(window.innerWidth, touch) || e.pointerType === "touch") return;
      pointer.active = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (pointer.active) { pointer.tx = e.clientX - r.left; pointer.ty = e.clientY - r.top; }
    };
    const draw = (now: number) => {
      if (!visible) return;
      const delta = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0;
      lastFrame = now;
      // Let the opening loader lift before the first visible sweep.
      if (!document.querySelector('[data-opening-loader="true"]:not(.is-opening)')) time += delta;
      const automatic = usesAutomaticHints(window.innerWidth, touch);
      if (automatic || !pointer.active) {
        const path = hintSweep(time, automatic || invitation, w);
        pointer.tx = w * path.x;
        pointer.ty = h * path.y;
        // Automatic wraps happen outside the frame, never interpolated across it.
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      } else {
        pointer.x += (pointer.tx - pointer.x) * 0.12;
        pointer.y += (pointer.ty - pointer.y) * 0.12;
      }
      ctx.clearRect(0, 0, w, h);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i, seed = seeds[k] ?? 0;
        const x = i * size + size / 2, y = j * size + size / 2;
        const target = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 170);
        const previous = heat[k] ?? 0;
        const value = previous + (target - previous) * (target > previous ? 0.25 : 0.03);
        heat[k] = value;
        if (value < 0.04 || seed % 3 === 0) continue;
        ctx.globalAlpha = Math.min(0.9, value * (invitation ? 0.68 : 1.2));
        ctx.fillStyle = palette[Math.floor(seed * palette.length / 255)] ?? ink;
        const s = (size - 2) * Math.min(1, value * 1.3);
        ctx.beginPath();
        if (seed % 4 === 0) ctx.arc(x, y, s / 2, 0, Math.PI * 2);
        else ctx.rect(x - s / 2, y - s / 2, s, s);
        ctx.fill();
        if (value > 0.72 && seed % 5 === 1 && seed % 4 !== 0) {
          const layout = labelLayout(WORDS[seed % WORDS.length] ?? "", s);
          if (!layout) continue;
          ctx.save();
          ctx.beginPath();
          ctx.rect(x - s / 2 + 3, y - s / 2 + 3, s - 6, s - 6);
          ctx.clip();
          ctx.globalAlpha = Math.min(1, (value - 0.72) * (invitation ? 3 : 5));
          ctx.fillStyle = ink;
          ctx.font = `500 ${layout.fontSize}px 'Geist Mono', monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const lineHeight = layout.fontSize + 2;
          layout.lines.forEach((line, index) => ctx.fillText(line, x, y + (index - (layout.lines.length - 1) / 2) * lineHeight));
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(cv);
    const visibility = new IntersectionObserver(([entry]) => {
      const next = entry?.isIntersecting ?? false;
      if (next && !visible) { visible = true; lastFrame = 0; frame = requestAnimationFrame(draw); }
      else if (!next) { visible = false; cancelAnimationFrame(frame); }
    });
    visibility.observe(cv);
    window.addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); window.removeEventListener("pointermove", move); };
  }, [invitation]);
  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}