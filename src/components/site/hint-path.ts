/** Narrow screens and touch devices animate autonomously, even with a pointer. */
export function usesAutomaticHints(width: number, touch: boolean) {
  return width < 768 || touch;
}

/** Normalized left-to-right sweep; desktop rests after one pass, mobile repeats. */
export function hintSweep(elapsed: number, loop: boolean, width = 1280) {
  const duration = loop ? 6 : 4;
  // Two seconds outside the frame lets the trail settle before the next entrance.
  const clock = loop ? Math.max(0, elapsed) % 8 : elapsed;
  const progress = Math.max(0, Math.min(1, clock / duration));
  const margin = Math.max(0.15, 220 / Math.max(1, width));
  return {
    x: -margin + (1 + margin * 2) * progress,
    y: 0.48 - 0.22 * Math.cos(progress * Math.PI * 2),
  };
}