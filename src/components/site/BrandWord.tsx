import type { ReactNode } from "react";

/** Wraps every "Phinlo" inside body copy in the brand gradient. */
export function brandWord(text: string): ReactNode {
  const parts = text.split(/(Phinlo)/g);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (part === "Phinlo" ? <span key={i} className="brand-word">Phinlo</span> : part));
}
