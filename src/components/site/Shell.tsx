import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { useEffect, useState, type ReactNode } from "react";
import { FOOTER, LEGAL, NAV, SOCIALS } from "@/content/site";
import { Button } from "@/components/ui/button";
import { BackToTop } from "./BackToTop";
import { navScrollState } from "./nav-scroll";
import navLogoAsset from "@/assets/phinlo-logo-ink.webp.asset.json";
import openingMarkAsset from "@/assets/phinlo-mark-v2.webp.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center leading-none ${className}`}>
      <img src={navLogoAsset.url} alt="Phinlo" className="site-logo-img block" />
    </span>
  );
}

export function PillButton({
  to,
  children,
  variant = "ink",
  onClick,
  href,
  hash,
}: {
  to?: "/" | "/journal" | "/about" | "/privacy";
  hash?: string;
  href?: string;
  children: ReactNode;
  variant?: "ink" | "ghost" | "lime";
  onClick?: () => void;
}) {
  const base =
    "group inline-flex items-center gap-0 rounded-full text-[15px] font-medium transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] hover:scale-[1.03]";
  const pill =
    variant === "ink"
      ? "bg-ink text-primary-foreground"
      : variant === "lime"
        ? "bg-lime-tint text-ink"
        : "border border-ink/80 text-ink bg-transparent glass-hover";
  const inner = (
    <>
      {variant !== "ghost" && (
        <span className={`grid size-10 place-items-center rounded-full ${pill} -mr-1 transition-transform duration-500 group-hover:rotate-45`}>
          ↗
        </span>
      )}
      <span className={`rounded-full px-5 py-2.5 ${pill}`}>{children}</span>
    </>
  );
  if (to)
    return (
      <Link to={to} {...(hash ? { hash } : {})} className={base}>
        {inner}
      </Link>
    );
  return (
    <a href={href} onClick={onClick} className={`${base} cursor-pointer`}>
      {inner}
    </a>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let state = { anchor: window.scrollY, compact: false };
    const f = () => {
      state = navScrollState(window.scrollY, state.anchor, state.compact);
      setScrolled(window.scrollY > 40);
      setCompact(state.compact);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className="site-nav-host pointer-events-none fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        data-compact={compact && !open}
        className={`site-nav-frame pointer-events-auto rounded-full border border-ink/70 site-nav-glass ${
          scrolled ? "shadow-[var(--shadow-float)]" : ""
        }`}
      >
        <Link to="/" aria-label="Phinlo home" className="flex min-w-0 items-center">
          <Logo className="site-nav-logo" />
        </Link>
        <div className="site-nav-links hidden items-center text-base font-medium md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-ink after:transition-all hover:after:w-full" activeProps={{ className: "after:w-full" }}>
              {n.label}
            </Link>
          ))}
        </div>
        <div className="hidden shrink-0 md:block">
          <PillButton to="/" hash="early-access">Join the beta</PillButton>
        </div>
        <Button aria-expanded={open} className="shrink-0 rounded-full bg-ink px-4 py-2 text-sm text-primary-foreground md:hidden" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </Button>
      </nav>
      {open && (
        <div className="site-nav-menu pointer-events-auto absolute top-20 rounded-3xl border border-ink/70 bg-paper p-6 md:hidden">
          {[...NAV.map((n) => ({ ...n, hash: undefined as string | undefined })), { to: "/" as const, hash: "early-access", label: "Join the beta" }].map((n) => (
            <Link key={n.label} to={n.to} {...(n.hash ? { hash: n.hash } : {})} onClick={() => setOpen(false)} className="block border-b border-hairline py-3 font-title text-3xl">
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

function Loader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [pre, setPre] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("phinlo-loaded")) {
      setGone(true);
      return;
    }
    const root = document.documentElement;
    // The opening always reveals the top of the page, never a restored scroll spot.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const toTop = () => {
      const l = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
      l?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    };
    toTop();
    const topTimers = [0, 120, 400, 900].map((d) => window.setTimeout(toTop, d));
    root.dataset["opening"] = "blur";
    let v = 0;
    const id = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 14));
      setPct(v);
      if (v >= 100) {
        clearInterval(id);
        setTimeout(() => setPre(true), 250);
        setTimeout(() => { setDone(true); root.dataset["opening"] = "clear"; }, 650);
        setTimeout(() => { setGone(true); delete root.dataset["opening"]; }, 1950);
        sessionStorage.setItem("phinlo-loaded", "1");
      }
    }, 70);
    return () => { clearInterval(id); topTimers.forEach((t) => window.clearTimeout(t)); delete root.dataset["opening"]; };
  }, []);
  if (gone) return null;
  return (
    <div
      data-opening-loader="true"
      className={`fixed inset-0 z-[100] bg-lime opening-loader ${done ? "is-opening" : pre ? "is-pre" : ""}`}
    >
      <div className="opening-fade absolute inset-y-0 left-1/2 w-[220px] -translate-x-1/2 border-x border-ink/20" />
      <div className="opening-fade absolute inset-x-0 top-1/2 h-[220px] -translate-y-1/2 border-y border-ink/20" />
      <div className="opening-frame absolute left-1/2 top-1/2 grid h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 place-items-center border border-ink">
        {[["-left-1 -top-1"], ["-right-1 -top-1"], ["-left-1 -bottom-1"], ["-right-1 -bottom-1"]].map(([c]) => (
          <span key={c} className={`absolute size-[7px] bg-ink ${c}`} />
        ))}
        <img src={openingMarkAsset.url} alt="Phinlo" className="opening-fade opening-logo" style={{ animation: "pop-in .8s var(--ease-out-expo)" }} />
      </div>
      <span className="opening-fade absolute bottom-8 left-1/2 -translate-x-1/2 font-hand text-2xl font-bold">{pct} %</span>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div className="site-footer-intro">
            <Logo className="site-footer-logo" />
            <p>{FOOTER.description}</p>
            <p className="site-footer-note font-hand whitespace-nowrap">{FOOTER.note}</p>
          </div>
          <nav aria-label="Footer navigation" className="site-footer-column">
            <h2>{FOOTER.exploreLabel}</h2>
            {FOOTER.links.map((link) => <Link key={link.label} to={link.to} {...("hash" in link ? { hash: link.hash } : {})}>{link.label}</Link>)}
          </nav>
          <div className="site-footer-column">
            <h2>{FOOTER.connectLabel}</h2>
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <div className="site-footer-column">
            <h2>{FOOTER.legalLabel}</h2>
            {FOOTER.legal.map((link) => <Link key={link.label} to={link.to}>{link.label}</Link>)}
          </div>
        </div>
        <svg className="site-footer-wordmark" viewBox="0 0 1200 220" role="img" aria-label={FOOTER.wordmark}>
          <text x="0" y="190" textLength="1200" lengthAdjust="spacingAndGlyphs">{FOOTER.wordmark}</text>
        </svg>
        <div className="site-footer-bottom">
          <span>© {new Date().getFullYear()} {FOOTER.copyright}</span>
        </div>
      </div>
    </footer>
  );
}

function CookieBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => { try { if (!localStorage.getItem("phinlo-cookie")) setShow(true); } catch { setShow(true); } }, 2500);
    return () => window.clearTimeout(timer);
  }, []);
  if (!show) return null;
  return (
    <div className="storage-notice">
      <p>{LEGAL.cookieNotice} <Link to="/cookies">Cookies & storage</Link></p>
      <Button variant="outline" className="shrink-0 rounded-full" onClick={() => { try { localStorage.setItem("phinlo-cookie", "1"); } catch { /* Storage may be blocked. */ } setShow(false); }}>
        OK
      </Button>
    </div>
  );
}

export function SmoothScroll() {
  useEffect(() => {
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let raf = 0;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.09 });
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      (window as unknown as { __lenis: unknown }).__lenis = lenis;
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
  return null;
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <Nav />
      <main>{children}</main>
      <Footer />
      <div aria-hidden="true" className="scroll-glass-bottom" />
      <CookieBar />
      <BackToTop />
    </>
  );
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  const l = (window as unknown as { __lenis?: { scrollTo: (e: Element, o?: object) => void } }).__lenis;
  if (el && l) l.scrollTo(el, { offset: -20, duration: 1.4 });
  else el?.scrollIntoView({ behavior: "smooth" });
}

export function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="rounded-t-md bg-ink px-2 py-0.5 font-mono text-[11px] text-primary-foreground">{n}</span>
      <span className="font-hand text-[length:var(--type-28)] leading-none">{children}</span>
    </div>
  );
}

export const CONTACT_EMAIL = "contact@yunjuetech.com";

export function CopyEmailButton() {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      toast.success("Email copied", { description: CONTACT_EMAIL });
    } catch {
      toast.error("Couldn't copy — please copy it manually", { description: CONTACT_EMAIL });
    }
  };
  return (
    <Button variant="ghost" type="button" onClick={copy} aria-label={`Copy ${CONTACT_EMAIL}`} className="group inline-flex h-auto gap-0 rounded-full p-0 text-[15px] font-medium hover:bg-transparent transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] hover:scale-[1.03]">
      <span className="-mr-1 grid size-10 place-items-center rounded-full bg-ink text-primary-foreground">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" /></svg>
      </span>
      <span className="rounded-full bg-ink px-5 py-2.5 text-primary-foreground">{CONTACT_EMAIL}</span>
    </Button>
  );
}
