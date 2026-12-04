import { useEffect, useRef } from "react";
import type React from "react";
import { GROW, colorBg } from "@/content/site";
import { SectionLabel } from "@/components/site/Shell";
import { Reveal } from "@/components/site/motion";
import growNotices from "@/assets/grow-notices.webp.asset.json";
import growLearns from "@/assets/grow-learns.webp.asset.json";
import growAdapts from "@/assets/grow-adapts.webp.asset.json";

/** Sticky top per card: never higher than the card's bottom fitting the screen, so tall cards fully show before the next covers them. */
function useStackTops() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const update = () => {
      root.querySelectorAll<HTMLElement>(".grow-stack").forEach((el, i) => {
        const base = 110 + i * 22;
        const fit = window.innerHeight - el.offsetHeight - 16;
        el.style.setProperty("--stack-top", `${Math.min(base, fit)}px`);
      });
    };
    update();
    const ro = new ResizeObserver(update);
    root.querySelectorAll(".grow-stack").forEach((el) => ro.observe(el));
    window.addEventListener("resize", update);
    return () => { ro.disconnect(); window.removeEventListener("resize", update); };
  }, []);
  return ref;
}

const TITLE = [["Don't", "train", "it."], ["Just", "live."]];
const ART = [
  { ...growNotices, width: 1362, height: 656 },
  { ...growLearns, width: 1350, height: 650 },
  { ...growAdapts, width: 1350, height: 650 },
];

/** Title arrives oversized and settles; words far from the center stay soft until it lands. */
function ArrivingTitle() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    let frame = 0;
    const tick = () => {
      const vh = window.innerHeight, vw = window.innerWidth;
      const top = el.getBoundingClientRect().top;
      const q = Math.max(0, Math.min(1, (vh - top) / (vh * 0.75)));
      const e = 1 - Math.pow(1 - q, 3);
      el.style.transform = `scale(${2.3 - 1.3 * e})`;
      for (const w of words) {
        const r = w.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - vw / 2) / (vw / 2);
        const blur = Math.max(0, d - 0.15) * 26 * (1 - e);
        w.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "";
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <h2 ref={ref} data-handoff="title" className="grow-title font-title font-medium" style={{ transformOrigin: "50% 0", willChange: "transform" }}>
    {TITLE.map((line, i) => <span key={i} className="block">{line.map((w, k) => <span key={k} data-word className="inline-block">{w}{k < line.length - 1 ? "\u00a0" : ""}</span>)}</span>)}
  </h2>;
}

export function Grow() {
  const stackRef = useStackTops();
  return (
    <section className="relative overflow-x-clip bg-grid pb-24 pt-32">
      <div className="mx-auto max-w-[1180px] px-6">
        <SectionLabel n="03">Grow with you</SectionLabel>
        <div className="mt-8 text-center">
          <ArrivingTitle />
          <Reveal className="mx-auto mt-6 max-w-xl text-lg leading-snug text-ink-soft">
            Your priorities change. Your routines shift. Phinlo is designed to learn what matters to you and adapt the way it helps.
          </Reveal>
        </div>

        {/* handoff: the action card from 02 becomes the first skill card */}
        <Reveal className="handoff-chain mx-auto mt-16 flex max-w-xl items-center justify-center gap-4 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
          <span data-handoff="step" className="handoff-pill rounded-full border border-ink bg-lime-tint px-3 py-1 text-ink">One small step</span>
          <span className="handoff-line h-px flex-1 bg-ink" />
          <span className="handoff-word">becomes</span>
          <span className="handoff-line handoff-line-2 h-px flex-1 bg-ink" />
          <span className="handoff-skill rounded-full bg-ink px-3 py-1 text-lime">Your skill</span>
        </Reveal>

        <div ref={stackRef} className="relative mt-16">
          {GROW.map((g, i) => (
            <div key={g.step} className="grow-stack mb-10" style={{ "--stack-top": `${110 + i * 22}px` } as React.CSSProperties}>
              <article className="grow-card grid [--grow-pad:var(--space-6)] sm:[--grow-pad:var(--space-8)] xl:[--grow-pad:var(--space-12)] overflow-hidden rounded-[var(--radius-frame)] border border-ink/10 bg-card shadow-[var(--shadow-float)] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-[auto_auto]">
                <div className="order-1 flex min-w-0 flex-col p-[var(--grow-pad)] pb-0 lg:order-none lg:col-start-1 lg:row-start-1">
                  <span className="font-hand text-3xl">{i + 1}/<span className="text-xl">3</span></span>
                  <h3 className="grow-card-title mt-4 font-title font-medium">{g.step}</h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest text-ink-soft">{g.when}</p>
                  <p className="mt-8 text-xl leading-snug">{g.observe}</p>
                </div>
                <div className={`${colorBg[g.color]} order-3 flex min-w-0 items-start p-[var(--grow-pad)] pb-0 lg:order-none lg:col-start-3 lg:row-start-1 lg:items-end`}>
                  <img src={ART[i]?.url} width={ART[i]?.width} height={ART[i]?.height} alt="" className="grow-art w-full rounded-[var(--radius-card-2)]" decoding="async" />
                </div>
                <div className="order-2 flex min-w-0 items-stretch p-[var(--grow-pad)] lg:order-none lg:col-start-1 lg:row-start-2">
                  <div className="w-full rounded-[var(--radius-card-2)] border border-dashed border-ink/40 p-6 lg:p-8">
                    <p className="inline-block rounded-full bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-soft">{g.memoryLabel}</p>
                    <p className="mt-4 font-title text-2xl font-medium leading-tight tracking-tight">{g.memory}</p>
                  </div>
                </div>
                <div className="relative hidden items-center lg:col-start-2 lg:row-start-2 lg:flex" aria-hidden>
                  <span className="relative z-10 -mx-6 grid size-12 place-items-center rounded-full bg-ink text-xl text-lime">→</span>
                </div>
                <div className={`${colorBg[g.color]} order-4 flex min-w-0 items-stretch p-[var(--grow-pad)] lg:order-none lg:col-start-3 lg:row-start-2`}>
                  <div className="w-full rounded-[var(--radius-card-2)] bg-ink p-6 text-primary-foreground lg:p-8">
                    <p className="inline-block rounded-full bg-primary-foreground/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-lime">{g.skillLabel}</p>
                    <p className="mt-4 font-title text-2xl font-medium tracking-tight lg:text-3xl">{g.skill}</p>
                    <p className="mt-2 text-sm leading-relaxed opacity-75 lg:text-base">{g.skillBody}</p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
