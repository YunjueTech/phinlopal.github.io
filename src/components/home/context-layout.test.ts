import { describe, expect, it } from "vitest";
import { contextConfig, contextPose, contextScroll, makeContextLayout, contextSequence, contextContentOrder, contextFinalCards, contextCrestCards, contextTreatment } from "./context-layout";

describe("Orrin context gallery adaptation", () => {
  it("weights the cloud toward the main blue and green, keeping coral a minority accent", () => {
    const tally = (slots: { moment: number }[]) => {
      const counts = [0, 0, 0, 0];
      for (const slot of slots) counts[contextTreatment(slot.moment)] = (counts[contextTreatment(slot.moment)] ?? 0) + 1;
      return counts;
    };
    // treatments: 0 light-blue text plate, 1 photo, 2 coral insight, 3 green step
    expect(tally(makeContextLayout(false))).toEqual([60, 30, 15, 45]);
    expect(tally(makeContextLayout(true))).toEqual([72, 36, 18, 54]);
    const counts = tally(makeContextLayout(false));
    expect((counts[0] ?? 0) + (counts[3] ?? 0)).toBeGreaterThan((counts[2] ?? 0) * 4);
    expect(makeContextLayout(false).every((slot) => contextTreatment(slot.moment) >= 0 && contextTreatment(slot.moment) < 4)).toBe(true);
  });
  it.each([[1280, 900], [529, 695], [393, 852]])("settles into two portraits, two blue/colored pairs and five faint cards at %sx%s", (width, height) => {
    const cards = contextFinalCards(makeContextLayout(width < 900), width, height);
    expect(cards.filter((card) => card.opacity === .1)).toHaveLength(5);
    const foreground = cards.filter((card) => card.opacity === 1);
    expect(foreground.filter((card) => card.treatment === 1)).toHaveLength(2);
    expect(new Set(foreground.filter((card) => card.treatment === 1).map((card) => card.story)).size).toBe(2);
    expect(foreground.filter((card) => card.treatment === 1).map((card) => card.story)).toEqual([0, 6]);
    expect(foreground.map((card) => card.treatment).sort()).toEqual([0, 0, 1, 1, 2, 3]);
    expect(new Set(cards.map((card) => card.index)).size).toBe(11);
    expect(cards.every((card) => card.index >= 0)).toBe(true);
  });
  it.each([false, true])("separates repeated stories in nearby settled cards (mobile=%s)", (mobile) => {
    const layout = makeContextLayout(mobile);
    const order = contextContentOrder(layout, mobile, 9);
    const points = layout.map((slot) => {
      const pose = contextPose(slot, mobile, 5.1, 0);
      return { x: pose.x * 5 / (5 - pose.z), y: pose.y * 5 / (5 - pose.z) };
    });
    expect(new Set(order).size).toBe(9);
    points.forEach((point, i) => points.slice(i + 1).forEach((other, offset) => {
      if (Math.hypot(point.x - other.x, point.y - other.y) < (mobile ? 1.7 : 2.2)) {
        expect(order[i]).not.toBe(order[i + offset + 1]);
      }
    }));
    expect(order).toEqual(contextContentOrder(layout, mobile, 9));
  });
  it.each([false, true])("anchors the two highest ribbon cards on portraits (mobile=%s)", (mobile) => {
    const layout = makeContextLayout(mobile), ribbonTime = contextSequence(0).time;
    const topEdge = (index: number) => {
      const slot = layout[index];
      if (!slot) throw new Error("missing card");
      const pose = contextPose(slot, mobile, ribbonTime, 0);
      return (pose.y + pose.scale / 2) * 5 / (5 - pose.z);
    };
    const crest = contextCrestCards(layout, mobile, 2);
    const [first] = crest;
    if (first === undefined) throw new Error("expected a crest card");
    expect(crest).toHaveLength(2);
    expect(new Set(crest).size).toBe(2);
    expect(crest).toEqual(layout.map((_, index) => index).sort((a, b) => topEdge(b) - topEdge(a)).slice(0, 2));
    const next = contextCrestCards(layout, mobile, 2, new Set(crest));
    expect(next).toHaveLength(2);
    expect(next.some((index) => crest.includes(index))).toBe(false);
    expect(contextCrestCards(layout, mobile, 2, new Set([first]))).not.toContain(first);
    expect(contextCrestCards(layout, mobile, 0)).toEqual([]);
  });
  it("keeps the entry aggregated until further scrolling, without a timed scatter", () => {
    expect(contextSequence(0)).toMatchObject({ scatter: 0, heading: 0, intro: 1 });
    expect(contextSequence(0).time).toBe(2.1);
    expect(contextSequence(0.08).time).toBe(2.1);
  });
  it("shows main copy only after scatter starts and settles before releasing the scene", () => {
    expect(contextSequence(0.5).scatter).toBeGreaterThan(0);
    expect(contextSequence(0.5).heading).toBe(0);
    expect(contextSequence(0.9)).toMatchObject({ heading: 1, settled: true });
    expect(contextSequence(1).intro).toBe(0);
  });
  it("preserves the original pose equations through the scroll-driven scatter", () => {
    const slot = makeContextLayout(false)[10];
    if (!slot) throw new Error("missing card");
    const end = contextPose(slot, false, contextSequence(1).time, 0);
    expect(contextSequence(1).time).toBe(5.1);
    expect(end).toEqual(contextPose(slot, false, 5.1, 0));
    expect(end.scale).toBe(slot.size);
  });
  it("uses 150 desktop cards in the original staggered 3-column two-layer grid", () => {
    const layout = makeContextLayout(false);
    expect(layout).toHaveLength(150);
    expect(layout[0]).toMatchObject({ x: -4.199999999999999, y: 0, z: 0 });
    expect(layout[3]?.x).toBeCloseTo(-2.8);
    expect(layout[75]?.z).toBe(-1);
    expect(layout.every((s) => s.size >= 0.7 && s.size <= 1)).toBe(true);
  });
  it("uses 180 mobile cards with the original size and spacing", () => {
    const layout = makeContextLayout(true);
    expect(layout).toHaveLength(180);
    expect(contextConfig(true)).toMatchObject({ spacingX: 1.7, spacingY: 1.5, repel: 0.46, ribbonScale: 0.4 });
    expect(layout[0]?.y).toBe(0.7);
    expect(layout.every((s) => s.size >= 0.5 && s.size <= 0.8)).toBe(true);
  });
  it("starts at one point then settles at seeded original scales without enlargement", () => {
    const layout = makeContextLayout(false), slot = layout[10];
    if (!slot) throw new Error("missing card");
    expect(contextPose(slot, false, 0, 0)).toEqual({ x: 0.5, y: 0, z: 0, scale: 0 });
    expect(contextPose(slot, false, 8, 0).scale).toBe(slot.size);
    expect(layout).toEqual(makeContextLayout(false));
  });
  it("spreads burst delays by 0.003 seconds from 2.1 seconds", () => {
    const times = makeContextLayout(false).map((s) => s.d2).sort((a, b) => a - b);
    expect(times[0]).toBe(2.1);
    expect(times[149]).toBeCloseTo(2.547);
  });
  it("zooms 5 to 4 and scrolls the original timeline", () => {
    expect(contextScroll(0, false)).toMatchObject({ cameraZ: 5, headingOpacity: 1, galleryY: 0, dim: 0 });
    expect(contextScroll(1, false).cameraZ).toBe(4);
    expect(contextScroll(1, false).galleryY).toBeCloseTo(4.5 / 18.8 / 0.7 * 31.2);
    expect(contextScroll(1, false).headingY).toBe(-75);
  });
});