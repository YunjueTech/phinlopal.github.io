import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/site/PolicyPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy — Phinlo · Yunjue Technology" },
    { name: "description", content: "How Phinlo handles early-access information, your privacy rights and email requests to pause, export or delete data." },
    { property: "og:title", content: "Privacy Policy — Phinlo" },
    { property: "og:description", content: "Early-access data practices and your choices, from Yunjue Technology." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <PolicyPage kind="privacy" />,
});