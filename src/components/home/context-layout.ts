export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const ease = (n: number) => { const x = clamp(n); return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; };
export function seededRandom(seed = 20261108) {
  return () => { seed |= 0; seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export const powerOut = (n: number) => 1 - (1 - clamp(n)) ** 3;
export const sine = (n: number) => (1 - Math.cos(Math.PI * clamp(n))) / 2;
export function contextConfig(mobile: boolean) {
  return { rows: mobile ? 30 : 25, spacingX: mobile ? 1.7 : 2.8, spacingY: mobile ? 1.5 : 1.3, minSize: mobile ? 0.5 : 0.7, repel: mobile ? 0.46 : 1, ribbonScale: mobile ? 0.4 : 0.5, dimThreshold: mobile ? 0.5 : 1 };
}
function shuffle<T>(items: T[], random: () => number) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1)), a = items[i], b = items[j];
    if (a !== undefined && b !== undefined) { items[i] = b; items[j] = a; }
  }
  return items;
}
export function makeContextLayout(mobile: boolean) {
  const random = seededRandom(), cfg = contextConfig(mobile), count = 3 * cfg.rows * 2;
  const order = shuffle(Array.from({ length: 10 }, (_, i) => i), random);
  const slots = Array.from({ length: count }, (_, j) => {
    const col = j % 3, row = Math.floor(j % (3 * cfg.rows) / 3), layer = Math.floor(j / (3 * cfg.rows));
    const at = Math.floor(count / 2) - Math.abs(j - Math.floor(count / 2)), u = j / count;
    return {
      x: col * cfg.spacingX + (row % 2 ? cfg.spacingX / 2 : 0) + (layer % 2 ? cfg.spacingX / 2 : 0) - 1.5 * cfg.spacingX,
      y: -row * cfg.spacingY + (col % 2 ? cfg.spacingY * 0.3 : 0) + (layer % 2 ? cfg.spacingY / 2 : 0) + (mobile ? 0.7 : 0),
      z: layer === 0 ? 0 : -1, size: cfg.minSize + random() * 0.3, moment: order[j % 10] ?? 0,
      rx: mobile ? Math.sin(2 * Math.PI * u) * 0.35 : -1.5 + 3 * u + 0.5,
      ry: mobile ? -1 + 2 * u + 0.05 : Math.sin(2 * Math.PI * u) * 0.7,
      rz: -layer * 0.01 - at * 0.005, d1: 0.1 + at * 0.008, d2: 0,
    };
  });
  shuffle(Array.from({ length: count }, (_, i) => i), random).forEach((index, k) => { const slot = slots[index]; if (slot) slot.d2 = 2.1 + k * 0.003; });
  return slots;
}
export function contextPose(slot: ReturnType<typeof makeContextLayout>[number], mobile: boolean, t: number, scroll: number) {
  const cfg = contextConfig(mobile), k1 = ease((t - slot.d1) / 1.5), k2 = ease((t - slot.d2) / 2);
  let fx = slot.x, fy = slot.y - 0.93;
  if (Math.abs(fx) < 0.1) fx = 0.1;
  const length = Math.hypot(fx, fy);
  const gx = slot.x + fx / length * cfg.repel, gy = slot.y + scroll + fy / length * cfg.repel;
  const mix = (a: number, b: number, k: number) => a + (b - a) * k;
  return { x: mix(mix(mobile ? 0 : 0.5, slot.rx, k1), gx, k2), y: mix(slot.ry * k1, gy, k2), z: mix(slot.rz * k1, slot.z, k2), scale: mix(cfg.ribbonScale * k1, 1, k2) * slot.size };
}
/** Cloud treatments, weighted so the main blue and green dominate:
 *  4 light-blue text plates, 3 green step cards, 2 photos, 1 coral insight card.
 *  The index is the slot's seeded moment (0-9), which repeats evenly across the grid. */
