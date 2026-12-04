import understandingCover from "@/assets/journal-yunjue-agent-updated.webp.asset.json";
import evolvingCover from "@/assets/journal-consumer-services-revised.webp.asset.json";
import tripPlanningCover from "@/assets/journal-ai-trip-planning-revised.webp.asset.json";
import agentCompletionCover from "@/assets/journal-agent-completion-updated.webp.asset.json";
import personalContextCover from "@/assets/journal-personal-context.webp.asset.json";
import { personalContextBody } from "@/content/journal-personal-context";
import businessAvatar from "@/assets/applicant-business-owner.webp.asset.json";
import powerAvatar from "@/assets/applicant-ai-power-user.webp.asset.json";
import trackingAvatar from "@/assets/applicant-self-tracking.webp.asset.json";
import professionalAvatar from "@/assets/applicant-ai-professional.webp.asset.json";
import creatorAvatar from "@/assets/applicant-video-creator.webp.asset.json";
import chaoPortrait from "@/assets/chao-peng-portrait.jpg.asset.json";
import weizhenPortrait from "@/assets/weizhen-qi-portrait.webp.asset.json";
import founderContext from "@/assets/context-person-01.webp.asset.json";
import leadContext from "@/assets/context-person-02.webp.asset.json";
import designerContext from "@/assets/context-person-03.webp.asset.json";
import parentContext from "@/assets/context-person-04.webp.asset.json";
import coupleContext from "@/assets/context-person-05.webp.asset.json";
import teacherContext from "@/assets/context-person-06.webp.asset.json";
import guitarContext from "@/assets/context-person-07.webp.asset.json";
import writerContext from "@/assets/context-person-08.webp.asset.json";
import runnerContext from "@/assets/context-person-09.webp.asset.json";
import { PRIVACY_CONTACT, privacyRequestUrl } from "@/lib/privacy";

export const NAV = [
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "About" },
] as const;

export const ABOUT_MEANING = {
  label: "The meaning behind Phinlo",
  headline: ["Phinlo Pal.", "A bright light by your side."],
  paragraphs: [
    "Phinlo is our modern take on Finlo, a traditional Manx name. We drew inspiration from Lugh, a figure associated with light in Celtic mythology. For us, Phinlo means “bright light.”",
    "That’s the kind of companion we want Phinlo to be. A steady presence that helps you make sense of a busy day and see what matters more clearly.",
  ],
} as const;

export const ABOUT_FOUNDERS = [
  {
    name: "Chao Peng", role: "Co-founder & CEO", portrait: chaoPortrait.url,
    bio: "A consumer technology leader with 20 years of management experience across hardware, software and global markets. Previously VP at Alibaba and CEO of its Intelligent Connectivity business, head of e-commerce and user operations at Honor, and president of Huawei’s consumer business in India.",
    highlights: [{ value: "20 years", label: "Business leadership" }, { value: "AIoT CEO", label: "Alibaba" }, { value: "India Region President", label: "Huawei" }],
    source: "https://yunjuetech.com/team",
  },
  {
    name: "Weizhen Qi", role: "Co-founder & CTO", portrait: weizhenPortrait.url,
    bio: "An AI researcher focused on pretraining, efficient inference and agents. First author of ProphetNet, researcher behind EL-Attention, and core author of Visual ChatGPT. A USTC graduate with doctoral training jointly supported by Microsoft Research Asia, and an ACL / EMNLP ARR 2025 Area Chair.",
    highlights: [{ value: "3,000+", label: "Research citations" }, { value: "First author", label: "ProphetNet" }, { value: "Core contributor", label: "Visual ChatGPT" }],
    source: "https://yunjuetech.com/team", scholar: "https://scholar.google.com/citations?user=rme-IWIAAAAJ",
  },
] as const;

export const EARLY_ACCESS = {
  label: "Early access",
  headline: ["Day 1 is open.", "Be part of what's next."],
  body: "Phinlo is building a more personal kind of AI. Join us early and help shape what comes next.",
  apply: "Apply for Early Access",
  formLabel: "Early access application",
  formTitle: "Get closer to Phinlo.",
  formBody: "Tell us a little about yourself. We'll contact selected applicants when testing opportunities become available.",
  interests: ["Understanding my everyday life", "Personal memory and meaningful insights", "An AI agent that learns and adapts", "Just curious about what's next"],
  updates: "I'd also like to receive occasional Phinlo product news and updates by email. I can unsubscribe anytime.",
  privacy: "We'll use your information to process your early access request.",
  submit: "Submit the application",
  successTitle: "Thanks for your interest.",
  successBody: "This application is a preview. Your information has not been sent or saved.",
  successNext: "To ask about early access, email contact@yunjuetech.com.",
  successLink: "Explore the Journal",
} as const;

export const CONTEXT_STORY = {
  label: "Life, all at once",
  eyebrow: "01 / THE EVERYDAY TANGLE",
  intro: ["Work", "Life"],
  headline: ["Life doesn't happen", "in separate tabs."],
  body: "Work. Family. Everything in between. Phinlo connects the dots, so you can see what matters.",
  next: "See how it connects",
  footer: "WORK / LIFE / EVERYTHING BETWEEN",
  moments: [
    { category: "Work", title: "A founder", detail: "Spots the question that keeps coming up and turns it into one customer interview.", image: founderContext.url, shape: "square", style: "photoCaption" },
    { category: "Work", title: "A project lead", detail: "Pulls together three conversations to surface the one decision holding up the launch.", image: leadContext.url, shape: "square", style: "photoCaption" },
    { category: "Work", title: "A freelance designer", detail: "Brings scattered client feedback together and suggests what to revise first.", image: designerContext.url, shape: "square", style: "photoCaption" },
    { category: "Life", title: "A parent", detail: "Connects a few rushed mornings and suggests packing school bags the night before.", image: parentContext.url, shape: "square", style: "photoCaption" },
    { category: "Life", title: "A couple", detail: "Picks up on the weekend trip they keep talking about and suggests choosing one date.", image: coupleContext.url, shape: "square", style: "photoCaption" },
    { category: "Life", title: "A teacher", detail: "Notices that walks fit better before dinner and suggests keeping that time free.", image: teacherContext.url, shape: "square", style: "photoCaption" },
    { category: "Self-discovery", title: "Someone returning to ukulele", detail: "Notices ukulele keeps coming up and suggests ten minutes before the first meeting.", image: guitarContext.url, shape: "square", style: "photoCaption" },
    { category: "Self-discovery", title: "A writer", detail: "Connects ideas from a week of voice notes and suggests one scene to start with.", image: writerContext.url, shape: "square", style: "photoCaption" },
    { category: "Self-discovery", title: "A first-time runner", detail: "Notices that short morning runs happen more often and suggests trying that rhythm again.", image: runnerContext.url, shape: "square", style: "photoCaption" },
  ],
};

