import { createFileRoute } from "@tanstack/react-router";
import { PillButton } from "@/components/site/Shell";
import { Reveal, SplitLines } from "@/components/site/motion";
import { AboutOpening } from "@/components/site/AboutOpening";
import { ABOUT_FOUNDERS, ABOUT_MEANING } from "@/content/site";
import { brandWord } from "@/components/site/BrandWord";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import principleUnderstand from "@/assets/principle-understand.webp.asset.json";
import principleSupport from "@/assets/principle-support.webp.asset.json";
import principleEvolve from "@/assets/principle-evolve.webp.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Phinlo — Why we're building Phinlo" },
      { name: "description", content: "Why we're building Phinlo: personal AI that helps you notice what keeps coming up and take a small step. Built by Yunjue Technology." },
      { property: "og:title", content: "Why we're building Phinlo" },
      { property: "og:description", content: "Notice what keeps coming up, choose what to keep in focus, and take a step that fits." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const STEPS = [
  { t: "Notice what keeps coming up.", b: "Phinlo is designed to bring everyday events and wearable signals into context, so patterns can become easier to see over time.", c: "bg-lime" },
  { t: "Choose what to keep in focus.", b: "When related moments keep coming up, Phinlo can suggest something to follow. You decide whether it matters enough to keep working on.", c: "bg-sky" },
  { t: "Take a step that fits.", b: "Sometimes the most useful thing is a piece of information or a question. Sometimes it's a small action or a tool for the task. Phinlo is designed to adjust that help as your circumstances and preferences change.", c: "bg-peach" },
];

const PRINCIPLES = [
  { t: "Understand, don't assume.", b: "The same heart rate can mean different things in different situations. We look at what was happening and how it compares with your own patterns in similar moments.", icon: principleUnderstand },
  { t: "Support, don't decide.", b: "Phinlo can point out a pattern and suggest a next step. You decide whether to keep it in focus, try the suggestion, or set it aside.", icon: principleSupport },
  { t: "Evolve, don't stand still.", b: "A plan that made sense last week may feel wrong today. Your feedback can change what Phinlo suggests next and how the tools it builds support you.", icon: principleEvolve },
];

function About() {
  return (
    <div className="about-page">
      {/* 01 why */}
      <AboutOpening steps={STEPS} />

      {/* 03 principles */}
      <section className="about-frame about-section about-principles about-gridpaper">
        <p className="about-label font-hand">What guides our decisions</p>
        <h2 className="about-heading">
          <SplitLines lines={["Personal AI.", "On your terms."]} />
        </h2>
        <div className="about-principle-list">
          {PRINCIPLES.map((a, i) => (
            <Reveal key={a.t} delay={i * 110}>
              <div className="about-principle">
                <div className="about-principle-mark" aria-hidden="true">
                  <img src={a.icon.url} alt="" width="80" height="80" loading="lazy" decoding="async" />
                </div>
                <h3>{a.t}</h3>
                <p>{a.b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-frame about-section about-meaning about-editorial-row" aria-labelledby="about-meaning-title">
        <p className="about-label font-hand">{ABOUT_MEANING.label}</p>
        <Reveal className="about-meaning-copy">
          <h2 id="about-meaning-title" className="about-heading">
            <SplitLines lines={ABOUT_MEANING.headline.map(line => brandWord(line))} />
          </h2>
          {ABOUT_MEANING.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </Reveal>
      </section>

      {/* 04 data & choices */}
      <section className="about-data about-section">
        <div className="about-frame about-editorial-row">
          <p className="about-label font-hand">Your data and your choices</p>
          <div>
            <div>
              <h2 className="about-heading">
                <SplitLines lines={["Wearable signals", "are personal."]} />
              </h2>
              <Reveal className="mt-8 max-w-xl space-y-4 text-lg text-ink-soft">
                <p>We want you to be able to see what you're sharing, understand how it's handled, and make choices about what Phinlo can use.</p>
              </Reveal>
              <Reveal className="mt-10 flex flex-wrap gap-4">
                <PillButton to="/privacy">Privacy Policy</PillButton>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 05 people */}
      <section className="about-frame about-section about-people about-gridpaper">
        <p className="about-label font-hand">Co-founders</p>
        <h2 className="about-heading">
          <SplitLines lines={[<>People behind <span className="brand-word">Phinlo</span></>]} />
        </h2>
        <Reveal className="mt-8 max-w-xl space-y-4 text-lg text-ink-soft">
          <p>
            Phinlo is built by{" "}
            <a href="https://www.yunjue.ai" target="_blank" rel="noreferrer" className="border-b border-ink text-ink">Yunjue Technology</a>
            . Our co-founders bring together experience building consumer products across hardware and software and researching how AI can understand context and develop new capabilities.
          </p>
        </Reveal>
        <div className="about-founders">
          {ABOUT_FOUNDERS.map((f, i) => (
            <Reveal key={f.name} delay={i * 120}>
              <article className={`founder-profile founder-profile-${i}`}>
                <div className="founder-profile-avatar"><img src={f.portrait} alt={f.name} loading="lazy" width="144" height="144" /></div>
                <div className="founder-profile-copy">
                  <h3>{f.name}</h3>
                  <p className="founder-profile-role">{f.role}</p>
                  <p className="founder-profile-bio">{f.bio}</p>
                </div>
                <dl className="founder-profile-highlights">
                  {f.highlights.map(h => <div key={h.label}><dt>{h.label}</dt><dd>{h.value}</dd></div>)}
                </dl>
                {"scholar" in f && <div className="founder-profile-links"><a href={f.scholar} target="_blank" rel="noreferrer"><GraduationCap size={18} aria-hidden="true" /> Google Scholar <ArrowUpRight size={16} aria-hidden="true" /></a></div>}
              </article>
            </Reveal>
          ))}
        </div>

        {/* research in practice */}
        <Reveal className="about-research">
          <span className="font-hand text-[length:var(--type-28)]">Research in practice</span>
          <p className="mt-3 max-w-3xl text-ink-soft">
            In our technical report, Yunjue Agent started with an empty library and built 97 tools across 2,500 benchmark questions, then reused them on two other benchmarks. That work informs how we build tools that stay useful as tasks change.
          </p>
          <div className="mt-6"><PillButton to="/journal">Read our research</PillButton></div>
        </Reveal>
      </section>

    </div>
  );
}
