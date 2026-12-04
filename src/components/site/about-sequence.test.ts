import { describe, expect, it } from "vitest";
import { aboutSequence, aboutOpeningReveal, aboutPresentation } from "./about-sequence";

describe("About scroll sequence", () => {
  it("opens three pages in order, retaining a reading interval", () => {
    expect(aboutSequence(0)).toEqual({ second: 0, third: 0, active: 0 });
    expect(aboutSequence(0.5)).toEqual({ second: 1, third: 0, active: 1 });
    expect(aboutSequence(1)).toEqual({ second: 1, third: 1, active: 2 });
  });
  it("returns to the first page when scrolling back", () => {
    const forward = [0, 0.35, 0.5, 0.75, 1].map(aboutSequence);
    const backward = [1, 0.75, 0.5, 0.35, 0].map(aboutSequence).reverse();
    expect(backward).toEqual(forward);
  });
  it("reveals the purpose only after the opening reading interval", () => {
    expect(aboutOpeningReveal(0.08)).toBe(0);
    expect(aboutOpeningReveal(0.18)).toBe(0);
    expect(aboutOpeningReveal(0.28)).toBeCloseTo(0.5);
    expect(aboutOpeningReveal(0.38)).toBe(1);
  });
  it("keeps the fully revealed purpose readable before the upward first-step entrance", () => {
    expect(aboutPresentation(0.42)).toEqual({ reveal: 1, openingBlur: 1, handoff: 0, journey: 0 });
    expect(aboutPresentation(0.52).handoff).toBeCloseTo(0.5);
    expect(aboutPresentation(0.58)).toEqual({ reveal: 1, openingBlur: 1, handoff: 1, journey: 0 });
    expect(aboutPresentation(1).journey).toBe(1);
  });
  it("blurs the entire opening before the purpose settles, reversibly", () => {
    expect(aboutPresentation(0.08).openingBlur).toBe(0);
    expect(aboutPresentation(0.17).openingBlur).toBeCloseTo(0.5);
    expect(aboutPresentation(0.26).openingBlur).toBe(1);
    expect([0, 0.17, 0.42, 0.58, 1].map(aboutPresentation)).toEqual([1, 0.58, 0.42, 0.17, 0].map(aboutPresentation).reverse());
  });
});