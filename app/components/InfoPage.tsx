import type { ReactNode } from "react";

export default function InfoPage({ title, eyebrow, intro, children, current }: {
  title: string; eyebrow: string; intro: string; children: ReactNode;
  current: "support" | "privacy";
}) {
  return <div className="info-page">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="nav wrap info-nav">
      <a className="brand" href="/" aria-label="Buddies home"><img src="/pill-buddies-icon.svg" alt="" /><span className="brand-lockup"><strong>Buddies</strong><small>meds &amp; health routine tracker</small></span></a>
      <nav aria-label="Primary navigation"><a href="/support" aria-current={current === "support" ? "page" : undefined}>Support</a><a href="/privacy" aria-current={current === "privacy" ? "page" : undefined}>Privacy</a></nav>
    </header>
    <main id="main-content" className="info-main wrap">
      <div className="info-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="info-intro">{intro}</p></div>
      {children}
    </main>
    <footer className="footer wrap info-footer"><a className="brand" href="/"><img src="/pill-buddies-icon.svg" alt="" /><span className="brand-lockup"><strong>Buddies</strong><small>meds &amp; health routine tracker</small></span></a><p>by Soft Signals Lab Inc.<br /><span>Made with care in Vancouver ♥</span></p><div><a href="/support">Support</a><a href="/privacy">Privacy policy</a></div></footer>
  </div>;
}
