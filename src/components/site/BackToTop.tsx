import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { showBackToTop } from "./back-to-top";

export function BackToTop() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(showBackToTop(path, window.scrollY, window.innerHeight));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  const goToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, options: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.2, immediate: reduced });
    else window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  };

  if (!visible) return null;
  return <Button type="button" variant="ghost" size="icon" className="back-to-top site-nav-glass" aria-label="Back to top" title="Back to top" onClick={goToTop}><ArrowUp aria-hidden="true" /></Button>;
}