import { useEffect, useRef, type CSSProperties } from "react";
import { SplitLines, useScrollProgress } from "./motion";
import { aboutPresentation } from "./about-sequence";
import { AboutJourney } from "./AboutJourney";
import { GravityBox } from "./GravityBox";

export function AboutOpening({ steps }: { steps: { t: string; b: string; c: string }[] }) {
  const { ref, p } = useScrollProgress<HTMLDivElement>();
  const { reveal, openingBlur, handoff, journey } = aboutPresentation(p);
  const purposeRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = purposeRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const word of el.querySelectorAll<HTMLElement>("[data-purpose-word]")) {
      const rect = word.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - window.innerWidth / 2) / (window.innerWidth / 2);
      word.style.filter = `blur(${(1 - reveal) * (2 + distance * 18)}px)`;
    }
  }, [reveal]);
  return <div ref={ref} className="about-opening-scroll" style={{ "--opening-exit": handoff, "--opening-blur": openingBlur, "--purpose-reveal": reveal } as CSSProperties}>
    <div className="about-opening-stage">
      <div className="about-opening-intro">
        <GravityBox />
        <header className="about-frame about-header">
          <h1 className="about-title"><SplitLines lines={["Make time for what", "keeps coming up."]} /></h1>
          <p className="about-label font-hand">Why we're building Phinlo</p>
        </header>
        <div className="about-frame about-opening-layers">
        <p className="about-opening-observation">
          A busy day can leave you with a clear memory of what happened and only a vague sense of what mattered. A project question keeps resurfacing. A routine feels harder than it used to. Something you want to get back to keeps moving to next week.
        </p>
        </div>
      </div>
      <section className="about-purpose-scene" aria-label="Why we’re building Phinlo" aria-hidden={reveal === 0}>
        <div className="about-frame">
          <p ref={purposeRef} className="about-opening-purpose">{"We’re building Phinlo to help you notice those patterns, choose which ones deserve your attention, and take a small step when you’re ready.".split(" ").map((word, i) => <span key={i} data-purpose-word>{word === "Phinlo" ? <span className="brand-word">Phinlo</span> : word}{" "}</span>)}</p>
        </div>
      </section>
      <div className="about-opening-handoff" style={{ visibility: handoff > 0 ? "visible" : "hidden" }}>
        <AboutJourney steps={steps} p={journey} />
      </div>
    </div>
  </div>;
}