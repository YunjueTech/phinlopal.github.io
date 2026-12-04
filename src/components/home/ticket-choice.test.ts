import { describe, expect, it } from "vitest";
import { ticketChoice, ticketHandoffDestination } from "./ticket-choice";

describe("experience ticket choices", () => {
  it("Try it advances the tear-and-ball scroll timeline", () => {
    expect(ticketChoice("try").advance).toBe(true);
    expect(ticketHandoffDestination(2000, 5600, 1000, 1000)).toBe(6950);
  });
  it("Not now hides the buttons and shows the decision without advancing", () => {
    expect(ticketChoice("later")).toEqual({ advance: false, showButtons: false, showDecision: true });
  });
  it("initially keeps both choices available", () => {
    expect(ticketChoice(null)).toEqual({ advance: false, showButtons: true, showDecision: false });
  });
});