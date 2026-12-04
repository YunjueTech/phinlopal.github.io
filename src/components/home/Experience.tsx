import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { WEEK, EXPERIENCE_STORY } from "@/content/site";
import { Button } from "@/components/ui/button";
import { ContextGallery } from "./ContextGallery";
import { experienceNodePose, experienceSequence, experienceThreads } from "./experience-sequence";
import { ticketChoice, ticketHandoffDestination, type TicketChoice } from "./ticket-choice";
import calendarHeartArt from "@/assets/clue-calendar-heart-sticker.webp.asset.json";
import guitarArt from "@/assets/clue-guitar-sticker.webp.asset.json";
import coffeeArt from "@/assets/clue-coffee-sticker.webp.asset.json";
import ukuleleArt from "@/assets/ukulele-ticket.webp.asset.json";

const clueArt = [calendarHeartArt, coffeeArt, guitarArt];

function ClueNode({ reveal, index }: { reveal: number; index: number }) {
  const pose = experienceNodePose(reveal);
  return <span className={`experience-clue-node experience-clue-node-${index}`} aria-hidden="true" style={{ transform: `translate(-50%, -50%) translateY(${pose.lift}px) scale(${pose.scale}) rotate(${pose.rotation}deg)` }}>
    <img src={clueArt[index]?.url} alt="" draggable={false} />
  </span>;
}

export function InsightCard({ style, className = "" }: { style?: CSSProperties; className?: string }) {
  return <div className={`experience-insight ${className}`} style={style}>
    <p className="experience-card-label">{EXPERIENCE_STORY.insightLabel}</p>
    <p className="experience-card-copy">{EXPERIENCE_STORY.insight}</p>
    <span className="ticket-bulb" aria-hidden="true">💡</span>
  </div>;
}

export function ActionCard({ style, className = "", label = EXPERIENCE_STORY.actionLabel, onTry }: { style?: CSSProperties; className?: string; label?: string; onTry?: () => void }) {
  const [choice, setChoice] = useState<TicketChoice>(null);
  const decision = ticketChoice(choice);
  return <div className={`experience-action ${className}`} style={style}>
    <div className="ticket-arrows" aria-hidden="true"><span /><span /><span /><span /><span /></div>
    <p className="experience-card-label"><span className="ticket-direction" aria-hidden="true">→</span>{label}</p>
    <p className="experience-card-copy">{EXPERIENCE_STORY.action}</p>
    <div className="ticket-choice-slot">
      {decision.showButtons && <div className="experience-actions">
        <Button className="rounded-full" onClick={() => { setChoice("try"); if (ticketChoice("try").advance) onTry?.(); }}>{EXPERIENCE_STORY.tryLabel}</Button>
        <Button variant="outline" className="rounded-full border-ink bg-transparent glass-hover" onClick={() => setChoice("later")}>{EXPERIENCE_STORY.laterLabel}</Button>
      </div>}
      <p className="experience-choice" aria-live="polite">{decision.showDecision ? EXPERIENCE_STORY.choice : ""}</p>
    </div>
    <div className="ticket-emoji" aria-hidden="true"><span>🏃</span><span><img src={ukuleleArt.url} alt="" draggable={false} /></span></div>
  </div>;
}

