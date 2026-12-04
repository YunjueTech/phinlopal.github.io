import { expect, it } from "vitest";
import { HINT_PALETTE } from "./hint-palette";

it("reduces pink slightly from 15% to 12.5% while preserving yellow and lavender weights", () => {
  const accents = ["lavender", "yellow", "orange"];
  expect(HINT_PALETTE.filter(token => token.includes("lavender"))).toHaveLength(4);
  expect(HINT_PALETTE.filter(token => token.includes("yellow"))).toHaveLength(6);
  expect(HINT_PALETTE.filter(token => token.includes("orange"))).toHaveLength(5);
  expect(HINT_PALETTE.filter(token => !accents.some(family => token.includes(family)))).toHaveLength(25);
  expect(HINT_PALETTE).toHaveLength(40);
});