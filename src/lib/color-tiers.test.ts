import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles.css", "utf8");
const painter = readFileSync("src/components/home/context-card.ts", "utf8");
const grow = readFileSync("src/components/home/Grow.tsx", "utf8");

/** Brand green is tiered: large surfaces use the lighter tint, small accents keep the strong value. */
describe("brand green tiers", () => {
  it("defines both brand greens", () => {
    expect(css).toMatch(/--lime:\s*#3df7aa/);
    expect(css).toMatch(/--lime-tint:\s*#7ff7b2/);
  });

  it("paints large surfaces with the lighter tint", () => {
    for (const rule of [
      /\.early-access-invitation \{[^}]*background-color: var\(--lime-tint\)/,
      /\.about-journey-page-2 \{[^}]*background: var\(--lime-tint\)/,
      /\.lab-button-primary \{[^}]*background: var\(--lime-tint\)/,
      /\.context-scroll-label \{[^}]*background: var\(--lime-tint\)/,
    ]) {
      expect(css).toMatch(rule);
    }
    expect(painter).toMatch(/coloredCard\("Next Step", "➡️", limeTint\)/);
    expect(grow).toMatch(/handoff-pill rounded-full border border-ink bg-lime-tint/);
  });

  it("keeps small accents on the strong brand green", () => {
    for (const rule of [
      /--thread-green-to: var\(--lime\)/,
      /\.experience-dot \{[^}]*background: var\(--lime\)/,
      /\.handoff-ball \{[^}]*background: var\(--lime\)/,
      /::selection \{ background: var\(--lime\)/,
      /blockquote \{[^}]*border-left: 3px solid var\(--lime\)/,
    ]) {
      expect(css).toMatch(rule);
    }
  });
});
