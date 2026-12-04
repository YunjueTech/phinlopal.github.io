import { describe, expect, it } from "vitest";
import { hintSweep, usesAutomaticHints } from "./hint-path";

describe("opening background sweep", () => {
  it("travels left to right along a curve then stops on desktop", () => {
    expect(hintSweep(0, false).x).toBeLessThan(0);
    expect(hintSweep(2, false).x).toBeCloseTo(0.5);
    expect(hintSweep(2, false).y).toBeGreaterThan(hintSweep(0, false).y);
    expect(hintSweep(20, false)).toEqual(hintSweep(4, false));
  });
  it("repeats the same path on mobile", () => {
    expect(hintSweep(9, true)).toEqual(hintSweep(1, true));
  });
  it("keeps the complete 170px field outside both mobile edges at the loop seam", () => {
    expect(hintSweep(0, true, 393).x * 393).toBeCloseTo(-220);
    expect(hintSweep(6, true, 393).x * 393).toBeCloseTo(613);
    expect(hintSweep(7.99, true, 393)).toEqual(hintSweep(6, true, 393));
    expect(hintSweep(8, true, 393)).toEqual(hintSweep(0, true, 393));
  });
  it("increases desktop opening speed by 50 percent from the former six seconds", () => {
    expect(hintSweep(6 / 1.5, false).x).toBeGreaterThan(1);
    expect(hintSweep(4, false)).toEqual(hintSweep(100, false));
  });
  it("keeps a 375px mobile preview autonomous even when it reports a mouse", () => {
    expect(usesAutomaticHints(375, false)).toBe(true);
  });
  it("keeps touch devices autonomous at desktop widths", () => {
    expect(usesAutomaticHints(1024, true)).toBe(true);
    expect(usesAutomaticHints(1024, false)).toBe(false);
  });
});