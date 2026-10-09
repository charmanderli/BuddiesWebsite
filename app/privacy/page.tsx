import type { Metadata } from "next";
import InfoPage from "../components/InfoPage";
import policy from "./policy.json";

export const metadata: Metadata = {
  title: "Privacy Policy — Buddies",
  description: "How Buddies handles locally stored routines and dose history, support messages, notifications, and privacy requests.",
};

// Based on the app policy, with owner-requested website edits dated October 9, 2026.
function PolicyText({ text }: { text: string }) {
  return <>{text.split(/(\*\*.*?\*\*|support@mybuddiesapp\.com|mybuddiesapp\.com)/g).map((part, i) => {
    if (part === "support@mybuddiesapp.com") return <a key={i} href="mailto:support@mybuddiesapp.com">{part}</a>;
    if (part === "mybuddiesapp.com") return <a key={i} href="https://mybuddiesapp.com">{part}</a>;
    if (part.startsWith("**")) {
      const value = part.slice(2, -2);
      return value.startsWith("https://") ? <a key={i} href={value}>{value}</a> : <strong key={i}>{value}</strong>;
    }
    return part;
  })}</>;
}

export default function Privacy() {
  return <InfoPage current="privacy" eyebrow="YOUR ROUTINE. YOUR INFORMATION." title="Privacy policy" intro={policy.intro}>
    <div className="policy-dates"><span>Effective September 29, 2026</span><span>Last updated October 9, 2026</span></div>
    <p className="policy-provider">Buddies: Meds &amp; Health Routine Tracker is provided by Soft Signals Lab Inc., based in British Columbia, Canada.</p>
    <div className="policy-layout">
      <nav className="policy-contents" aria-label="Privacy policy sections"><h2>On this page</h2><ol>{policy.sections.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.title.replace(/^\d+\. /, "")}</a></li>)}</ol></nav>
      <article className="policy-body" aria-label="Privacy policy">{policy.sections.map(s => <section id={s.id} key={s.id}><h2>{s.title}</h2>{s.blocks.map((b, i) => b.kind === "list" ? <ul key={i}>{b.items?.map(item => <li key={item}><PolicyText text={item} /></li>)}</ul> : <p key={i}><PolicyText text={b.text ?? ""} /></p>)}</section>)}</article>
    </div>
  </InfoPage>;
}
