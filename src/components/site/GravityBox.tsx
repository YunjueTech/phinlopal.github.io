import { useEffect, useRef } from "react";
import type { Body, Vector } from "matter-js";

/** 12 of 15 shapes use blue/green (lime, sky, aqua) so they dominate. */
export const GRAVITY_SHAPES = [{ kind: 0, color: 0 }, { kind: 1, color: 2 }, { kind: 2, color: 1 }, { kind: 3, color: 5 }, { kind: 4, color: 3 }, { kind: 5, color: 0 }, { kind: 6, color: 1 }, { kind: 7, color: 5 }, { kind: 1, color: 0 }, { kind: 2, color: 4 }, { kind: 0, color: 1 }, { kind: 4, color: 0 }, { kind: 5, color: 5 }, { kind: 3, color: 1 }, { kind: 7, color: 0 }];

/** Wire-framed box that expands on load; pastel shapes inside fall under gravity (matter-js, client-only). */
export function GravityBox() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let raf = 0, alive = true, cleanup = () => {};
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("matter-js").then((M) => {
      if (!alive) return;
      const ctx = canvas.getContext("2d");
      const host = canvas.parentElement;
      if (!ctx || !host) return;
      const css = getComputedStyle(document.documentElement);
      const col = (n: string) => css.getPropertyValue(n).trim();
      const ink = col("--ink");
      const hair = col("--hairline") || ink;
      const palette = ["--lime", "--sky", "--coral", "--peach", "--acid", "--hint-logo-aqua"].map(col);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      let W = 0, H = 0;
      const resize = () => {
        W = canvas.clientWidth; H = canvas.clientHeight;
        canvas.width = W * dpr; canvas.height = H * dpr;
      };
      resize();
      const engine = M.Engine.create();
      engine.gravity.y = 1;
      const T = 400;
      const walls = [
        M.Bodies.rectangle(0, 0, 10, 10, { isStatic: true }),
        M.Bodies.rectangle(0, 0, 10, 10, { isStatic: true }),
        M.Bodies.rectangle(0, 0, 10, 10, { isStatic: true }),
        M.Bodies.rectangle(0, 0, 10, 10, { isStatic: true }),
      ] as const;
      M.Composite.add(engine.world, [...walls]);
      const start = performance.now();
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);
      const boxAt = (k: number) => {
        const s = 0.62 + 0.38 * k;
        const bw = (W - 2) * s, bh = (H - 2) * s;
        const cx = W / 2, cy = H / 2;
        return { x0: cx - bw / 2, y0: cy - bh / 2, x1: cx + bw / 2, y1: cy + bh / 2 };
      };
      const placeWalls = (b: ReturnType<typeof boxAt>) => {
        const cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, w = b.x1 - b.x0, h = b.y1 - b.y0;
        const set = (body: Body, x: number, y: number, ww: number, hh: number) => {
          M.Body.setPosition(body, { x, y });
          M.Body.setVertices(body, M.Vertices.fromPath(`${-ww/2} ${-hh/2} ${ww/2} ${-hh/2} ${ww/2} ${hh/2} ${-ww/2} ${hh/2}`, body));
          M.Body.setPosition(body, { x, y });
        };
        set(walls[0], cx, b.y1 + T / 2, w + T * 2, T);
        set(walls[1], cx, b.y0 - T / 2, w + T * 2, T);
        set(walls[2], b.x0 - T / 2, cy, T, h + T * 2);
        set(walls[3], b.x1 + T / 2, cy, T, h + T * 2);
      };
      const b0 = boxAt(reduced ? 1 : 0);
      placeWalls(b0);
      const bw = b0.x1 - b0.x0, bh = b0.y1 - b0.y0;
      const cols = 5, rows = 3, cw = bw / cols, ch = bh / rows, u = Math.min(bw / 6, ch) * 0.672;
      const shapes: Body[] = GRAVITY_SHAPES.map(({ kind, color }, i) => {
        const x = b0.x0 + cw * (i % cols + 0.5), y = b0.y0 + ch * (Math.floor(i / cols) + 0.5);
        const o = { restitution: 0.3, friction: 0.3, frictionAir: 0.012, angle: i * 0.7, render: { fillStyle: palette[color] ?? ink } };
        switch (kind) {
          case 0: return M.Bodies.circle(x, y, u, o);
          case 1: return M.Bodies.rectangle(x, y, u * 1.6, u * 1.6, o);
          case 2: return M.Bodies.polygon(x, y, 6, u, o);
          case 3: return M.Bodies.rectangle(x, y, u * 1.1, u * 1.8, o);
          case 4: return M.Bodies.polygon(x, y, 3, u * 1.1, o);
          case 5: return M.Bodies.rectangle(x, y, u * 2, u * 0.9, { ...o, chamfer: { radius: u * 0.44 } });
          case 6: return M.Bodies.polygon(x, y, 4, u, o);
          default: return M.Bodies.circle(x, y, u * 0.7, o);
        }
      });
      const onClick = (ev: MouseEvent) => {
        const r = canvas.getBoundingClientRect(), px = ev.clientX - r.left, py = ev.clientY - r.top;
        for (const s of shapes) {
          const dx = s.position.x - px, dy = s.position.y - py, d = Math.hypot(dx, dy) || 1;
          const hit = M.Query.point([s], { x: px, y: py }).length > 0;
          if (hit) { M.Body.setVelocity(s, { x: (Math.random() - 0.5) * 14, y: -12 }); M.Body.setAngularVelocity(s, (Math.random() - 0.5) * 0.5); }
          else if (d < u * 5) { const f = (1 - d / (u * 5)) * 12; M.Body.setVelocity(s, { x: s.velocity.x + (dx / d) * f, y: s.velocity.y + (dy / d) * f - 3 }); }
        }
      };
      host.addEventListener("click", onClick);
      M.Composite.add(engine.world, shapes);
      let last = performance.now(), visible = true;
      const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; });
      io.observe(canvas);
      const draw = (b: ReturnType<typeof boxAt>) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        for (const s of shapes) {
          ctx.beginPath();
          s.vertices.forEach((v: Vector, i: number) => (i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)));
          ctx.closePath();
          ctx.fillStyle = s.render.fillStyle || ink;
          ctx.globalAlpha = 0.42;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = hair; ctx.lineWidth = 1;
        ctx.strokeRect(b.x0 + 0.5, b.y0 + 0.5, b.x1 - b.x0 - 1, b.y1 - b.y0 - 1);
        ctx.fillStyle = ink;
        for (const [x, y] of ([[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]] as [number, number][])) ctx.fillRect(x - 3.5, y - 3.5, 7, 7);
      };
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (!visible) { last = now; return; }
        const k = reduced ? 1 : ease(Math.min(1, (now - start - 300) / 1400 > 0 ? (now - start - 300) / 1400 : 0));
        const b = boxAt(k);
        placeWalls(b);
        if (!reduced) M.Engine.update(engine, Math.min(32, now - last));
        last = now;
        draw(b);
      };
      if (reduced) { for (let i = 0; i < 240; i++) M.Engine.update(engine, 16); }
      raf = requestAnimationFrame(tick);
      const onResize = () => resize();
      window.addEventListener("resize", onResize);
      cleanup = () => { host.removeEventListener("click", onClick); io.disconnect(); window.removeEventListener("resize", onResize); M.Engine.clear(engine); };
    });
    return () => { alive = false; cancelAnimationFrame(raf); cleanup(); };
  }, []);
  return <canvas ref={canvasRef} className="about-gravity" aria-hidden="true" />;
}
