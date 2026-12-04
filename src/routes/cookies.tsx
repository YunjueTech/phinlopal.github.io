import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/PolicyPage";

export const Route = createFileRoute("/cookies")({
  head: () => ({ meta: [
    { title: "Cookies & Browser Storage — Phinlo" },
    { name: "description", content: "Phinlo's current cookie and browser-storage inventory, retention and choices. No app-configured analytics or advertising cookies." },
    { property: "og:title", content: "Cookies & Browser Storage — Phinlo" },
    { property: "og:description", content: "A transparent inventory of Phinlo's browser storage and cookie practices." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <PolicyPage kind="cookies" />,
});