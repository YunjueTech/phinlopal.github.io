import { describe, expect, it } from "vitest";
import { showBackToTop } from "./back-to-top";

describe("back-to-top visibility", () => {
  it("appears after the first viewport on Home, Journal and About", () => {
    for (const path of ["/", "/journal", "/about"]) {
      expect(showBackToTop(path, 699, 700)).toBe(false);
      expect(showBackToTop(path, 700, 700)).toBe(true);
    }
  });
  it("does not appear on unrelated pages", () => {
    expect(showBackToTop("/privacy", 1000, 700)).toBe(false);
    expect(showBackToTop("/cookies", 1000, 700)).toBe(false);
  });
});