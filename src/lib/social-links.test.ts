import { expect, it } from "vitest";
import { SOCIALS } from "@/content/site";

it("links Reddit to the supplied Phinlo account", () => {
  expect(SOCIALS.find(s => s.label === "Reddit")?.href).toBe("https://www.reddit.com/u/Phinlo/s/2Vvt6NGtMJ");
});

it("links Facebook to the supplied profile", () => {
  expect(SOCIALS.find(s => s.label === "Facebook")?.href).toBe("https://www.facebook.com/profile.php?id=61596112177870");
});

it("links X to the supplied Phinlo Pal account", () => {
  expect(SOCIALS.find(s => s.label === "X")?.href).toBe("https://x.com/phinlopal?s=11");
});

it("links Instagram to the supplied phinlo_pal username", () => {
  expect(SOCIALS.find(s => s.label === "Instagram")?.href).toBe("https://www.instagram.com/phinlo_pal/");
});