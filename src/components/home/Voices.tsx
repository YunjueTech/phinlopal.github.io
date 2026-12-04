import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { APPLICANT_VOICES, EARLY_ACCESS, FAQ } from "@/content/site";
import { HintField } from "@/components/site/HintField";
import { PillButton, SectionLabel , CopyEmailButton } from "@/components/site/Shell";
import { Reveal, SplitLines } from "@/components/site/motion";
import { Button } from "@/components/ui/button";

export function Voices() {
  return (
    <section className="applicant-voices mx-auto max-w-[1180px] px-6 py-32" aria-labelledby="applicant-voices-title">
      <SectionLabel n="05">{APPLICANT_VOICES.label}</SectionLabel>
      <h2 id="applicant-voices-title" className="applicant-voices-heading mt-8 font-title font-medium">
        <SplitLines lines={[APPLICANT_VOICES.headline]} />
      </h2>
      <div className="applicant-voices-notebook mt-12">
      <div className="applicant-voices-grid">
        {APPLICANT_VOICES.cards.map((voice, i) => (
          <Reveal key={voice.who} delay={i * 70}>
            <article className="applicant-voice-card" tabIndex={0} aria-label={voice.who}>
              <div className="applicant-voice-body">
              <span className="applicant-voice-quote-mark" aria-hidden="true">“</span>
              <blockquote>“{voice.quote}”</blockquote>
              </div>
              <footer>
                <span className="applicant-voice-avatar" aria-hidden="true"><img src={voice.avatar} alt="" width={40} height={40} loading="lazy" /></span>
                <div className="applicant-voice-identity">
                  <span className="applicant-voice-author">{voice.who}</span>
                  <span className="applicant-voice-status">Early applicant</span>
                </div>
              </footer>
            </article>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const hoverOpens = useRef(false);
  useEffect(() => {
    // Only a real pointer previews on hover; a touch device still needs a tap.
    hoverOpens.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);
  return (
    <section className="mx-auto grid max-w-[1180px] gap-12 px-6 pb-32 md:grid-cols-[1fr_1.6fr]">
      <div>
        <SectionLabel n="06">FAQ</SectionLabel>
        <h2 className="faq-title mt-8 font-title font-medium">
          <SplitLines lines={["Questions,", "answered."]} />
        </h2>
      </div>
      <div className="border-t border-hairline">
        {FAQ.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-hairline" onPointerEnter={() => { if (hoverOpens.current) setOpen(i); }}>
              <Button variant="ghost" className="faq-question h-auto w-full whitespace-normal rounded-none text-left hover:bg-transparent" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                <span className="min-w-0 font-title text-[length:var(--type-22)] font-medium md:text-[length:var(--type-28)]">{f.q}</span>
                <ChevronDown className={`size-5 shrink-0 transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </Button>
              <div className="grid transition-[grid-template-rows] duration-700 [transition-timing-function:var(--ease-out-expo)]" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-7 text-lg leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function JoinCta() {
  const invitation = useRef<HTMLDivElement>(null);
  const reset = () => invitation.current?.style.setProperty("--attract-x", "0px");
  return (
    <section id="early-access" className="scroll-mt-24 px-3 md:px-6" aria-labelledby="early-access-title">
      <div ref={invitation} className="early-access-invitation bg-grid" onPointerLeave={reset} onPointerMove={e => {
        if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--attract-x", `${Math.max(-9, Math.min(9, (e.clientX - rect.left - rect.width / 2) * 0.025))}px`);
      }}>
        <HintField invitation />
        <div className="early-access-content">
          <span className="rounded-full border border-ink px-4 py-1.5 font-mono text-[11px] uppercase">{EARLY_ACCESS.label}</span>
          <h2 id="early-access-title" className="early-access-title mx-auto mt-8 font-title font-medium">
            <SplitLines lines={[...EARLY_ACCESS.headline]} />
          </h2>
          <Reveal className="mx-auto mt-6 max-w-lg text-lg">{EARLY_ACCESS.body}</Reveal>
          <Reveal delay={200} className="early-access-cta mt-10 flex justify-center">
            <CopyEmailButton />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
