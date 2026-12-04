import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { Experience } from "@/components/home/Experience";
import { Grow } from "@/components/home/Grow";
import { Research } from "@/components/home/Research";
import { Voices, Faq, JoinCta } from "@/components/home/Voices";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Phinlo — Your life has been dropping hints" },
      { name: "description", content: "Meet Phinlo. A personal AI that helps you notice what matters in everyday life — and find a way forward." },
      { property: "og:title", content: "Phinlo — Your life has been dropping hints" },
      { property: "og:description", content: "A personal AI that connects the dots across work, family and everything in between." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Experience />
      <Grow />
      <Research />
      <Voices />
      <Faq />
      <JoinCta />
    </>
  );
}
