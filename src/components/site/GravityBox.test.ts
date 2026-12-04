import { describe, expect, it } from "vitest";
import { GRAVITY_SHAPES } from "./GravityBox";

describe("About opening shape colors", () => {
  it("makes blue/green (lime, sky, aqua) the majority of the 15 shapes", () => {
    expect(GRAVITY_SHAPES).toHaveLength(15);
    const blueGreen = GRAVITY_SHAPES.filter((s) => [0, 1, 5].includes(s.color));
    expect(blueGreen.length).toBeGreaterThanOrEqual(10);
  });
});
