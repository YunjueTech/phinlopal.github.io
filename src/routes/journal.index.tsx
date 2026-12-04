import { createFileRoute, Link, type SearchSchemaInput } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { searchArticles } from "@/lib/journal-search";
import { ARTICLES, CATEGORIES, JOURNAL_ALL, JOURNAL_PAGE } from "@/content/site";
import { Reveal, SplitLines } from "@/components/site/motion";

const FEATURED = ARTICLES.find((a) => a.slug === JOURNAL_PAGE.featuredSlug) ?? ARTICLES[0];

export const Route = createFileRoute("/journal/")({
  validateSearch: (search: { category?: unknown; q?: unknown } & SearchSchemaInput) => ({
    category: typeof search.category === "string" ? search.category : "All",
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({
    links: FEATURED ? [{ rel: "preload", as: "image", href: FEATURED.cover, fetchPriority: "high" }] : [],
    meta: [
      { title: "Journal — Phinlo research, product notes & perspectives" },
      { name: "description", content: "Research on Human Understanding and Self-Evolving Agents, behind-the-scenes product notes, and perspectives on people and AI." },
      { property: "og:title", content: "Phinlo Journal" },
      { property: "og:description", content: "Research, product thinking and perspectives from the team building Phinlo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(FEATURED?.cover.startsWith("https://") ? [
        { property: "og:image", content: FEATURED.cover },
        { name: "twitter:image", content: FEATURED.cover },
      ] : []),
    ],
  }),
  component: Journal,
});

const FILTERS = [JOURNAL_ALL, ...CATEGORIES];
const folderTones = {
  All: "paper",
  Research: "lime",
  "Behind Phinlo": "sky",
  Perspectives: "peach",
} as const;

function Journal() {
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [searchFocused, setSearchFocused] = useState(false);
  const [previewDismissed, setPreviewDismissed] = useState(false);
  const cat = FILTERS.some((f) => f.id === category) ? category : "All";
  const matches = searchArticles(ARTICLES, q);
  const list = matches.filter((a) => cat === "All" || a.category === cat);
  const featured = FEATURED;
  const showPreview = searchFocused && !previewDismissed && q.trim().length > 0;
  const updateQuery = (value: string) => {
    setPreviewDismissed(false);
    void navigate({ search: (prev) => ({ ...prev, q: value }), replace: true, resetScroll: false });
  };
  const active = FILTERS.find((filter) => filter.id === cat) ?? JOURNAL_ALL;
  return (
    <div className="journal-page bg-grid pb-10 pt-40">
      <div className="journal-container">
        <header className="journal-heading">
          <h1 className="font-title"><SplitLines lines={[JOURNAL_PAGE.title]} /></h1>
          <p className="font-hand">{JOURNAL_PAGE.subtitle}</p>
        </header>

        {featured && <div className="journal-feature">
          <Link to="/journal/$slug" params={{ slug: featured.slug }} className="journal-feature-link group">
            <div className="journal-feature-cover"><img src={featured.cover} alt={featured.title} width={1920} height={1080} fetchPriority="high" loading="eager" decoding="async" /></div>
            <div className="journal-feature-copy">
              <p className="journal-meta">{JOURNAL_PAGE.featuredLabel} · {featured.dateLabel ?? featured.date}</p>
              <h2 title={featured.title}>{featured.title}</h2>
              <p className="journal-feature-excerpt">{featured.excerpt}</p>
              <span className="journal-read">Read story <ArrowUpRight size={18} aria-hidden="true" /></span>
            </div>
          </Link>
        </div>}

        <div className="journal-search" onFocus={() => setSearchFocused(true)} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setSearchFocused(false);
        }}>
          <form role="search" className="journal-search-bar" onSubmit={(event) => {
            event.preventDefault();
            setPreviewDismissed(true);
            document.getElementById("journal-article-list")?.scrollIntoView({ block: "start", behavior: "smooth" });
          }}>
            <Search size={20} aria-hidden="true" />
            <input type="search" aria-label="Search journal articles" placeholder={JOURNAL_PAGE.searchPlaceholder} value={q}
              aria-expanded={showPreview} aria-controls="journal-search-preview"
              onKeyDown={(event) => { if (event.key === "Escape") setPreviewDismissed(true); }}
              onChange={(event) => updateQuery(event.target.value)} />
            {q && <Button type="button" variant="ghost" size="icon" aria-label="Clear search" onClick={() => updateQuery("")}><X /></Button>}
          </form>
          {showPreview && <div id="journal-search-preview" className="journal-search-preview" aria-label="Search previews">
            <p className="journal-preview-label" role="status">{matches.length ? "Most relevant" : "No matching stories"}</p>
            {matches.slice(0, 5).map((a) => <Link key={a.slug} to="/journal/$slug" params={{ slug: a.slug }} className="journal-preview-result">
            {a.cover && <div className="journal-preview-cover"><img src={a.cover} alt="" width={1920} height={1080} /></div>}
               <span><strong>{a.title}</strong><small>{a.category}{a.date ? ` · ${a.dateLabel ?? a.date}` : ""}</small></span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>)}
          </div>}
        </div>

        <Reveal className="journal-folders">
          <div className="journal-folder-tabs" aria-label="Filter journal articles">
            {FILTERS.map((filter, i) => {
              const selected = cat === filter.id;
              const first = i === 0;
              const last = i === FILTERS.length - 1;
              return (
                <Button
                  variant="ghost"
                  key={filter.id}
                  type="button"
                  aria-pressed={selected}
                  aria-controls="journal-article-list"
                  onClick={() => void navigate({ search: (prev) => ({ ...prev, category: filter.id }), resetScroll: false })}
                  style={{ zIndex: selected ? 10 : i + 1 }}
                  className={`journal-folder journal-folder--${folderTones[filter.id]} ${selected ? "is-active" : ""}`}
                >
                  <span className="journal-folder-shape" aria-hidden="true">
                    <svg className="journal-folder-edge" viewBox="0 0 26 60" preserveAspectRatio="none">
                      <path d={first ? "M0 60V12Q0 0 12 0H27V60Z" : "M0 60L18 8Q20.6 0 27 0V60Z"} />
                    </svg>
                    <span className="journal-folder-body" />
                    <svg className="journal-folder-edge" viewBox="0 0 26 60" preserveAspectRatio="none">
                      <path d={last ? "M-1 0H14Q26 0 26 12V60H-1Z" : "M-1 0Q5.4 0 8 8L26 60H-1Z"} />
                    </svg>
                  </span>
                  <span className="journal-folder-label">{filter.id === "All" ? "All notes" : filter.id}</span>
                </Button>
              );
            })}
          </div>

          <div className="journal-folder-sheet journal-folder-sheet--paper">
            <div className="journal-folder-summary">
              <p>{active.blurb}</p>
            </div>

            <div id="journal-article-list" className="journal-card-grid" aria-live="polite">
              {list.map((a) => (
                <Link key={a.slug} to="/journal/$slug" params={{ slug: a.slug }} className="journal-article-card group">
                  {a.cover && <div className="journal-card-cover"><img src={a.cover} alt={a.title} width={1920} height={1080} loading="lazy" /></div>}
                   <p className="journal-meta">{a.dateLabel ?? (a.date || a.category)}</p>
                  <h2 title={a.title}>{a.title}</h2>
                  <p className="journal-card-excerpt">{a.excerpt}</p>
                </Link>
              ))}
              {!list.length && <div className="journal-empty"><h2>No stories found.</h2><p>Try another keyword or category.</p>
                <Button variant="link" onClick={() => void navigate({ search: { q: "", category: "All" }, resetScroll: false })}>Show all stories <ArrowUpRight /></Button>
              </div>}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
