import { describe, expect, it } from "vitest";
import { privacyRequestUrl } from "./privacy";

describe("Beta privacy requests", () => {
  it("routes requests to the operator's supplied contact", () => {
    expect(privacyRequestUrl("access").split("?")[0]).toBe("mailto:contact@yunjuetech.com");
  });
  for (const request of ["pause", "export", "delete", "unsubscribe"] as const) {
    it(`provides an email request for ${request}`, () => {
      expect(new URL(privacyRequestUrl(request)).searchParams.get("subject")).toBe(`Phinlo privacy request: ${request}`);
    });
  }
});