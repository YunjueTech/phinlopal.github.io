import { describe, expect, it } from "vitest";
import { searchArticles } from "./journal-search";

const articles = [
  { slug: "summary", title: "Personal agents", excerpt: "Research about memory", category: "Research", date: "2026-11-10" },
  { slug: "title", title: "Memory you can edit", excerpt: "A transparent personal agent", category: "Behind Phinlo", date: "2026-01-01" },
  { slug: "other", title: "Everyday life", excerpt: "Connected moments", category: "Perspectives", date: "2026-11-09" },
];

describe("Journal keyword search", () => {
  it("ranks relevant title matches above excerpt matches", () => {
    expect(searchArticles(articles, " memory ").map((a) => a.slug)).toEqual(["title", "summary"]);
  });
  it("matches multiple keywords without case sensitivity", () => {
    expect(searchArticles(articles, "MEMORY EDIT")[0]?.slug).toBe("title");
  });
  it("excludes unrelated articles and handles no matches", () => {
    expect(searchArticles(articles, "guitar")).toEqual([]);
  });
  it("returns all articles for an empty query", () => {
    expect(searchArticles(articles, "  ")).toEqual(articles);
  });
});