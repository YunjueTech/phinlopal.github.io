import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ARTICLES, JOURNAL_BODIES, LEGAL } from "@/content/site";
import { PillButton } from "@/components/site/Shell";
import { EditorialText } from "@/components/site/EditorialText";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const article = ARTICLES.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => ({
    links: loaderData?.article.cover ? [{ rel: "preload", as: "image", href: loaderData.article.cover, fetchPriority: "high" }] : [],
    meta: loaderData
      ? [
          { title: `${loaderData.article.title} — Phinlo Journal` },
          { name: "description", content: loaderData.article.excerpt },
          { property: "og:title", content: loaderData.article.title },
          { property: "og:description", content: loaderData.article.excerpt },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
          ...(loaderData.article.cover.startsWith("https://") ? [
            { property: "og:image", content: loaderData.article.cover },
            { name: "twitter:image", content: loaderData.article.cover },
          ] : []),
        ]
      : [
          { title: "Article not found — Phinlo Journal" },
          { name: "description", content: "This Phinlo Journal entry is unavailable. Explore research, product notes and perspectives in the Journal." },
          { property: "og:title", content: "Article not found — Phinlo Journal" },
          { property: "og:description", content: "Explore Phinlo's research, product notes and perspectives in the Journal." },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "robots", content: "noindex" },
        ],
  }),
  notFoundComponent: () => (
    <div className="grid min-h-[70vh] place-items-center pt-32 text-center">
      <div>
        <p className="font-hand text-3xl">This entry doesn't exist.</p>
        <Link to="/journal" className="mt-6 inline-block border-b border-ink">Back to the Journal</Link>
      </div>
    </div>
  ),
  component: Article,
});

function Article() {
  const { article: a } = Route.useLoaderData();
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2);
  return (
    <article className="journal-article">
      <div className="journal-article-frame">
        <nav className="journal-article-back" aria-label="Article navigation">
          <Link to="/journal">← Journal</Link>
        </nav>
        <header className="journal-article-header">
          <p className="journal-article-category">{a.category}</p>
          <h1>{a.title}</h1>
          <p className="journal-article-deck">{a.excerpt}</p>
          {a.cover && <div className="journal-article-cover"><img src={a.cover} alt={a.title} width={1920} height={1080} fetchPriority="high" loading="eager" decoding="async" /></div>}
        </header>
        <div className="journal-article-meta-band">
          <div className="journal-article-meta">
            {a.date && <time dateTime={a.date}>{a.dateLabel ?? a.date}</time>}
            <div>{a.author && <span>{a.author}</span>}<span>{a.read} read</span></div>
          </div>
        </div>
      <div className="journal-article-body" lang="en">
        {!a.placeholder && a.source && <p className="journal-source">Translated from the original Chinese article by <a href={a.source} target="_blank" rel="noreferrer">Yunjue Technology ↗</a>. Reading time is estimated; research results reflect the original publication.</p>}
        <EditorialText>{JOURNAL_BODIES[a.slug] ?? LEGAL.placeholderBody}</EditorialText>
      </div>
      <section className="journal-article-related" aria-labelledby="keep-reading">
        <h2 id="keep-reading" className="font-hand">Keep reading</h2>
        <div className="journal-related-grid">
          {more.map((m) => (
            <Link key={m.slug} to="/journal/$slug" params={{ slug: m.slug }} className="journal-related-story">
              {m.cover && <div className="journal-card-cover"><img src={m.cover} alt={m.title} width={1920} height={1080} loading="lazy" /></div>}
               <p className="journal-meta">{m.category}{m.date ? ` · ${m.dateLabel ?? m.date}` : ""}</p>
              <h3>{m.title}</h3>
            </Link>
          ))}
        </div>
        <div className="journal-article-cta"><PillButton to="/" hash="early-access">Join the beta</PillButton></div>
      </section>
      </div>
    </article>
  );
}
