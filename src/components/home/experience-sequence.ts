const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
const phase = (p: number, start: number, end: number) => smooth((p - start) / (end - start));

/** A small scroll-scrubbed overshoot settles on the existing clue arrival clock. */
export function experienceNodePose(reveal: number) {
  const p = clamp(reveal);
  return {
    scale: 0.35 + 0.65 * p + Math.sin(Math.PI * p) * 0.38,
    rotation: Math.sin(Math.PI * 2 * p) * 12,
    lift: -Math.sin(Math.PI * p) * 10,
  };
}

/** Scroll is the only clock: three reading pauses, then one shared destination. */
export function experienceSequence(progress: number) {
  const raw = clamp(progress);
  // The story runs on the first ~73% of scroll; the complete ticket then holds still to be read.
  const p = clamp(raw * 1.2);
  const travel = phase(p, 0.20, 0.34) + phase(p, 0.44, 0.58) + phase(p, 0.68, 0.82);
  const starts = [0, 0.24, 0.48];
  const reveals = starts.map((start) => phase(p, start + 0.10, start + 0.15));
  const heads = starts.map((start, i) => {
    const entry = phase(p, start, start + 0.10);
    // Later threads begin just outside the viewport; the original arrival clock stays unchanged.
    const origin = Math.min(travel, i) - (i > 0 ? 0.04 : 0);
    const clue = i + 0.5;
    return origin + (clue - origin) * entry + Math.max(0, travel - i);
  });
  return {
    travel,
    reveals,
    heads: heads.map((head) => Math.min(3.5, head)),
    theme: phase(p, 0.74, 0.82),
    insight: phase(p, 0.82, 0.88),
    // The ticket hangs for a beat, then the step stub tears off.
    tear: phase(raw, 0.86, 0.97),
    active: p < 0.24 ? 0 : p < 0.48 ? 1 : p < 0.74 ? 2 : p < 0.90 ? 3 : 4,
  };
}

export function experienceThreads(width: number, height: number, travel = 0) {
  const middle = height * 0.51;
  const end = width * 3.5;
  // Every clue is a shared node: each new line meets all earlier lines there,
  // then the bundle travels on together to the next clue and the final Insight.
  const nodes = [0.5, 1.5, 2.5, 3.5].map((n) => width * n);
  const entry = [height * 0.06, -height * 0.15, height * 0.15];
  const spread = Math.max(8, Math.min(14, height * 0.018));
  // Bundle offsets between node k and k+1 (above: negative). Lines never swap sides.
  const offsets = [
    [spread * 0.8, 0, 0],
    [spread * 0.6, -spread * 0.6, 0],
    [0, -spread, spread],
    [0, -spread, spread],
  ];
  const curve = (x0: number, y0: number, x1: number, y1: number) => {
    const dx = (x1 - x0) * 0.45;
    return ` C ${x0 + dx} ${y0}, ${x1 - dx} ${y1}, ${x1} ${y1}`;
  };
  return [0, 1, 2].map((i) => {
    const start = width * (Math.min(travel, i) - (i > 0 ? 0.04 : 0));
    const node = nodes[i] ?? 0;
    const fromY = middle + (entry[i] ?? 0);
    // Horizontal tangents at every point keep the arcs continuous, without kinks.
    let path = `M ${start} ${fromY}` + curve(start, fromY, node, middle);
    const ys = [fromY, middle];
    for (let k = i; k < 3; k += 1) {
      const a = nodes[k] ?? 0;
      const b = nodes[k + 1] ?? end;
      const y = middle + (offsets[k]?.[i] ?? 0);
      const mid = (a + b) / 2;
      path += curve(a, middle, mid, y) + curve(mid, y, b, middle);
      ys.push(y);
    }
    return { start, end, y: middle, fromY, node, laneMin: Math.min(...ys), laneMax: Math.max(...ys), path };
  });
}
