import { RESEARCH_BENCHMARKS, RESEARCH_STORY } from "@/content/site";
import { ArrowDown, ScanSearch, Network, Puzzle, CodeXml } from "lucide-react";

type Card = (typeof RESEARCH_STORY.cards)[number];

/** The loop runs clockwise: generate, verify, generalize, back to reuse. Each arc stops
 *  short of its node so the arrowhead lands in open space instead of on the dot. */
const AGENT_ARCS = [
  "M276 42 Q350 42 414.7 132",
  "M414.8 158.1 Q350 250 276 250",
  "M244 250 Q170 250 105.2 131.9",
  "M105.3 132 Q170 42 244 42",
];
const AGENT_NODES = [
  { x: 260, y: 42 },
  { x: 424, y: 145 },
  { x: 260, y: 250 },
  { x: 96, y: 145 },
];
/** Labels sit outside the loop — above, right, below, left — so no word crosses a line. */
const AGENT_LABELS = [
  { x: 260, y: 24 },
  { x: 466, y: 150 },
  { x: 260, y: 278 },
  { x: 54, y: 150 },
];

export function ResearchDiagram({ card }: { card: Card }) {
  const arrow = `url(#arrow-${card.id})`;
  if (card.id === "skills") {
    const icons = [ScanSearch, Network, Puzzle, CodeXml];
    return <div className="lab-panel lab-panel-skills">
      <span className="lab-panel-label">{card.panelLabel}</span>
      <div className="lab-sandbox">
        <p className="lab-sandbox-cadence">ONE RUN PER USER, EVERY NIGHT</p>
        <ol className="lab-sandbox-steps">{card.steps?.map((step, i) => {
          const Icon = icons[i] ?? CodeXml;
          return <li key={step.label}>
            <span className={`lab-sandbox-icon lab-sandbox-icon-${i}`}><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
            <div><h4>{step.label}</h4><p>{step.detail}</p></div>
            {i < (card.steps?.length ?? 0) - 1 && <ArrowDown className="lab-sandbox-arrow" size={16} aria-hidden="true" />}
          </li>;
        })}</ol>
        <p className="lab-sandbox-log">EVERY STEP LOGGED · REPLAY THE “WHY” NODE BY NODE</p>
      </div>
    </div>;
  }
  return <div className={`lab-panel lab-panel-${card.id}`}>
    <span className="lab-panel-label">{card.panelLabel}</span>
    <svg className="lab-diagram" viewBox="0 0 520 310" role="img" aria-label={`${card.title}: ${card.panelLabel}`}>
      <defs>
        <pattern id={`grid-${card.id}`} width="26" height="26" patternUnits="userSpaceOnUse"><path d="M 26 0 L 0 0 0 26" className="lab-grid-path" fill="none" /></pattern>
        <marker id={`arrow-${card.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" className="lab-arrow" /></marker>
      </defs>
      <rect x="0" y="0" width="520" height="310" fill={`url(#grid-${card.id})`} />
      {card.id === "fusion" && <>
        <path d="M280 28V275" className="lab-guide" />
        {card.signals?.map((label, i) => <g key={label} className={`lab-signal lab-signal-${i}`}>
          <text x="24" y={51 + i * 49} className="lab-svg-label">{label}</text>
          <path pathLength="1" className="lab-draw lab-signal-path" d={`M132 ${46 + i * 49} l14 -7 11 14 12 -22 12 28 12 -14 13 1 H245 C285 ${46 + i * 49}, 295 145, 347 145`} />
          <circle r="3" className="lab-particle"><animateMotion dur={`${3 + i * .25}s`} repeatCount="indefinite" path={`M132 ${46 + i * 49} H245 C285 ${46 + i * 49},295 145,347 145`} /></circle>
        </g>)}
        <circle cx="370" cy="145" r="23" className="lab-core" /><path d="M362 145h16m-8-8v16" className="lab-guide" />
        <text x="370" y="195" textAnchor="middle" className="lab-svg-label">{card.output}</text>
        <text x="280" y="297" textAnchor="middle" className="lab-svg-small">t</text>
      </>}
      {card.id === "agent" && <>
        {AGENT_ARCS.map((d) => <path key={d} pathLength="1" d={d} className="lab-draw lab-arrowed lab-loop" markerEnd={arrow} />)}
        {card.stages?.map((stage, i) => {
          const node = AGENT_NODES[i], label = AGENT_LABELS[i];
          if (!node || !label) return null;
          return <g key={stage} className={`lab-node lab-node-${i}`}>
            <circle cx={node.x} cy={node.y} r="7" />
            <text x={label.x} y={label.y} textAnchor="middle" className="lab-svg-label">{stage}</text>
          </g>;
        })}
        <text x="260" y="144" textAnchor="middle" className="lab-svg-label">{card.center}</text>
        <text x="260" y="171" textAnchor="middle" className="lab-svg-small">97 / 2,500 HLE inferences</text>
      </>}
      {card.id === "evidence" && RESEARCH_BENCHMARKS.map((b,i) => <g key={b.label}>
        <text x="24" y={50+i*49} className="lab-svg-label">{b.label}</text>
        <path d={`M115 ${45+i*49}H407`} className="lab-bar-track" />
        <path pathLength="1" d={`M115 ${45+i*49}h${b.score*3.4}`} className={`lab-draw lab-bar lab-bar-${i}`} />
        <text x="424" y={42+i*49} className="lab-svg-score">{b.score.toFixed(1)}</text><text x="424" y={58+i*49} className="lab-svg-small">{b.rank}</text>
      </g>)}
    </svg>
    {card.footnote && <span className="lab-panel-footnote">{card.footnote}</span>}
  </div>;
}
