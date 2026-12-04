import { useEffect, useRef } from "react";
import { HintField } from "@/components/site/HintField";
import { PillButton, scrollToId } from "@/components/site/Shell";
import { SplitLines, Reveal } from "@/components/site/motion";

export function Hero() {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const alignMarkers = () => {
      const bounds = el.getBoundingClientRect();
      const origin = section.getBoundingClientRect();
      const cell = parseFloat(getComputedStyle(section).getPropertyValue("--hero-grid-cell"));
      const lift = parseFloat(getComputedStyle(section).getPropertyValue("--space-5"));
      if (!Number.isFinite(cell) || !Number.isFinite(lift)) return;
      const x = bounds.left - origin.left;
      const y = bounds.top - origin.top;
      el.querySelectorAll<HTMLElement>(".hero-grid-marker").forEach((marker, index) => {
        const cornerX = x + (index % 2 ? bounds.width : 0);
        const cornerY = y + (index < 2 ? -lift : bounds.height);
        marker.style.setProperty("--marker-x", `${Math.round(cornerX / cell) * cell + 0.5 - x}px`);
        marker.style.setProperty("--marker-y", `${Math.round(cornerY / cell) * cell + 0.5 - y}px`);
      });
    };
    const observer = new ResizeObserver(alignMarkers);
    observer.observe(el);
    observer.observe(section);
    alignMarkers();
    return () => observer.disconnect();
  }, []);

  return (
    <section className="home-hero relative min-h-[100svh] overflow-hidden bg-grid">
      <HintField />
      <div className="pointer-events-none relative mx-auto flex min-h-[100svh] w-[88%] flex-col justify-center pb-12 pt-24 md:w-[80%]">
        <div ref={frame} className="relative py-10 md:py-14">
          {["top-left", "top-right", "bottom-left", "bottom-right"].map((corner) => (
            <span key={corner} aria-hidden="true" className="hero-grid-marker absolute size-[7px] bg-ink" />
          ))}
          <Reveal className="mb-6 px-1 md:px-10 hero-raised-label">
            <span className="font-hand text-[length:var(--type-28)]">Meet Phinlo —</span>
          </Reveal>
          <h1 className="hero-raised px-1 font-title text-[length:var(--type-44)] md:text-[length:var(--type-80)] xl:text-[length:var(--type-112)] leading-[1.02] font-medium md:px-10">
            <SplitLines className="hidden md:block" lines={["Your life has been", "dropping hints."]} />
            <SplitLines className="block md:hidden" lines={["Your life has", "been dropping", "hints."]} />
          </h1>
          <div className="mt-10 flex flex-col gap-8 px-1 md:flex-row md:items-end md:justify-between md:px-10">
            <Reveal delay={400} className="max-w-md text-lg leading-snug md:text-xl">
              A personal AI that helps you notice what matters in everyday life — and find a way forward.
            </Reveal>
            <Reveal delay={550} className="pointer-events-auto flex flex-wrap items-center gap-3 md:shrink-0">
              <PillButton onClick={() => scrollToId("life-context")}>See how it works</PillButton>
              <PillButton variant="ghost" to="/" hash="early-access">Join the beta</PillButton>
            </Reveal>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="hero-glass-row" />
    </section>
  );
}
