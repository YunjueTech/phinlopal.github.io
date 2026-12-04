import type { CSSProperties } from "react";
import { aboutSequence } from "./about-sequence";
import { AboutArt } from "./AboutArt";


type Step = { t: string; b: string; c: string };

/** Expanding circles reveal the next page on the same reversible scroll clock. */
export function AboutJourney({ steps, p }: { steps: Step[]; p: number }) {
  const { second, third, active } = aboutSequence(p);
  return (
    <section className="about-journey">
      <div className="about-journey-stage">
        {steps.map((step, i) => {
          const entry = i === 1 ? second : i === 2 ? third : 1;
          const exit = i === 0 ? second : i === 1 ? third : 0;
          const style = { "--page-reveal": entry, "--page-exit": exit } as CSSProperties;
          return <article key={step.t} className={`about-journey-page about-journey-page-${i}${i === active ? " is-active" : ""}`} style={style}>
            <div className="about-frame about-journey-topline"><p className="about-label font-hand">From noticing to taking a step</p></div>
            <div className="about-frame about-journey-content">
              <div className="about-step-copy"><h2>{step.t}</h2><p>{step.b}</p></div>
              <div className="about-journey-art"><AboutArt step={i} /></div>
            </div>
          </article>;
        })}
        <div className="about-journey-pagination" aria-label={`Step ${active + 1} of 3`}>
          {steps.map((step, i) => <span key={step.t} className={i === active ? "is-active" : ""} />)}
        </div>
      </div>
    </section>
  );
}