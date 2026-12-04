import { describe, expect, it } from "vitest";
import { COUNTRIES, earlyAccessSchema } from "./early-access";

const application = { name: "Alex", email: "alex@example.com", country: "GB" };
describe("Early access application requirements", () => {
  it("requires the retained name field", () => {
    expect(earlyAccessSchema.safeParse({ ...application, name: "" }).success).toBe(false);
  });
  it("requires a valid email address", () => {
    expect(earlyAccessSchema.safeParse({ ...application, email: "invalid" }).success).toBe(false);
  });
  it("requires country or region", () => {
    expect(earlyAccessSchema.safeParse({ ...application, country: "" }).success).toBe(false);
  });
  it("keeps interests optional", () => {
    expect(earlyAccessSchema.safeParse(application).success).toBe(true);
  });
  it("does not opt applicants into product emails by default", () => {
    expect(earlyAccessSchema.parse(application).updates).toBe(false);
  });
  it("offers all 249 country and region options including the PDF example", () => {
    expect(COUNTRIES).toHaveLength(249);
    expect(COUNTRIES.find(country => country.code === "GB")?.name).toBe("United Kingdom");
  });
});