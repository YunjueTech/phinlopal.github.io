import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react";

/** Adds .is-in when element enters the viewport (one-shot). */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: {
  children?: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  return (
    <Tag ref={ref} className={`reveal ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Line-by-line mask reveal for headlines. */
export function SplitLines({ lines, className = "", stagger = 90 }: { lines: (string | ReactNode)[]; className?: string; stagger?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.2);
  return (
    <span ref={ref} className={`${inView ? "is-in" : ""} ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="reveal-line">
          <span style={{ transitionDelay: `${i * stagger}ms` }}>{l}</span>
        </span>
      ))}
    </span>
  );
}

/** 0→1 progress of an element scrolling through a tall sticky container. */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const v = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        setP((prev) => (Math.abs(prev - v) > 0.001 ? v : prev));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return { ref, p };
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

/** Heading that arrives oversized and settles as it rises; words far from center stay blurred until it lands. */
export function ArrivingHeading({ lines, className = "" }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    let frame = 0;
    const tick = () => {
      const vh = window.innerHeight, vw = window.innerWidth;
      const q = Math.max(0, Math.min(1, (vh - el.getBoundingClientRect().top) / (vh * 0.75)));
      const e = 1 - Math.pow(1 - q, 3);
      el.style.transform = `scale(${(2.1 - 1.1 * e).toFixed(4)})`;
      for (const w of words) {
        const r = w.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - vw / 2) / (vw / 2);
        const blur = Math.max(0, d - 0.15) * 24 * (1 - e);
        w.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "";
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <h2 ref={ref} className={className} style={{ transformOrigin: "0 0", willChange: "transform" }}>
    {lines.map((line, i) => <span key={i} className="block">{line.split(" ").map((w, k, all) => <span key={k} data-word className="inline-block">{w}{k < all.length - 1 ? "\u00a0" : ""}</span>)}</span>)}
  </h2>;
}
