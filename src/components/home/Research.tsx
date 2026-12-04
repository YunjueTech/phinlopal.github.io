import { RESEARCH_STORY } from "@/content/site";
import { PillButton } from "@/components/site/Shell";
import { SplitLines, useInView } from "@/components/site/motion";
import { ResearchDiagram } from "./ResearchDiagram";

function ResearchCard({ card, index }: { card: (typeof RESEARCH_STORY.cards)[number]; index: number }) {
  const { ref, inView } = useInView<HTMLElement>(0.12);
  return <article ref={ref} className={`lab-card lab-card-${card.id} ${inView ? "is-in" : ""}`} data-order={index}>
    <ResearchDiagram card={card} />
    <div className="lab-copy">
      <span className="lab-label">{card.label}</span>
      <h3>{card.title}</h3>
      <ol>{card.points.map((point, i) => {
        const parts = point.split(" — ");
        const term = parts[0] ?? "";
        const body = parts.slice(1);
        return <li key={point}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          {body.length ? <span><b className="lab-term">{term}</b>{" — "}{body.join(" — ")}</span> : <span>{point}</span>}
        </li>;
      })}</ol>
    </div>
  </article>;
}

export function Research() {
  return (
    <section id="research" className="research-lab" aria-labelledby="research-title">
      <div className="lab-inner">
        <header className="lab-heading">
          <span className="lab-eyebrow"><span>04</span>{RESEARCH_STORY.label}</span>
          <h2 id="research-title"><SplitLines lines={RESEARCH_STORY.headline} /></h2>
          <p>{RESEARCH_STORY.body}</p>
          <div className="lab-heading-actions">
            <PillButton to="/journal" variant="lime">{RESEARCH_STORY.sourceLabel}</PillButton>
          </div>
        </header>
        <div className="lab-bento">{RESEARCH_STORY.cards.map((card,index) => <ResearchCard key={card.id} card={card} index={index} />)}</div>
        <footer className="lab-trust"><span className="lab-label">{RESEARCH_STORY.privacyLabel}</span><h3>{RESEARCH_STORY.privacy}</h3></footer>
      </div>
    </section>
  );
}
