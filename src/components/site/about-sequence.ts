const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };

export function aboutSequence(progress: number) {
  const second = smooth((progress - 0.2) / 0.23);
  const third = smooth((progress - 0.62) / 0.23);
  return { second, third, active: third >= 0.5 ? 2 : second >= 0.5 ? 1 : 0 };
}

export function aboutOpeningReveal(progress: number) {
  return smooth((progress - 0.18) / 0.2);
}

/** Separate reading scenes enter vertically before the unchanged circle-page sequence. */
export function aboutPresentation(progress: number) {
  return {
    reveal: aboutOpeningReveal(progress),
    openingBlur: smooth((progress - 0.08) / 0.18),
    handoff: smooth((progress - 0.46) / 0.12),
    journey: clamp((progress - 0.58) / 0.42),
  };
}