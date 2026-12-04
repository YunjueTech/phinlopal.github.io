import { expect, it } from "vitest";
import { ARTICLES, JOURNAL_BODIES } from "@/content/site";

it("retains the two sourced articles without invented entries", () => {
  const sourced = ARTICLES.filter(article => article.source);
  expect(sourced.map(article => article.slug)).toEqual([
    "human-understanding-model", "self-evolving-personal-agent",
  ]);
  expect(sourced.map(article => article.source)).toEqual([
    "https://yunjuetech.com/blog/YunjueAgent", "https://yunjuetech.com/blog/vision",
  ]);
  for (const article of ARTICLES) {
    expect(article.placeholder).toBe(false);
    expect(JOURNAL_BODIES[article.slug]?.length).toBeGreaterThan(1000);
  }
  expect(ARTICLES).toHaveLength(5);
});

it("assigns the trip-planning article to Perspectives", () => {
  expect(ARTICLES.find(article => article.slug === "ai-trip-planning-mental-load")?.category).toBe("Perspectives");
});

it("assigns the consumer-services article to Behind Phinlo", () => {
  expect(ARTICLES.find(article => article.slug === "self-evolving-personal-agent")?.category).toBe("Behind Phinlo");
});

it("assigns the second uploaded article to Perspectives", () => {
  expect(ARTICLES.find(article => article.slug === "when-your-ai-agent-says-its-done")?.category).toBe("Perspectives");
});

it("dates the trip-planning article to November 2026 without inventing a day", () => {
  expect(ARTICLES.find(article => article.slug === "ai-trip-planning-mental-load")?.date).toBe("2026-11");
});

it("dates the agent-completion article to November 2026 without inventing a day", () => {
  expect(ARTICLES.find(article => article.slug === "when-your-ai-agent-says-its-done")?.date).toBe("2026-11");
});

it("publishes the supplied personal-context research overview under Research", () => {
  const article = ARTICLES.find(a => a.slug === "personal-context-system-research");
  expect(article?.category).toBe("Research");
  expect(article?.date).toBe("2026-11-17");
  expect(article?.dateLabel).toBe("November 17, 2026");
  expect(article?.placeholder).toBe(false);
  // cover supplied by the user's uploaded artwork; author and source URL were not, so keep them empty rather than inventing them
  expect(article?.cover).toContain("journal-personal-context.webp");
  expect(article?.author).toBe("");
  expect(article?.source).toBe("");
  const body = JOURNAL_BODIES["personal-context-system-research"];
  expect(body).toContain("Cross-Temporal and Cross-Context Annotation");
  expect(body).toContain("The ultimate research goal is to identify which mechanism improves which type of judgment");
  expect(body).not.toContain("Internal Source Notes");
});