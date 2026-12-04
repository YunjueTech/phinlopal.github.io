import { describe, expect, it } from "vitest";
import { RESEARCH_BENCHMARKS, RESEARCH_STORY } from "@/content/site";

describe("Source-grounded research data", () => {
  it("preserves the five reported benchmark scores and ranks", () => {
    expect(RESEARCH_BENCHMARKS).toEqual([
      { label: "HLE", score: 48, rank: "#2" },
      { label: "DSQA", score: 73.5, rank: "SOTA" },
      { label: "FSC", score: 65, rank: "SOTA" },
      { label: "xSciQA", score: 76.5, rank: "SOTA" },
      { label: "xDS", score: 59.7, rank: "#2" },
    ]);
  });
  it("links evidence to the actual paper rather than a sample journal entry", () => {
    expect(RESEARCH_STORY.cards.find(c => c.id === "evidence")?.href).toBe("https://arxiv.org/abs/2601.18226");
    expect(RESEARCH_STORY.source).toBe("https://yunjuetech.com/tech");
  });
  it("tells the section story as three layers, bottom up", () => {
    expect(RESEARCH_STORY.body).toMatch(/signal layer/i);
    expect(RESEARCH_STORY.body).toMatch(/agent layer/i);
    expect(RESEARCH_STORY.body).toMatch(/zero-skill/i);
  });
  it("names the owning layer on every card", () => {
    const card = (id: string) => RESEARCH_STORY.cards.find(c => c.id === id);
    expect(card("fusion")?.panelLabel).toBe("SIGNAL LAYER : RAW SIGNALS → SHARED CONTEXT");
    expect(card("agent")?.panelLabel).toBe("AGENT LAYER : INFERENCE → EVOLUTION");
    expect(card("evidence")?.panelLabel).toBe("AGENT LAYER : REPORTED BENCHMARK RESULTS");
    expect(card("skills")?.label).toBe("APPLICATION LAYER : ZERO-SKILL");
  });
  it("drops the schematic caption and the trailing source note", () => {
    expect(RESEARCH_STORY.cards.find(c => c.id === "fusion")?.footnote).toBeUndefined();
    expect("attribution" in RESEARCH_STORY).toBe(false);
  });
  it("shows the nightly sandbox steps and the tool and skill definitions", () => {
    const skills = RESEARCH_STORY.cards.find(c => c.id === "skills");
    expect(skills?.steps?.map(s => s.label)).toEqual(["AUDIT THE DAY", "GROW THE PROFILE", "FIND THE GAP", "BUILD TOOLS"]);
    expect(skills?.steps?.every(s => s.detail.length > 0)).toBe(true);
    expect(skills?.points.map(p => p.split(" ")[0])).toEqual(["Tool", "Skill"]);
  });
});