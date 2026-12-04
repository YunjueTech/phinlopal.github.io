<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Site copy and sample data live in src/content/site.ts; sections import from it so copy edits stay in one place.
- About name-meaning content uses the shared editorial row in normal flow after principles, so it does not alter the opening scroll sequence.
- Founder profiles use source-attributed shared content and uploaded portrait asset pointers in an avatar-left/text-right grid, so presentation changes preserve copy and asset provenance.
- Journal source bodies and legal disclosures stay in the site content collection and share a safe Markdown renderer; translated articles identify their original language and source, and placeholders remain explicit so previews never masquerade as published research.
- Legal pages use a shared bounded reading layout; email-based privacy actions create drafts, not automated operations, preserving the preview-only application behavior.
- The shared footer uses a responsive information grid and an SVG text wordmark; its fixed viewBox scales typography without viewport-based font sizes.
- Opening and early-access pointer visuals share a viewport-paused canvas field with reduced-motion support; a tested curve loops autonomously on narrow screens or touch devices and allows pointer takeover only on wide mouse devices; required-field validation preserves preview-only submission behavior.
- Pointer-field color weights live in a tested browser-safe palette module and resolve semantic CSS shade tokens; this keeps accent proportions explicit without altering other sections.
- Country options use a checked-in label collection rather than runtime Intl names, preventing server/browser locale-data differences during hydration.
- Applicant quotes use their own content collection and paired masked ticket panels at the identity divider, so presentation edits preserve form choices and notch alignment.
- Applicant avatar images are cropped from supplied artwork and referenced through asset pointers in the quote collection, preserving character order without embedding upload binaries.
- Journal category and keyword state live in URL search parameters; a tested browser-safe ranking helper weights title matches above excerpts so previews and article results share relevance ordering.
- Journal covers use original uploaded asset pointers from the article collection across listings, search and details; contain-fit images preserve cover text, while a shared gutter and twelve-column featured layout retain alignment.
- Journal article details share one bounded editorial frame with aligned header, cover and metadata columns plus an inset reading column; fixed aspect ratios and breakpoint-based type prevent viewport-dependent shifts.
- Homepage research uses source-attributed content and benchmark values from site content; SVG mechanism diagrams remain browser-safe and animate only after viewport entry, with reduced-motion overrides.
- Scroll motion uses Lenis (smooth scroll, set up in src/components/site/Shell.tsx) plus small hand-rolled hooks in src/components/site/motion.tsx; no GSAP, keeping the bundle small.
- The context gallery initializes Three.js inside an effect, keeps frame state outside React and derives seeded layout/timing in a tested pure module; this preserves SSR and keeps reference animation rules independently verifiable.
- Context photo crops use a tested aspect-preserving helper; a short sticky section and pure scroll sequence drive aggregate-to-scatter and release, so motion is reversible and never runs on an entry timer.
- Context card interiors are painted in a separate canvas helper with per-moment treatments in site content and stable per-story color tokens; presentation changes must not affect the seeded mesh layout or scroll timeline.
- Experience uses a tested pure scroll sequence and independent SVG threads; later threads grow from outside the left edge using only their head clips, never a separate visibility clock, preserving shared clue arrival times and reversible convergence.
- Experience owns the context gallery and horizontal story as one continuous section; the story title stays in its handwritten stage topline with no separate heading band, preserving both scroll timelines and the dark-stage release.
- Ticket acceptance advances the existing scroll-driven tear/handoff rather than creating a second animation clock; refusal only changes local choice state, and reduced motion navigates directly to the destination.
- About uses a tested reversible scroll clock for whole-opening blur, a separate depth/scale purpose scene with a reading hold, and vertical entry into unchanged expanding-circle pages; semantic-color mechanism SVGs stay browser-safe and reduced motion exposes all copy in normal flow.
- Padding, gaps and margins in src/styles.css use --space-* tokens; page edges use --gutter and content-page tops use --page-top (responsive on :root), never raw px above 12px; keeps spacing on one shared scale.
- Font sizes of 18px and above use --type-* tokens on :root, never raw px; keeps headings on one scale.
- Narrow reading layouts use bounded text columns, grid-based handoff controls and shared founder-highlight rows; this prevents clipping and baseline drift without changing scroll clocks.
- Back-to-top visibility uses a tested viewport threshold on the three main pages and the existing Lenis clock; journey artwork shares a fixed footprint so page transitions retain alignment.
- Clue stickers bake smooth white outlines into transparent assets; CSS adds only shadow to avoid jagged stacked filters.
- Grow cards share two grid rows, bottom-align artwork above the skill panel, and use matching panel insets and radii so text wrapping cannot enlarge the artwork-to-skill gap.
- Grow artwork carries original width/height attributes and auto height so uploaded proportions remain uncropped with stable layout.
- Navigation width uses the shared content gutter and a tested scroll-direction helper with hysteresis; CSS owns width easing and reduced-motion handling to prevent trackpad flutter and layout scaling.
- Grow cards: sticky at all widths, top clamped in JS so tall cards show fully before being covered.