export function Experience() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [size, setSize] = useState({ width: 1280, height: 760 });
  const [reduced, setReduced] = useState(false);
  const clipId = useId().replace(/:/g, "");
  const stub = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const launch = useRef({ x: 0, y: 0 });
  const tryStep = () => {
    const target = track.current, frame = stage.current;
    if (!target || !frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelector('[data-handoff="step"]')?.scrollIntoView({ behavior: "instant", block: "center" });
      return;
    }
    window.scrollTo({ top: ticketHandoffDestination(window.scrollY + target.getBoundingClientRect().top, target.offsetHeight, frame.clientHeight, window.innerHeight), behavior: "smooth" });
  };
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const resize = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    resize();
    const observer = new ResizeObserver(resize); observer.observe(el);
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setReduced(query.matches);
    preference(); query.addEventListener("change", preference);
    const fit = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (v: number) => { const t = fit(v); return t * t * (3 - 2 * t); };
    // The torn step stub becomes a ball: bounce once on the next title, land in "One small step".
    const moveBall = (target: HTMLDivElement, total: number, p: number) => {
      const b = ball.current;
      const pill = document.querySelector<HTMLElement>('[data-handoff="step"]');
      const title = document.querySelector<HTMLElement>('[data-handoff="title"]');
      if (!b || !pill || !title || total <= 0 || query.matches) { if (b) b.style.opacity = "0"; if (pill && !pill.hasAttribute("data-caught")) pill.setAttribute("data-caught", ""); return; }
      const vh = window.innerHeight;
      const tear = experienceSequence(p).tear;
      let x = 0, y = 0, scale = 1, show = 0;
      if (p < 1) {
        const r = stub.current?.getBoundingClientRect();
        if (r) launch.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        ({ x, y } = launch.current);
        show = ease((tear - 0.6) / 0.35); scale = 0.4 + 0.6 * show;
        pill.removeAttribute("data-caught");
      } else {
        const post = vh - target.getBoundingClientRect().bottom;
        const t = title.getBoundingClientRect(), c = pill.getBoundingClientRect();
        const remaining = c.top - vh * 0.62;
        const u = remaining <= 0 ? 1 : fit(post / (post + remaining));
        const A = launch.current, B = { x: t.left + t.width / 2, y: t.top - 15 }, C = { x: c.left + c.width / 2, y: c.top + c.height / 2 };
        if (u < 0.6) { const s = u / 0.6; x = A.x + (B.x - A.x) * s; y = A.y + (B.y - A.y) * s * s - 140 * 4 * s * (1 - s) * (1 - s); }
        else { const s = (u - 0.6) / 0.4; x = B.x + (C.x - B.x) * s; y = B.y + (C.y - B.y) * s - 110 * 4 * s * (1 - s); }
        const hit = Math.max(0, 1 - Math.abs(u - 0.6) / 0.05);
        b.style.borderRadius = "50%";
        show = u >= 1 ? 0 : 1; scale = 1 - 0.5 * ease((u - 0.9) / 0.1);
        b.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale * (1 + hit * 0.25)},${scale * (1 - hit * 0.3)})`;
        b.style.opacity = String(show);
        if (u >= 1) { if (!pill.hasAttribute("data-caught")) pill.setAttribute("data-caught", ""); } else pill.removeAttribute("data-caught");
        return;
      }
      b.style.transform = `translate3d(${x}px,${y}px,0) scale(${scale})`;
      b.style.opacity = String(show);
    };
    let frame = 0;
    const tick = () => {
      const target = track.current;
      if (target) {
        const total = target.offsetHeight - el.clientHeight;
        const next = total > 0 ? Math.max(0, Math.min(1, -target.getBoundingClientRect().top / total)) : 0;
        setProgress((prior) => Math.abs(next - prior) > 0.0001 ? next : prior);
        moveBall(target, total, next);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { observer.disconnect(); query.removeEventListener("change", preference); cancelAnimationFrame(frame); };
  }, []);
  const sequence = experienceSequence(progress);
  const { width, height } = size;
  const threads = experienceThreads(width, height, sequence.travel);
    return <section className="experience-section" aria-label={EXPERIENCE_STORY.label}>
    <ContextGallery />
    <div id="experience" ref={track} className="experience-track" data-progress={progress.toFixed(3)} data-step={sequence.active}>
      <div ref={stage} className="experience-stage">
        <div className="experience-topline"><h2 className="font-hand">{EXPERIENCE_STORY.threadLabel}</h2><span className="font-mono">{EXPERIENCE_STORY.steps[sequence.active]}</span></div>
        {!reduced && <div className="experience-world" style={{ width: width * 4, height, transform: `translate3d(${-sequence.travel * width}px,0,0)` }}>
          <svg className="experience-lines" width={width * 4} height={height} fill="none" aria-hidden="true">
            <defs>
              <filter id={`${clipId}-soft`} x="-10%" y="-30%" width="120%" height="160%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="0.8" /></filter>
              <filter id={`${clipId}-halo`} x="-10%" y="-30%" width="120%" height="160%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="4" /></filter>
              {threads.map((thread, i) => <g key={i}>
                <clipPath id={`${clipId}-${i}`}><rect x={thread.start} y="0" width={Math.max(0, (sequence.heads[i] ?? 0) * width - thread.start)} height={height} /></clipPath>
                <linearGradient id={`${clipId}-gradient-${i}`} gradientUnits="userSpaceOnUse" x1={thread.start} x2={Math.max(thread.start + 1, (sequence.heads[i] ?? 0) * width)} y1="0" y2="0" className={`experience-thread-${i}`}>
                  <stop offset="0" className="experience-thread-tail" stopOpacity="0.04" />
                  <stop offset="35%" className="experience-thread-tail" stopOpacity="0.22" />
                  <stop offset="72%" className="experience-thread-middle" stopOpacity="0.8" />
                  <stop offset="100%" className="experience-thread-head" stopOpacity="0.95" />
                </linearGradient>
              </g>)}
            </defs>
            {threads.map((thread, i) => <g key={i}>
              <g filter={`url(#${clipId}-halo)`}><path clipPath={`url(#${clipId}-${i})`} d={thread.path} stroke={`url(#${clipId}-gradient-${i})`} className="experience-thread experience-thread-halo" /></g>
              <g filter={`url(#${clipId}-soft)`}><path clipPath={`url(#${clipId}-${i})`} d={thread.path} stroke={`url(#${clipId}-gradient-${i})`} className="experience-thread" /></g>
            </g>)}
          </svg>
          {WEEK.map((event, i) => <article key={event.day} className="experience-clue" data-clue={i} style={{ left: width * (i + 0.5), top: height * 0.51, opacity: sequence.reveals[i], transform: `translate(-50%, ${(1 - (sequence.reveals[i] ?? 0)) * 18}px)` }}>
            <div className="experience-event"><p className="experience-day"><span>0{i + 1}</span>{event.day} · {event.scene}</p><h3>“{event.quote}”</h3></div>
            <ClueNode index={i} reveal={sequence.reveals[i] ?? 0} />
            <div className="experience-notice"><p className="experience-notice-label">{EXPERIENCE_STORY.noticedLabel}</p><p>{event.noticed}</p></div>
          </article>)}
          <div className="experience-theme" style={{ left: width * 3.5, opacity: sequence.theme * (1 - sequence.insight) }}>{EXPERIENCE_STORY.theme}</div>
        </div>}
        {!reduced && <div className="experience-result" aria-hidden={sequence.insight < 0.99} inert={sequence.insight < 0.99} style={{ opacity: sequence.insight }}>
          <div className="ticket" style={{ transform: `translateY(${(1 - sequence.insight) * -90}px) rotate(${(1 - sequence.insight) * -5 + Math.sin(sequence.tear * Math.PI) * -2.5}deg)` }}>
            <span className="ticket-string" aria-hidden="true" />
            <InsightCard className="ticket-insight" />
            <div ref={stub} className="ticket-step" style={{ opacity: 1 - Math.max(0, Math.min(1, (sequence.tear - 0.6) / 0.3)), transform: `translate(${sequence.tear * 70}px, ${sequence.tear * sequence.tear * 90}px) rotate(${sequence.tear * 16}deg) scale(${1 - sequence.tear * 0.35})` }}><ActionCard onTry={tryStep} /></div>
          </div>
        </div>}
        {reduced && <div className="experience-static">
          {WEEK.map((event) => <article key={event.day}><p className="experience-day">{event.day} · {event.scene}</p><h3>“{event.quote}”</h3><p className="experience-notice-label">{EXPERIENCE_STORY.noticedLabel}</p><p>{event.noticed}</p></article>)}
          <InsightCard /><ActionCard onTry={tryStep} />
        </div>}
        <div className="experience-bottom"><span className="font-mono">{EXPERIENCE_STORY.footer}</span><div className="experience-progress" role="progressbar" aria-label="Experience story" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}><span style={{ transform: `scaleX(${progress})` }} /></div><span className="font-mono">0{sequence.active + 1} / 05</span></div>
      </div>
    </div>
    <div ref={ball} className="handoff-ball" aria-hidden="true" />
  </section>;
}
