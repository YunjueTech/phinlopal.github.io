/** Ignore tiny scroll reversals so the width does not flutter on a trackpad. */
export function navScrollState(y: number, anchor: number, compact: boolean) {
  const position = Math.max(0, y);
  if (position <= 40) return { anchor: position, compact: false };
  if (Math.abs(position - anchor) < 12) return { anchor, compact };
  return { anchor: position, compact: position > anchor };
}