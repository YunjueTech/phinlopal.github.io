import { expect, it } from "vitest";
import { navScrollState } from "./nav-scroll";

it("contracts while scrolling down", () => {
  expect(navScrollState(160, 100, false).compact).toBe(true);
});
it("expands while scrolling up", () => {
  expect(navScrollState(100, 160, true).compact).toBe(false);
});
it("holds its state through small trackpad reversals", () => {
  expect(navScrollState(155, 160, true)).toEqual({ anchor: 160, compact: true });
});
it("always expands at the page opening", () => {
  expect(navScrollState(0, 160, true).compact).toBe(false);
});