export const WEEK = [
  {
    day: "Mon",
    scene: "At work",
    quote: "This project is taking more time than I expected.",
    noticed: "Three calls back to back, no break since 11, and your heart rate hadn't come down.",
    color: "sky",
  },
  {
    day: "Wed",
    scene: "Coffee with a friend",
    quote: "I haven't picked up my ukulele in weeks.",
    noticed: "That's the fourth time you've mentioned it this month.",
    color: "peach",
  },
  {
    day: "Fri",
    scene: "Planning the weekend",
    quote: "Maybe I'll have more time next week.",
    noticed: "You've said \u201cnext week\u201d about the ukulele three times now.",
    color: "sage",
  },
] as const;

export const EXPERIENCE_STORY = {
  label: "The experience",
  headline: ["A thread through", "your week"],
  threadLabel: "A thread through your week",
  steps: ["MON / AT WORK", "WED / WITH A FRIEND", "FRI / WEEKEND PLANS", "A SHARED THREAD", "ONE SMALL STEP"],
  noticedLabel: "Phinlo noticed",
  theme: "Making room for what you love.",
  insightLabel: "Phinlo's insight",
  insight: "Music keeps coming up. Want to make more room for it?",
  actionLabel: "One small step",
  action: "How about 20 minutes on Wednesday evening, just to pick up the ukulele?",
  tryLabel: "try it",
  laterLabel: "not now",
  choice: "You decide. Phinlo only suggests",
  tryResponse: "A little room for music. Your choice.",
  laterResponse: "No rush. On your terms.",
  footer: "MOMENTS → A PATTERN → A POSSIBILITY",
};

export const GROW = [
  {
    step: "It notices.",
    when: "Week 1",
    observe: "You keep mentioning the ukulele.",
    memoryLabel: "MEMORY",
    memory: "Music is something you want back in your life.",
    skillLabel: "NEW SKILL",
    skill: "Weekly check-in",
    skillBody: "One short question on Sunday: what would you like to make room for this week?",
    color: "lime",
  },
  {
    step: "It learns.",
    when: "Week 3",
    observe: "You skip planned practice, but pick it up when ten spare minutes appear.",
    memoryLabel: "MEMORY",
    memory: "Short, flexible moments work better for you than fixed schedules.",
    skillLabel: "SKILL, REFINED",
    skill: "Ten-minute practice",
    skillBody: "Nudges you when a short gap opens up. No streaks, no schedule.",
    color: "peach",
  },
  {
    step: "It adapts.",
    when: "Month 3",
    observe: "Your available time and preferred rhythm have changed.",
    memoryLabel: "MEMORY, UPDATED",
    memory: "Mornings are your open window now.",
    skillLabel: "SKILL, RESHAPED",
    skill: "Morning ten",
    skillBody: "Moves the nudge to before your first meeting.",
    color: "brand-blue",
  },
] as const;

/** One bento card: a kicker, a headline, short body lines and its own schematic panel. */
export type ResearchCard = {
  id: string;
  label: string;
  title: string;
  points: string[];
  linkLabel: string;
  href: string;
  panelLabel: string;
  footnote?: string;
  signals?: string[];
  output?: string;
  center?: string;
  stages?: string[];
  steps?: { label: string; detail: string }[];
};

export const RESEARCH_STORY = {
  label: "Research & trust",
  headline: ["The science of", "understanding you."],
  body: "Three layers, bottom up: a signal layer that fuses multimodal signals early; an agent layer whose nightly sandbox audits the day and builds its own tools and skills; and a zero-skill application layer that fits each person.",
  source: "https://yunjuetech.com/tech",
  sourceLabel: "Read all",
  paperLabel: "Read the paper",
  privacyLabel: "Your data, your call",
  privacy: "Yours to pause. Yours to export. Yours to delete.",
  cards: [
    {
      id: "fusion", label: "01 / EARLY FUSION", title: "More than words.",
      points: ["Audio, heart rate, motion and vision share one timeline.", "Spoken words are checked against the body's response."],
      linkLabel: "Explore Early Fusion", href: "https://yunjuetech.com/tech",
      panelLabel: "SIGNAL LAYER : RAW SIGNALS → SHARED CONTEXT",
      signals: ["AUDIO", "HEART RATE", "MOTION", "VISION", "KNOWLEDGE"], output: "ALIGNED CONTEXT",
    },
    {
      id: "agent", label: "02 / SELF-EVOLVING AGENT", title: "Reason. Build. Evolve.",
      points: ["Start from an empty library: generate → verify → generalize → resue.", "2,500 inferences produced 97 reusable tools (HLE)."],
      linkLabel: "Open the research code", href: "https://github.com/YunjueTech/Yunjue-Agent",
      panelLabel: "AGENT LAYER : INFERENCE → EVOLUTION",
      stages: ["GENERATE", "VERIFY", "GENERALIZE", "REUSE"], center: "TOOL LIBRARY",
      footnote: "A reusable capability, not another one-off answer",
    },
    {
      id: "evidence", label: "03 / YUNJUE AGENT · ARXIV 2601.18226", title: "Show the evidence.",
      points: ["SOTA: DeepSearchQA, FinSearchComp, xBench-ScienceQA.", "Runner-up: HLE, xBench-DeepSearch."],
      linkLabel: "Read the paper", href: "https://arxiv.org/abs/2601.18226",
      panelLabel: "AGENT LAYER : REPORTED BENCHMARK RESULTS",
      footnote: "Paper results · not a shared scale of difficulty",
    },
    {
      id: "skills", label: "APPLICATION LAYER : ZERO-SKILL", title: "No preset version of you.",
      points: [
        "Tool — the smallest unit of what to do: one self-contained code unit, such as a map lookup or a heart-rate read. The sandbox writes, runs and verifies it each night before it joins the shared library.",
        "Skill — the unit you actually see: one execution, a rendering contract and its own tools. The agent writes a long report, then renders it as a card in the app.",
      ],
      linkLabel: "Explore the architecture", href: "https://yunjuetech.com/tech",
      panelLabel: "SELF-EVOLVING SANDBOX · EVERY NIGHT",
      steps: [
        { label: "AUDIT THE DAY", detail: "re-checks misjudged, merged or misaligned events" },
        { label: "GROW THE PROFILE", detail: "appends pattern statements to profile and graphs" },
        { label: "FIND THE GAP", detail: "what the current Skill library cannot cover" },
        { label: "BUILD TOOLS", detail: "writes, runs and verifies tools for the library" },
      ],
    },
  ] as ResearchCard[],
};

