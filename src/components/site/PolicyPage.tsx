import { Link } from "@tanstack/react-router";
import { LEGAL } from "@/content/site";
import { EditorialText } from "./EditorialText";
import { privacyRequestUrl } from "@/lib/privacy";

export function PolicyPage({ kind }: { kind: "privacy" | "cookies" }) {
  const policy = LEGAL[kind];
  return <article className="policy-page">
    <header className="policy-heading">
      <p className="font-hand">{LEGAL.label}</p>
      <h1>{policy.title}</h1>
      <p className="policy-updated">{LEGAL.updatedLabel} <time dateTime={LEGAL.updated}>{LEGAL.updated}</time></p>
      <p className="policy-summary">{policy.summary}</p>
    </header>
    <div className="policy-layout">
      <nav className="policy-nav" aria-label="Policy navigation">
        <Link to="/privacy" activeProps={{ "aria-current": "page" }}>{LEGAL.privacy.title}</Link>
        <Link to="/cookies" activeProps={{ "aria-current": "page" }}>{LEGAL.cookies.title}</Link>
        <a href={privacyRequestUrl("access")}>{LEGAL.contactLabel} ↗</a>
      </nav>
      <div className="policy-body"><EditorialText>{policy.body}</EditorialText></div>
    </div>
  </article>;
}