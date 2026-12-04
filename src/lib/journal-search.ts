export type SearchableArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
};

const normalize = (value: string) => value.toLocaleLowerCase().normalize("NFKC").trim();

/** Title matches outweigh summary and category matches; ties prefer newer entries. */
export function searchArticles<T extends SearchableArticle>(articles: readonly T[], query: string): T[] {
  const phrase = normalize(query);
  const terms = [...new Set(phrase.split(/\s+/).filter(Boolean))];
  if (!terms.length) return [...articles];
  return articles.map((article) => {
    const title = normalize(article.title);
    const excerpt = normalize(article.excerpt);
    const category = normalize(article.category);
    const score = terms.reduce((sum, term) => sum +
      (title.includes(term) ? 8 : 0) +
      (excerpt.includes(term) ? 3 : 0) +
      (category.includes(term) ? 1 : 0), 0) + (title.includes(phrase) ? 12 : 0);
    return { article, score };
  }).filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.article.date.localeCompare(a.article.date))
    .map(({ article }) => article);
}