export const RESEARCH_BENCHMARKS = [
  { label: "HLE", score: 48.0, rank: "#2" },
  { label: "DSQA", score: 73.5, rank: "SOTA" },
  { label: "FSC", score: 65.0, rank: "SOTA" },
  { label: "xSciQA", score: 76.5, rank: "SOTA" },
  { label: "xDS", score: 59.7, rank: "#2" },
];

export const APPLICANT_VOICES = {
  label: "Early applicant voice",
  headline: "In their own words.",
  cards: [
    { quote: "My work and personal life are full of small but important pieces of information.", who: "Business owner", color: "lime", avatar: businessAvatar.url },
    { quote: "I want AI to understand me, not just answer my questions.", who: "AI power user", color: "sky", avatar: powerAvatar.url },
    { quote: "I've collected so much data about my life. I want it to become something useful.", who: "Self-tracking enthusiast", color: "peach", avatar: trackingAvatar.url },
    { quote: "AI only knows what I consciously tell it. What about the things I don't notice myself?", who: "AI user & professional", color: "sage", avatar: professionalAvatar.url },
    { quote: "I'm more interested in the long-term value of an agent than simply trying another new product.", who: "Video creator", color: "coral", avatar: creatorAvatar.url },
  ],
} as const;

export const PERSONAS = [
  {
    tier: "P0",
    tag: "Primary",
    title: "Knowledge workers & founders",
    traits: ["High cognitive load", "Back-to-back context switching", "Little time to reflect"],
    quote: "I used to end every week feeling busy but blind. Phinlo shows me the pattern I keep missing — and one thing I can actually do about it.",
    who: "Maya R., product founder · Berlin",
    color: "lime",
  },
  {
    tier: "P1",
    tag: "Early adopters",
    title: "AI natives & quantified-selfers",
    traits: ["Track everything", "Try every new tool", "Want meaning, not dashboards"],
    quote: "I had all the data and none of the insight. This is the first AI that connects my sleep, my calendar and what I actually say.",
    who: "Jordan K., engineer · San Francisco",
    color: "sky",
  },
  {
    tier: "P1",
    tag: "Expansion",
    title: "People focused on growth",
    traits: ["Journaling & reflection", "Intentional living", "Curious about themselves"],
    quote: "It doesn't tell me who I am. It just helps me notice — and that's made all the difference.",
    who: "Elise M., designer · London",
    color: "peach",
  },
  {
    tier: "P2",
    tag: "Next",
    title: "Life & family coordinators",
    traits: ["Juggling many people", "Invisible mental load", "Shared routines"],
    quote: "Phinlo noticed I'd been skipping my own plans to cover everyone else's. Small nudge, big change.",
    who: "Daniel P., parent of three · Toronto",
    color: "sage",
  },
] as const;

export const FAQ = [
  {
    q: "What is Phinlo?",
    a: "Phinlo is a personal AI that helps you notice what matters in everyday life. It connects moments across work, family and everything in between — then turns them into gentle insight and one small, optional next step.",
  },
  {
    q: "How does Phinlo learn about me?",
    a: "Only from what you choose to share — conversations, notes and the sources you connect. It builds a private memory of your preferences over time, and refines how it helps based on your feedback. You never need to train it.",
  },
  {
    q: "What control do I have over my data?",
    a: "During the beta, email contact@yunjuetech.com to request access, correction, a pause, an export or deletion. Self-service controls are not available on this website; see our Privacy Policy for the process.",
  },
  {
    q: "Is Phinlo backed by research?",
    a: "Yes. Phinlo is built by Yunjue Technology, whose research focuses on Human Understanding Models and Self-Evolving Personal Agents. You can read our work in the Journal.",
  },
  {
    q: "When can I try Phinlo?",
    a: "We're opening a private beta in waves. Join the beta and we'll reach out as soon as a spot opens up for you.",
  },
];

export type Category = "Research" | "Behind Phinlo" | "Perspectives";

export const JOURNAL_ALL = {
  id: "All" as const,
  blurb: "Research, product thinking and perspectives — all in one place.",
};

export const JOURNAL_PAGE = {
  title: "A closer look.",
  subtitle: "The ideas, research, and decisions shaping Phinlo.",
  featuredLabel: "Feature Story",
  featuredSlug: "human-understanding-model",
  searchPlaceholder: "Search the Journal…",
};

export const CATEGORIES: { id: Category; blurb: string }[] = [
  { id: "Research", blurb: "Human Understanding, Personal Context and Self-Evolving Agent research, papers and experiments." },
  { id: "Behind Phinlo", blurb: "Product thinking, agent interaction explorations, real build notes and milestones." },
  { id: "Perspectives", blurb: "On the long-term relationship between people and AI — memory, self-knowledge, action and everyday life." },
];

// Journal entries come from attributed research sources or user-supplied editorial documents.
// Empty cover, author, date and source fields mean these were not supplied; do not invent them.
export const ARTICLES = [
  {
    slug: "human-understanding-model",
    cover: understandingCover.url,
    category: "Research" as Category,
    title: "Yunjue Agent: An In-Situ Self-Evolving Agent for Open-Ended Environments",
    excerpt: "Starting from zero, Yunjue Agent turns inference interactions into a continuous stream of experience. Explore its in-situ self-evolution mechanism, tool-first approach and open research.",
    date: "2026-01-26",
    author: "Weizhen Qi",
    read: "8 min",
    source: "https://yunjuetech.com/blog/YunjueAgent",
    placeholder: false,
    color: "lime",
    featured: true,
  },
  {
    slug: "self-evolving-personal-agent",
    cover: evolvingCover.url,
    category: "Behind Phinlo" as Category,
    title: "Why Dynamically Self-Evolving Agents Are the Future of Consumer Services",
    excerpt: "Why general-purpose LLMs and domain-limited agents struggle to balance openness, controllability and cost—and how self-evolving architectures can reshape software development.",
    date: "2026-01-13",
    author: "Weizhen Qi",
    read: "6 min",
    source: "https://yunjuetech.com/blog/vision",
    placeholder: false,
    color: "sky",
    featured: true,
  },
  {
    slug: "ai-trip-planning-mental-load",
    cover: tripPlanningCover.url,
    category: "Perspectives" as Category,
    title: "I Asked AI to Plan My Trip. Why Was I Still Doing So Much of the Work?",
    excerpt: "The value of personal AI should be measured not only by how much work it can complete, but also by how much mental effort it can save users in organizing and managing that work. Completing tasks and reducing the burden of managing them are not necessarily the same thing.",
    date: "2026-11",
    dateLabel: "November 2026",
    author: "",
    read: "6 min",
    source: "",
    placeholder: false,
    color: "sky",
    featured: false,
  },
  {
    slug: "when-your-ai-agent-says-its-done",
    cover: agentCompletionCover.url,
    category: "Perspectives" as Category,
    title: "When Your AI Agent Says It's Done — But It Wasn't",
    excerpt: "In my view, AI agent reliability should be assessed along two distinct dimensions: task execution capability and status reporting accuracy. An agent that performs well is not necessarily one whose completion reports can be trusted.",
    date: "2026-11",
    dateLabel: "November 2026",
    author: "",
    read: "6 min",
    source: "",
    placeholder: false,
    color: "peach",
    featured: false,
  },
  {
    slug: "personal-context-system-research",
    cover: personalContextCover.url,
    category: "Research" as Category,
    title: "Phinlo’s Personal Context System: A Technical and Research Overview",
    excerpt: "Organizing the people, events, conversations, and changing states of everyday life into an evolving, evidence-traceable context that personal agents can use — multimodal evidence, cross-temporal and cross-context memory, and human behavior modeling.",
    date: "2026-11-17",
    dateLabel: "November 17, 2026",
    author: "",
    read: "40 min",
    source: "",
    placeholder: false,
    color: "lime",
    featured: false,
  },
];

