import { describe, expect, it } from "vitest";
import { contextPhotoCrop } from "./context-image";

describe("context photo proportions", () => {
  it("preserves the photo ratio instead of squeezing a portrait into a landscape", () => {
    const crop = contextPhotoCrop(1536, 1024, 0, 480, 800);
    expect(crop.width / crop.height).toBeCloseTo(480 / 800);
    expect(crop.height).toBe(512);
    expect(crop.width).toBeCloseTo(307.2);
  });
  it("keeps each crop inside its own contact-sheet tile", () => {
    for (let tile = 0; tile < 8; tile++) {
      const crop = contextPhotoCrop(1536, 1024, tile, 480, 800);
      expect(crop.x).toBeGreaterThanOrEqual(tile % 4 * 384);
      expect(crop.x + crop.width).toBeLessThanOrEqual((tile % 4 + 1) * 384);
      expect(crop.y).toBe(Math.floor(tile / 4) * 512);
      expect(crop.y + crop.height).toBe((Math.floor(tile / 4) + 1) * 512);
    }
  });
});