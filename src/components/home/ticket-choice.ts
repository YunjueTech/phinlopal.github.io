export type TicketChoice = "try" | "later" | null;

/** Choosing an action advances the same scroll timeline; declining never advances it. */
export function ticketChoice(choice: TicketChoice) {
  return { advance: choice === "try", showButtons: choice !== "later", showDecision: choice === "later" };
}

export function ticketHandoffDestination(trackTop: number, trackHeight: number, stageHeight: number, viewportHeight: number) {
  return trackTop + Math.max(0, trackHeight - stageHeight) + viewportHeight * 0.35;
}