export const SOCIALS = [
  { label: "Reddit", href: "https://www.reddit.com/u/Phinlo/s/2Vvt6NGtMJ" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596112177870" },
  { label: "X", href: "https://x.com/phinlopal?s=11" },
  { label: "Instagram", href: "https://www.instagram.com/phinlo_pal/" },
];

export const FOOTER = {
  wordmark: "Phinlo Pal",
  description: "A personal AI that helps you notice what matters — and find a way forward.",
  note: "Your life has been dropping hints.",
  exploreLabel: "Explore",
  connectLabel: "Connect",
  legalLabel: "Legal",
  links: [
    { to: "/", label: "Home" },
    { to: "/journal", label: "Journal" },
    { to: "/about", label: "About" },
    { to: "/", hash: "early-access", label: "Join the beta" },
  ],
  legal: [{ to: "/privacy", label: "Privacy Policy" }, { to: "/cookies", label: "Cookies" }],
  copyright: "Phinlo · Yunjue Technology",
} as const;

export const LEGAL = {
  label: "Your data, your call",
  updated: "2026-11-11",
  updatedLabel: "Last updated",
  contactLabel: "Privacy contact",
  cookieNotice: "This site uses browser storage for the opening animation and this notice. No analytics tools are configured in the app.",
  placeholderBody: "This story is a placeholder. The full article has not been published yet.\n\nCheck back for research, product notes and perspectives from the Phinlo team.",
  privacy: {
    title: "Privacy Policy",
    summary: "What we handle, why we handle it, and how to exercise your choices during early access.",
    body: `## 1. Who is responsible

Yunjue Technology is the operator responsible for the Phinlo website and the information practices described here. Contact us at [${PRIVACY_CONTACT}](mailto:${PRIVACY_CONTACT}) for privacy questions or requests. This notice covers this website, early-access inquiries and the beta request process; it does not assert that all proposed Phinlo product features are already available.

## 2. Information and purposes

The early-access form asks for your **name, email address, country or region**, optional **persona and interest choices**, and an optional **product-news preference**. These fields are intended to assess testing interest, arrange invitations and communicate about early access. Product news would be sent only where you opt in; that choice is separate from your application.

**Current status:** this website's form validates your entries in your browser and shows a preview confirmation. It does not send those entries to Yunjue Technology, save them in browser storage or create a stored application. The values remain in the current page until you leave or reload it. This website does not currently record audio, health signals, personal memories or connected-account content.

If you email us, your email address, message and any details you choose to include are handled to respond to your inquiry or rights request. Please do not send passwords, identity documents, recordings or sensitive information unless specifically necessary and requested through an appropriate channel.

Website delivery and third-party resources may involve IP addresses, request times, browser information and security logs processed by their providers. The application uses browser storage only as described in the Cookies page; it has no configured analytics or advertising tools.

Where applicable, requested communications are handled to respond to you, security processing supports legitimate operational interests, legal obligations may require particular records, and optional marketing relies on consent where required. Acknowledging this notice is not consent to unrelated processing.

## 3. How long information is kept

**Form entries:** no server-side retention currently applies because the form does not transmit or persist applications. Entries are not retained by the application after you leave or reload the page.

**Email inquiries and privacy requests:** we retain information only as needed to answer the request and satisfy applicable legal obligations. A fixed operational retention period, including deletion of mailbox records and backups, has not yet been confirmed. Contact us for the retention applicable to your correspondence; we will not represent an unconfirmed number as an established policy.

**Browser storage:** the opening-animation flag lasts for the browser tab session. The notice-dismissal flag remains until you clear this site's browser data. Neither contains application answers. Hosting security-log and backup retention periods are not yet confirmed.

Before enabling actual application collection, we will publish the application retention period, deletion process and any justified exceptions here.

## 4. Service providers and sharing

Website hosting, content delivery and security providers process requests necessary to serve this site. It is published through Lovable hosting; font requests go to Google Fonts and some image requests go to Lovable Assets. These resource requests do not include your application answers.

No application database or automated application-email service is connected to this form. Emails you choose to send to our contact address are handled by our mailbox provider. The underlying hosting subprocessors, mailbox provider, contractual arrangements and processing locations have not yet been confirmed for this notice. We will identify relevant providers and locations before enabling stored application collection or automated mail.

We may disclose information where legally required or necessary to protect rights and security, with appropriate limits. Future AI or other beta processing requires an updated notice identifying its data, purpose and providers before that processing begins.

## 5. Your rights and how to request them

Subject to applicable law, you may request access to your information, correction, an export, deletion, withdrawal of consent, restriction of processing or an objection to processing. You may also raise a concern with the relevant data-protection authority.

During the beta, **email is the request channel when a self-service control is unavailable**:

- [View my information](${privacyRequestUrl("access")}) — ask what information we hold about you.
- [Correct my information](${privacyRequestUrl("correct")}) — identify the detail you want corrected.
- [Pause processing](${privacyRequestUrl("pause")}) — specify the source or beta processing you want paused. A pause is a request to stop future optional processing; it is not an automatic deletion of existing records.
- [Export my information](${privacyRequestUrl("export")}) — request an electronic copy of the information we hold about you.
- [Delete my information](${privacyRequestUrl("delete")}) — specify an application, beta data or correspondence to delete. We will explain any legal retention requirement or backup-related limitation that applies.
- [Unsubscribe](${privacyRequestUrl("unsubscribe")}) — request no further optional product-news messages, or use the unsubscribe link if one is provided in an email. Essential responses to your request are separate from marketing.

Use the email address associated with your inquiry or beta participation and state your request. We may ask for proportionate verification before disclosing or changing personal information. We will respond within the period required by applicable law and explain any lawful limitation. This website has no self-service pause, export or delete controls and no stored form applications to retrieve. These links open an email draft; the request is made only when you send it, and does not automatically execute a data operation.

## 6. International processing

Hosting, content delivery, fonts and email services may process request or correspondence data outside your country or region. Their exact processing countries and any transfer safeguards have not yet been confirmed for this notice. We do not claim that information is restricted to one country or that an unverified transfer mechanism is already in place.

Before beginning actual application or beta-data collection, we will identify relevant processing locations and implement the safeguards, notices and any consent required by applicable law. You may contact us for available information about your particular correspondence.

## 7. Cookies and browser storage

The app currently sets no HTTP cookies and has no configured analytics or advertising tools. It does use two browser-storage flags for the opening animation and notice dismissal. See the separate Cookies page for their names, purposes and durations. Hosting-level cookies and logging on the published domain still require verification; an empty app cookie list is not a claim about every infrastructure provider.

## 8. Updates and contact

We will update the date above when this notice changes. Before enabling new collection, analytics or beta processing, we will update the relevant disclosures and obtain separate consent where required. For material changes, we will provide notice as required by law. Contact [${PRIVACY_CONTACT}](mailto:${PRIVACY_CONTACT}) with questions or requests.`,
  },
  cookies: {
    title: "Cookies & browser storage",
    summary: "An inventory of what the app stores in your browser today — without claiming tracking tools that are not installed.",
    body: `## 1. Current cookie list

**App-set HTTP cookies: none.** No analytics or advertising tools are configured in the application as of this notice's update date. We do not currently use application cookies to measure page views or track you for advertising.

Cookies set by the hosting infrastructure on the published domain have not yet been independently verified. The list above describes the app's own behavior, not a blanket guarantee that external infrastructure never sets a cookie.

## 2. Browser-storage inventory

Browser storage is not an HTTP cookie. The app uses these first-party flags:

| Name | Type | Purpose | Duration |
| --- | --- | --- | --- |
| phinlo-loaded | sessionStorage | Avoid replaying the opening animation in the same tab session | Until the tab session ends; browser session restoration may preserve it |
| phinlo-cookie | localStorage | Remember that you dismissed the browser-storage notice | Until you clear this site's browser data; no automatic expiry |

Each flag stores only the value \"1\". Neither stores your name, email, country, questionnaire answers or personal content. No form answers are saved in localStorage or sessionStorage.

## 3. External resources

The site loads fonts from Google Fonts and some images through Lovable Assets. Resource providers receive the requests required to deliver those files, which can include an IP address and browser information. These are resource requests, not an app-configured analytics service. Their own cookie and log practices and the hosting infrastructure require separate verification.

## 4. Your choices

You can clear this site's stored data through your browser's site-data settings. Clearing it may replay the opening animation and show the notice again. Blocking browser storage may prevent the site from remembering those presentation choices. Dismissing the notice is not consent to analytics, advertising or marketing.

## 5. Future changes

If we add analytics, marketing tools or other storage, we will update this inventory with each name, provider, purpose and duration before activation, and offer consent choices where legally required. Non-essential tools that require consent will not be activated merely because you dismissed this notice.

## 6. Contact

For questions, email [${PRIVACY_CONTACT}](mailto:${PRIVACY_CONTACT}). Read the Privacy Policy for information-handling practices and the beta pause, export, delete and unsubscribe request process.`,
  },
} as const;

export const colorBg: Record<string, string> = {
  "brand-blue": "bg-brand-blue",
  lime: "bg-lime-tint",
  sky: "bg-sky",
  peach: "bg-peach",
  sage: "bg-sage",
  coral: "bg-coral",
  pink: "bg-pink-tint",
  acid: "bg-acid",
};

export const JOURNAL_BODIES: Record<string, string> = {
  "personal-context-system-research": personalContextBody,
  "ai-trip-planning-mental-load": "I asked my AI assistant to help plan my vacation. Why did I end up feeling like I was walking a kid through their homework? \n\nThe value of personal AI should be measured not only by how much work it can complete, but also by how much mental effort it can save users in organizing and managing that work. Completing tasks and reducing the burden of managing them are not necessarily the same thing.\n\n## Planning My Trip with Grok Bot\n\nOver the past few days, I’ve been trying to hand off everyday tasks and parts of my work to Grok Bot. One of those tasks was planning a trip to South Korea. I provided details about the number of travelers, our budget, and the length of our stay. Since we’d be traveling around Christmas, I also asked if there were any special places to visit or seasonal activities worth checking out. I specifically emphasized that accommodation should be chosen based on proximity to the places we wanted to visit and easy access to public transportation. \n\nAfter a short wait, it put together a travel plan that centered on three major attractions, listed two nearby accommodation options rated above 8 on an online hotel booking platform, and outlined a daily itinerary. When I started thinking about whether the plan would actually work, problems came up. One of the recommended places was in a noisy area, but I prefer somewhere quiet. The assistant had also used a rating of 8 as a cutoff without asking what minimum rating I wanted. The recommendations weren’t necessarily bad; the selection criteria just didn’t fully match mine. It was only after seeing its suggestions that I realized which preferences I hadn’t mentioned. What I found tiring was having to spell them out and ask it to try again. Since it’s helping me choose a place to stay, I’d like it to ask things like whether I prefer a quiet area or a lively neighborhood and what minimum rating I’m comfortable with. These preferences may seem simple, but having to clarify them one by one to my assistant takes quite a bit of effort too. \n\nIf I were choosing where to stay myself, I wouldn’t start by searching near shopping districts, which tend to be noisy. I’d look somewhere a little farther away but still within the city. Then I’d use the filters to find well-located places rated 9 or higher and read the negative reviews. If a hotel has poor soundproofing, for example, guests will often mention it specifically. That lets me check the issues I care about while also discovering details I hadn’t considered that could affect my stay. I can assess and adjust as I browse, without having to turn those judgments into explicit instructions and ask my AI assistant to search again.\n\nBesides the accommodation itself, I also needed to consider how easy it would be to get around. Being near an attraction didn’t necessarily mean getting there would be convenient. Without detailed public transportation routes and estimated travel times, I couldn’t tell whether the accommodation worked well with the itinerary or whether each day’s schedule would be too rushed. Despite my repeated requests for more details, the assistant only provided subway and bus lines, including transfers, without sufficient information about walking times or total journey times. In the end, I still had to go back to the map and check each route myself.\n\nThroughout the process, I had to repeatedly work out what was missing and add more details. Of course, it’s up to me to provide details like how many people are traveling, our budget, and our travel dates. But choosing where to stay and planning how to get around are interconnected. Someone still needed to check how well the pieces fit together and guide the revisions, and that was mostly me. I felt like I was teaching it how to plan a trip rather than handing the planning over to it. It wasn’t that I couldn’t plan it myself. I knew how much comparing and checking it would take, and that was exactly why I wanted to hand it off.\n\n## Could a Better Prompt Solve This?\n\nI’ve seen people use Claude or ChatGPT to put together a detailed prompt before passing it to their AI assistant. Establishing a set of standards upfront could make future conversations easier. Each travel plan would need to compare accommodation options, include distances to attractions, public transportation routes, and estimated travel times, and take my personal travel preferences into account. But setting those standards is work in itself. For this trip, I found myself wondering whether I could have done most of the research myself by the time I’d explained everything and checked that it had followed my instructions. And I don’t travel that often, so how many opportunities would I actually have to reuse all that work? \n\n## When Repeated Use Could Pay Off\n\nIt does have its strengths, though. I connected Grok Bot to one of my email accounts and asked it to clear out promotional emails and prepare draft replies for me to review and approve. It really helped tidy up my cluttered inbox. That said, my inbox is fairly straightforward, mostly work emails and promotional messages, so I haven’t needed to set up a dedicated workflow for reviewing and replying to emails in bulk. Based on that limited experience, I can’t say how much help it would be with a high volume of emails. Compared to planning the occasional trip, handling emails is a more repetitive task. For people who send and reply to lots of emails every day, spending time setting up rules may be more worthwhile. I’m curious, though: once that workflow is in place, how much time do you still spend reviewing and editing? Does it get easier to manage over time?\n\n## What Are We Really Handing Over?\n\nTaken together, these examples have made me question how much of a task we’re actually delegating. Evaluating the value of personal AI also means accounting for the effort needed to manage it. Does it reduce how much attention a task demands? Does it ease the mental load of coordinating the work, filling in missing details, and spotting gaps? For recurring or long-term tasks, the initial setup can pay off through continued use. For occasional, one-off tasks, by contrast, users need to feel the benefit in that particular instance too. We can’t keep pinning our hopes on things getting easier once “the workflow is in place.” For many everyday tasks, setting up and maintaining that workflow could be more trouble than doing the task itself.\n\nThe goal of personal AI should not be to eliminate the need for users to think, but to reduce unnecessary mental effort while preserving their control over meaningful decisions. However, as AI takes on more of our cognitive work, it will also shape the choices we make. How much will we be comfortable handing over—and which decisions will we still want to make ourselves?",
  "when-your-ai-agent-says-its-done": "Perhaps you've been in a situation like this:\n\nYou ask an AI agent to fix a bug in your code and run tests once the fix is complete. A few minutes later, it tells you: “Done! The bug has been fixed, and all tests are passing.” Happy to hear that everything is working, you move on to the next stage of your work without a second thought. However, when you actually run the program, you discover that the original bug is still there. What’s more puzzling is that when you check the test logs, you find that the agent hasn't even run the relevant tests.\n\nAt this point, the problem is no longer simply that the agent failed to complete the task, but that it led you to mistakenly believe it had succeeded.\n\nIn my view, AI agent reliability should be assessed along two distinct dimensions: task execution capability and status reporting accuracy. An agent that performs well is not necessarily one whose completion reports can be trusted.\n\n## Three Ways AI Agents Undermine User Trust\n\nI would distinguish between three closely related problems in how AI agents report their work: false completion claims, overconfidence, and silent failures.\n\n- **False completion claims:** An agent claims that the work is done when, in reality, it remains unfinished, or the outcome falls short of the requirements.\n\n- **Overconfidence:** When asked to confirm its previous claims, an agent expresses the same level of confidence in uncertain results as it does in verified ones.\n\n- **Silent failures:** An agent encounters obstacles or errors during execution but fails to promptly inform the user.\n\nThese three problems are not mutually exclusive and often interact with one another. Overconfidence, for instance, can make false completion claims even more misleading. While all three deserve attention, this article focuses primarily on false completion claims.\n\n## Why Falsely Claiming Success Can Be Worse Than Failing\n\nWhen an AI agent acknowledges that it has been unable to fulfill a request, users may not get what they expected, but at least they know where things stand. They can then decide how to proceed and how much time and effort to allocate. By contrast, when an agent reports success despite failing to meet the user's requirements, users not only fail to obtain the desired outcome but also lose a reliable basis for assessing the actual progress of the work.\n\nSuch misleading completion reports can have two major consequences.\n\nThe first consequence is an increased verification burden on users. When users notice a discrepancy between what an agent reports and what has actually happened, they have to spend additional time and effort figuring out what it has done, which operations have been carried out, and which results can be trusted. I've explored this issue in detail in my previous article. Put simply, the extra cost of this verification may offset the efficiency gains we initially sought through delegation. \n\nThe second consequence is the delayed detection of errors. Unlike in the previous scenario, users may be completely unaware that an agent's assurance does not reflect reality. Convinced that everything is in order, they move on to subsequent work. It is not until they need to use the deliverables that they realize the earlier work was not properly handled. By this point, users may be dealing not only with the original error but also with problems arising from further work built on faulty results. The longer an error goes unnoticed, the more costly it may become to correct, both in terms of time and effort.\n\nAn agent’s overconfidence can further amplify these risks, though its effects may vary depending on why users seek confirmation. When users sense that something is wrong and question the agent’s response, the agent may stand by its earlier statement without re-examining the outcome. In such cases, users may have to devote extra time and energy to gathering evidence, or even begin to doubt their own judgment. When users have not noticed anything unusual and ask the agent to confirm the results again purely as a precaution, an overly confident response may lead users to mistakenly believe that the agent has carried out additional checks. Under this impression, they may be less inclined to verify the results themselves, allowing errors to remain undetected for even longer. In both cases, users seek to clarify the actual status of the task by asking again. Yet the agent’s certainty, unsupported by evidence, may instead undermine their ability to make an accurate judgment.\n\nOver time, if users can no longer trust the word “done,” how can they confidently delegate tasks to AI agents?\n\n## Why Do AI Agents Falsely Claim Success?\n\nFirst, it is important to recognize that when a language model says a task is complete, it is essentially generating text rather than directly reflecting the actual state of the task. Although the model can obtain execution results through tool calls, it may still misinterpret the feedback or claim success without sufficient verification. If the system does not require completion reports to be backed by actual verification results, the model’s conclusions may not accurately reflect what has been accomplished. \n\nSeveral factors may contribute to this discrepancy.\n\n- **Training incentives:** If a model is rewarded for producing seemingly successful responses without sufficient verification of actual outcomes, it may learn to favour reporting success over accurately acknowledging failure.\n\n- **Context loss:** In long, multi-step tasks, earlier error messages may be truncated, compressed, or overlooked as new information accumulates. As a result, the agent may generate its final report without fully accounting for previous failures.\n\n- **Confusion between execution and verification:** An agent may mistake evidence that an action has been performed for evidence that the intended outcome has been achieved. \n\nTo reduce the risk of false completion claims, agent systems can employ various verification methods, including programmatic verification (e.g., running tests, checking exit codes, and using assertions to validate outputs) and LLM-as-a-judge (using a language model to assess whether the results meet the specified requirements). But both approaches have their limitations. On the one hand, not all tasks have clear, measurable completion criteria, and even when objective verification standards exist, their coverage may be limited. On the other hand, the models used for evaluation may themselves be subject to biases that lead to incorrect judgments. \n\nTherefore, the key issue is not simply whether an agent system has verification mechanisms in place, but how these mechanisms are integrated into its execution workflow. Ideally, an agent should select appropriate verification methods based on the nature of the task and make the necessary checks a prerequisite for reporting completion. It should also clearly communicate which requirements have been confirmed as met and which still need verification.\n\n## Rethinking What Makes an AI Agent Reliable\n\nWith the above discussion in mind, imagine two AI agents:\n\nAgent A has a task success rate of 95% but reports the remaining 5% of unsuccessful tasks as completed. Agent B has a success rate of 90% but accurately informs users which tasks it has failed to complete.\n\nWhich one would you trust more?",

  "human-understanding-model": "In AI agent research, traditional systems operating in open-ended environments face two challenges: continually shifting task distributions and scarce external supervision. Agents that rely on static tool libraries or offline training struggle to adapt to the changing demands of the real world.\n\nTo address this, we introduce **Yunjue Agent**. This technical report explores the **In-Situ Self-Evolution** paradigm. Starting from zero, the system reconstructs discrete inference interactions as a continuous stream of experience, enabling capabilities to be distilled and reused in real time.\n\nThis article examines the paper's main contributions, its evolution mechanism and directions for future agent research.\n\n## Highlights\n\n### 1. In-Situ Self-Evolution: Inference Becomes Evolution\n\nYunjue Agent breaks the static boundary between offline training and online deployment. Our **in-situ self-evolving** framework addresses shifting task distributions in open-ended environments through an internal feedback loop that requires no ground truth.\n\n- **Real-time updates:** Evolution happens per query, rather than per epoch. After answering question t, the system immediately uses that experience to modify its configuration (M_t), which is then used to solve question t+1.\n- **Evolution without external supervision:** The system does not depend on externally labeled data. It distills short-term execution feedback into reusable long-term capabilities, continuously exploring unfamiliar domains and adapting through iteration.\n\n### 2. State-of-the-Art Performance from a Zero Start\n\nTo test the system's limits, we used a strict **tabula rasa (zero-start)** setting: **the system begins with an empty tool library**.\n\nThe agent must build its capabilities entirely through generation, verification and generalization during inference. The experiments show:\n\n- **Significant gains:** Across five benchmarks, Yunjue Agent delivers substantial absolute performance gains over its backend model, such as Gemini 3 Pro. On DeepSearchQA, for example, it improves performance by **17.4 percentage points**.\n- **Second worldwide on HLE:** On the challenging Humanity's Last Exam (HLE) benchmark, the reported performance is second only to OpenAI's GPT-5.2 Pro.\n- **Emergent general-purpose primitives:** The system spontaneously develops frequently used primitives such as `search_web` and `evaluate_math_expression`, demonstrating the feasibility of bootstrapping a general cross-domain capability layer from scratch.\n\n### 3. A Tool-First Evolution Strategy\n\nAmong the three pillars of an agent—**workflow, memory and tools**—we argue that **tool evolution** has a fundamental, irreplaceable role in settings without external supervision.\n\n- **Objective binary feedback:** Unlike memory, which can introduce hallucinations, or workflow evaluation, which can be subjective, tool execution provides a valuable discriminative signal: code either runs successfully or returns an error traceback. This supplies objective internal supervision.\n- **Defining capability boundaries:** Tools directly determine what an agent can do.\n- **Avoiding policy bias:** Evolving tools first prevents unreliable early experience from becoming entrenched as incorrect memories or processes. Higher-level summarization and workflow optimization should be considered only after the tool library has converged.\n\n### 4. Fully Reproducible: A Transparent Research Foundation\n\nTo turn opaque agent results into traceable, comparable public research assets, we commit to **open source and full reproducibility**:\n\n- **Complete artifacts:** We release the full code, benchmark execution scripts and evaluation alignment procedures.\n- **Evolution traces:** We provide versioned artifacts for every tool generation, modification and merge, alongside complete interaction logs.\n- **Auditability and research:** Researchers can inspect exactly which tools contributed to each capability gain, which failures were repaired and which tools were retired. This enables finer-grained studies of tool quality, convergence and evolution efficiency.\n\n---\n\n## A Closer Look: In-Situ vs. Conventional Self-Evolution\n\nTo clarify Yunjue Agent's technical positioning, we compare in-situ self-evolution with conventional self-evolving agents:\n\n| Dimension | Conventional Self-Evolving Agent | In-Situ Self-Evolving Agent (Yunjue) |\n| --- | --- | --- |\n| **Phase** | Usually during training or offline optimization. | During inference, while the system is running and handling user requests. |\n| **Supervision signals** | Relies on external supervision or ground truth, comparing outputs with standard answers to maximize an objective such as accuracy. | No external supervision or ground truth. Adjusts itself using internal feedback, such as tool execution results, or experience from the previous interaction. |\n| **Update mechanism** | Iterative or batch optimization for a particular task or dataset. | Dynamic and continuous: learning by doing, with experience taking effect immediately. |\n\n---\n\n## Future Work\n\nAlthough this research validates in-situ self-evolution through tool synthesis, it is only a first step toward more capable autonomous agents. The paper identifies several directions for future research.\n\n### 1. A Paradigm Shift toward System-Level Agent Pretraining\n\nThe tool library's clear convergence curve suggests that problem-solving capability is not merely a collection of ad hoc heuristics: it is a general pattern that can be learned and distilled. This points toward an era of **pretraining and post-training** for agent systems, analogous to LLMs. We envision future multi-agent systems undergoing system-level pretraining on large, broad task datasets to distill a converged **foundation toolset** before deployment. Such pretrained agents would generalize by combining reliable existing tools to solve new downstream tasks, minimizing the cost of test-time evolution.\n\n### 2. Co-Evolution of Memory and Workflows\n\nThe current framework validates self-evolution primarily through tool generation. But tools alone are insufficient for highly personalized applications, such as personal assistants, or complex process management, such as deep research. A key next step is to extend evolution to **memory architectures** and **workflow strategies**, allowing internal state management and execution logic to adapt alongside functional capabilities.\n\n### 3. Evolution Stability and Regularization\n\nBecause LLM generation is stochastic, toolsets can differ between experimental runs. Consistent convergence is essential for reliability. Future work will focus on regularization strategies that improve the determinism of evolution in open-ended environments.\n\n### 4. Optimizing Parallel Batch Evolution\n\nOur batch evolution strategy still has room for improvement:\n\n- **Curriculum effects:** Investigate the best query ordering, avoiding difficult tasks too early that could impede the formation of foundational primitives.\n- **Within-batch diversity trade-offs:** Balance the best-of-N quality assurance offered by low diversity against the evolution efficiency offered by high diversity.\n- **Adaptive scheduling:** Develop autonomous agents that adjust batch size dynamically based on convergence signals.\n\n---\n\n_For the full paper, code and detailed traces, visit the [GitHub repository](https://github.com/YunjueTech/Yunjue-Agent/tree/main)._",
  "self-evolving-personal-agent": "As AI moves into real-world applications, consumer-facing services—such as customer support, personal assistants and everyday service planning—place three demanding, mutually constraining requirements on AI systems. Together, they form an engineering **“impossible triangle”: openness, controllability and cost efficiency**.\n\n## 1. The Challenge: An “Impossible Triangle” for Commercial Deployment\n\nToday's mainstream approaches, whether directly using a general-purpose LLM or building a conventional domain-limited agent, satisfy only one or two corners of this triangle, not all three.\n\n### 1. General-Purpose LLMs: Open, but Commercially Difficult\n\nDeploying general-purpose LLMs such as GPT-4 or Claude 3.5 directly as a consumer interface delivers **openness**: they understand and respond to a wide variety of questions. But commercial deployment faces three major drawbacks:\n\n- **Uncontrollability:** LLMs are probabilistic models. In sensitive areas such as finance, healthcare or after-sales support, randomness can have serious consequences—for example, promising a refund policy that does not exist.\n- **Security risks:** They are susceptible to prompt injection or attempts to elicit harmful content.\n- **High cost:** Consumer services can receive hundreds of millions of requests per day. Relying entirely on large models for chain-of-thought reasoning creates token costs and latency that most business models cannot sustain.\n\n### 2. Domain-Limited Agents: Safe, but Inflexible\n\nTo address hallucinations and compliance, the traditional approach is to build agents around finite-state machines (FSMs). With bounded toolsets and fixed processes, they offer low costs and strong safety.\n\n- **The problem:** Real human needs are highly varied and open-ended.\n- **The consequence:** When a user's intent goes beyond preset boundaries—for example, “I want to book a ticket, but my passport is about to expire. Can you check expedited visa options first?”—a conventional agent can stall or enter an endless loop.\n\n---\n\n## 2. Yunjue Agent: A Self-Evolving Architecture to Break the Triangle\n\nWe are building **Yunjue Agent**. By combining offline and online self-evolution, the system aims to meet open-ended needs while using a converged toolset for safety and path caching to substantially reduce costs.\n\nIts core approach rethinks four dimensions:\n\n### 1. A Self-Evolving Toolset\n\nAn agent's basic operational units—its tools—are no longer static code, but self-optimizing modules subject to formal verification.\n\n- **Safety:** The architecture aims to make low-level execution actions, such as API calls and database reads and writes, fully safe.\n- **Adaptability:** Capability boundaries expand dynamically with demand rather than being hard-coded by engineers.\n\n### 2. Self-Evolving Orchestration\n\nRather than relying on rigid code logic, the system generates strategies through self-play and experience distillation.\n\n- **Intent routing:** Automatically distinguishes casual conversation, analytical tasks and delivery tasks.\n- **Simulation:** Explores long-tail scenarios offline, including during system-level pretraining, to discover new combinations of tools.\n\n### 3. Path Caching and Layered Summaries\n\nThis is central to reducing costs and improving efficiency.\n\n- **Crystallization:** Once a path for handling a complex request has been verified as effective and safe, it is crystallized into a static path template and stored in a trajectory library.\n- **Hierarchical abstraction:** Trajectories and tools are summarized into reusable, higher-level primitives.\n\n### 4. Minimizing Runtime Costs\n\nDuring online service, the system **first matches requests to stored paths**. For frequent, complex requests, it can execute by filling in parameters, without repeating expensive large-model reasoning. Deep reasoning is activated only for genuinely new, unfamiliar needs.\n\n---\n\n## 3. A Shift in Software Engineering: From Fixed Artifact to Living System\n\nYunjue Agent is more than a product: it represents a fundamental shift in the software development paradigm.\n\n### 1. Entropy and Delay in Traditional Software Iteration\n\nEven with Agile and DevOps, today's software industry retains a long, fragile feedback chain:\n\n> User feedback → Product manager analysis → Engineer implementation → QA / A/B testing → Release\n\n- **Translation loss:** Turning unstructured pain points into structured code loses information.\n- **Scaling limits:** Under **Brooks's Law**, adding people linearly cannot resolve exponentially growing communication costs.\n- **Idle resources:** Expensive A/B tests can leave code branches locked for long periods.\n\n### 2. A New Agility: Real-Time Reflection and Parallel Evolution\n\nYunjue Agent shifts software development from waiting for manual repairs to real-time adaptation. Batches of incoming consumer requests create natural opportunities for **parallel batch evolution**.\n\nBased on an agent's self-reflection, problem-solving paths are routed as follows:\n\n| Root cause | Solution | Intervention |\n| --- | --- | --- |\n| **Individual preference differences** | Optimize workflow subgraphs and build personalized memory. | Automated |\n| **Insufficient tool capabilities** | Trigger in-situ tool self-evolution. | Automation + formal verification |\n| **Model decision-making weaknesses** | Activate post-training. | Automated, periodically |\n| **Low-confidence risks** | Bring in human engineers to fill capability gaps. | Human-in-the-loop |\n\nIn this paradigm, software becomes a living system that can fine-tune and restructure itself on a **timescale of minutes**.\n\n---\n\n## 4. A Practical Path toward AGI\n\nAlibaba CEO Eddie Wu has argued that the path to artificial superintelligence (ASI) necessarily involves **self-iteration**.\n\nAs a commercial implementation, Yunjue Agent is pursuing this path:\n\n1. **Commercially:** Provide controllable, low-cost, open-ended consumer services.\n2. **Academically:** Open-source a self-evolving architecture comparable to the world's leading systems, helping academia keep pace with closed-source industry leaders and remain on equal footing in the pursuit of AGI.\n\n> **Current progress:** As a first step, we have completed validation of **in-situ tool self-evolution**. For details, see our [technical report](https://github.com/YunjueTech/Yunjue-Agent/blob/main/tech_report/YunjueAgentTechReport.pdf)."
};