export const CONTEXT_TREATMENT_WEIGHTS = [0, 3, 1, 0, 3, 2, 0, 1, 3, 0] as const;
export function contextTreatment(moment: number, treatmentCount = CONTEXT_TREATMENT_WEIGHTS.length) {
  const index = Math.abs(Math.trunc(moment)) % CONTEXT_TREATMENT_WEIGHTS.length;
  return Math.min(treatmentCount - 1, CONTEXT_TREATMENT_WEIGHTS[index] ?? 0);
}
/** Assign stories by settled screen proximity, independently of seeded treatments. */
export function contextContentOrder(layout: ReturnType<typeof makeContextLayout>, mobile: boolean, storyCount: number) {
  if (storyCount < 1) return [];
  const points = layout.map((slot, index) => {
    const pose = contextPose(slot, mobile, contextSequence(1).time, 0);
    const perspective = 5 / (5 - pose.z);
    return { index, x: pose.x * perspective, y: pose.y * perspective };
  }).sort((a, b) => b.y - a.y || a.x - b.x);
  const assigned: typeof points[] = Array.from({ length: storyCount }, () => []);
  const result = Array<number>(layout.length);
  for (const point of points) {
    let best = 0, clearance = -1;
    assigned.forEach((previous, story) => {
      const nearest = previous.reduce((distance, other) => Math.min(distance, Math.hypot(point.x - other.x, point.y - other.y)), Infinity);
      if (nearest > clearance) { best = story; clearance = nearest; }
    });
    assigned[best]?.push(point);
    result[point.index] = best;
  }
  return result;
}
/** Slots whose top edge sits highest while the cards are still one aggregated ribbon. */
export function contextCrestCards(
  layout: ReturnType<typeof makeContextLayout>,
  mobile: boolean,
  count = 2,
  exclude: ReadonlySet<number> = new Set(),
) {
  const ribbonTime = contextSequence(0).time;
  return layout
    .map((slot, index) => {
      const pose = contextPose(slot, mobile, ribbonTime, 0);
      const perspective = 5 / (5 - pose.z);
      return { index, top: (pose.y + pose.scale / 2) * perspective };
    })
    .filter((entry) => !exclude.has(entry.index))
    .sort((a, b) => b.top - a.top || a.index - b.index)
    .slice(0, Math.max(0, count))
    .map((entry) => entry.index);
}

export function contextScroll(progress: number, mobile: boolean) {
  const time = clamp(progress) * 4.5, cfg = contextConfig(mobile);
  return { time, cameraZ: 5 - powerOut(time / 1.5), headingOpacity: 1 - clamp(time), headingY: -75 * clamp(time), dim: sine(time - 1), galleryY: clamp(time / 18.8 / 0.7) * (cfg.rows - 1) * cfg.spacingY };
}

/** Final framing reuses existing meshes on the same reversible scroll clock. */
export function contextFinalCards(layout: ReturnType<typeof makeContextLayout>, width: number, height: number) {
  const mobile = width < 900;
  const size = Math.min(width * (mobile ? .18 : .09), height * .16);
  const frameHeight = 10 * Math.tan(Math.PI / 8), frameWidth = frameHeight * width / height;
  const specs = [
    { x: .198, y: mobile ? .19 : .18, treatment: 1, story: 0, opacity: 1 },
    { x: .768, y: .802, treatment: 1, story: 6, opacity: 1 },
    { x: .812, y: mobile ? .20 : .264, treatment: 0, story: 0, opacity: 1 },
    { x: .843, y: mobile ? .26 : .325, treatment: 2, story: 0, opacity: 1 },
    { x: .123, y: .783, treatment: 0, story: 6, opacity: 1 },
    { x: .153, y: .73, treatment: 3, story: 6, opacity: 1 },
    { x: .59, y: .025, treatment: 1, story: 1, opacity: .1 },
    { x: .31, y: .405, treatment: 2, story: 3, opacity: .1 },
    { x: .01, y: .49, treatment: 3, story: 4, opacity: .1 },
    { x: .99, y: .607, treatment: 2, story: 5, opacity: .1 },
    { x: .431, y: .98, treatment: 3, story: 8, opacity: .1 },
  ];
  const available = new Set(layout.map((_, i) => i));
  return specs.map((spec) => {
    const x = (spec.x - .5) * frameWidth, y = (.5 - spec.y) * frameHeight;
    let index = -1, distance = Infinity;
    for (const candidate of available) {
      const slot = layout[candidate];
      if (!slot) continue;
      const pose = contextPose(slot, mobile, 5.1, 0);
      const next = Math.hypot(pose.x * 5 / (5 - pose.z) - x, pose.y * 5 / (5 - pose.z) - y);
      if (next < distance) { index = candidate; distance = next; }
    }
    available.delete(index);
    return { ...spec, index, x, y, z: spec.treatment === 0 ? -.02 : 0, scale: size / height * frameHeight };
  });
}

// The short pinned scene has a reversible, scroll-only aggregate → scatter timeline.
export function contextSequence(progress: number) {
  return { time: 2.1 + 3 * clamp((progress - 0.08) / 0.82), scatter: ease((progress - 0.08) / 0.7), heading: powerOut((progress - 0.64) / 0.26), intro: 1 - ease((progress - 0.12) / 0.3), settled: progress >= 0.9 };
}