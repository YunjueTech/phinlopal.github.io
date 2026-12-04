import { describe, expect, it } from "vitest";
import { experienceNodePose, experienceSequence, experienceThreads } from "./experience-sequence";

// Story beats run on the first 1/1.2 of scroll; the rest is a reading pause and tear.
const story = (p: number) => experienceSequence(p / 1.2);

describe("horizontal experience story", () => {
  it("settles clue artwork on the existing reveal clock with reversible overshoot", () => {
    expect(experienceNodePose(0)).toEqual({ scale: 0.35, rotation: 0, lift: -0 });
    expect(experienceNodePose(0.7).scale).toBeGreaterThan(1);
    expect(experienceNodePose(1).scale).toBeCloseTo(1);
    expect(experienceNodePose(1).rotation).toBeCloseTo(0);
    expect(experienceNodePose(1).lift).toBeCloseTo(0);
    expect(experienceNodePose(0.4)).toEqual(experienceNodePose(0.4));
  });
  it("grows the first thread before revealing its event", () => {
    expect(story(0).heads[0]).toBe(0);
    expect(story(0.10).heads[0]).toBe(0.5);
    expect(story(0.10).reveals).toEqual([0, 0, 0]);
    expect(story(0.16).reveals).toEqual([1, 0, 0]);
  });
  it("reveals Monday, Wednesday and Friday sequentially with reading pauses", () => {
    expect(story(0.19).travel).toBe(0);
    expect(story(0.40).reveals).toEqual([1, 1, 0]);
    expect(story(0.40).travel).toBe(1);
    expect(story(0.65).reveals).toEqual([1, 1, 1]);
    expect(story(0.65).travel).toBe(2);
  });
  it("converges all three threads before Insight and then action appear", () => {
    expect(story(0.82).heads).toEqual([3.5, 3.5, 3.5]);
    expect(story(0.82).insight).toBe(0);
    expect(story(0.88).insight).toBe(1);
    expect(experienceSequence(0.86).tear).toBe(0);
    expect(experienceSequence(0.97).tear).toBe(1);
  });
  it("is monotonic and reverses exactly from scroll position, without timer state", () => {
    const states = Array.from({ length: 101 }, (_, i) => experienceSequence(i / 100));
    states.forEach((state, i) => {
      const prior = states[i - 1];
      if (prior) expect(state.travel).toBeGreaterThanOrEqual(prior.travel);
      expect(experienceSequence(i / 100)).toEqual(state);
    });
  });
  it("ends every thread at the same point at desktop and mobile widths", () => {
    for (const width of [390, 870, 1280]) {
      const paths = experienceThreads(width, 600);
      expect(paths.every((thread) => thread.end === width * 3.5)).toBe(true);
      expect(paths.every((thread) => thread.path.endsWith(`${width * 3.5} 306`))).toBe(true);
    }
  });
  it("grows the second and third lines independently from the visible left edge", () => {
    for (const width of [390, 724, 1280]) {
      const entrances: Array<[number, number]> = [[1, 0.24], [1, 0.30], [2, 0.48], [2, 0.54]];
      for (const [index, progress] of entrances) {
        const state = experienceSequence(progress);
        const threads = experienceThreads(width, 690, state.travel);
        const thread = threads[index];
        const previous = threads[index - 1];
        expect(thread?.start).toBeCloseTo((state.travel - 0.04) * width);
        expect(thread?.fromY).not.toBe(previous?.y);
        expect((state.heads[index] ?? 0) * width).toBeGreaterThanOrEqual(thread?.start ?? 0);
      }
    }
  });
  it("grows later threads from offscreen before their unchanged clue arrival times", () => {
    for (const [index, start, arrival] of [[1, 0.24, 0.34], [2, 0.48, 0.58]]) {
      if (index === undefined || start === undefined || arrival === undefined) throw new Error("Entrance required");
      const initial = story(start);
      expect((initial.heads[index] ?? 0) - initial.travel).toBeCloseTo(-0.04);
      const tips = [0, 0.02, 0.05, 0.08, 0.10].map(offset => {
        const state = story(start + offset);
        return (state.heads[index] ?? 0) - state.travel;
      });
      expect(tips[1]).toBeGreaterThan(0);
      tips.slice(1).forEach((tip, i) => expect(tip).toBeGreaterThan(tips[i] ?? 0));
      expect(story(arrival).heads.slice(0, index + 1)).toEqual(Array(index + 1).fill(index + 0.5));
      expect(story(arrival).reveals[index]).toBeCloseTo(0);
    }
  });
  it("joins every earlier line at each new clue, then all advance together", () => {
    for (const width of [390, 724, 1280]) {
      const middle = 690 * 0.51;
      const threads = experienceThreads(width, 690, 2);
      threads.forEach((thread, i) => {
        // Line i passes through its own clue node and every later node.
        for (let k = i; k < 3; k += 1) expect(thread.path).toContain(`${width * (k + 0.5)} ${middle}`);
        expect(thread.path.endsWith(`${width * 3.5} ${middle}`)).toBe(true);
        expect(thread.path.split(" C ")).toHaveLength(2 + 2 * (3 - i));
      });
      // At clue 2 lines 1+2 meet; at clue 3 all three meet, timed with the heads.
      expect(story(0.34).heads.slice(0, 2)).toEqual([1.5, 1.5]);
      expect(story(0.58).heads).toEqual([2.5, 2.5, 2.5]);
    }
  });
  it("enters the second line from above and the third from below the first", () => {
    for (const height of [600, 690, 844]) {
      const [first, second, third] = experienceThreads(724, height, 2);
      if (!first || !second || !third) throw new Error("Three threads required");
      expect(second.fromY).toBeLessThan(first.fromY);
      expect(third.fromY).toBeGreaterThan(first.fromY);
      expect(second.laneMax).toBeLessThanOrEqual(height * 0.51);
      expect(third.laneMin).toBeGreaterThanOrEqual(height * 0.51);
    }
  });
});
