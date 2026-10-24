import type { Metadata } from "next";
import InfoPage from "../components/InfoPage";

export const metadata: Metadata = {
  title: "Support — Buddies",
  description: "Get help with Buddies, daily routines, reminders, and your locally stored data. Contact Soft Signals Lab support.",
};

const questions = [
  { title: "How do I get started?", answer: "Add a daily routine, choose a buddy, and set your reminder times. When you take a dose or complete a routine, log it on Today. Calendar lets you look back at your recorded activity and peek at upcoming check-ins." },
  { title: "Why didn’t I receive a reminder?", answer: "Check that reminders are enabled in Buddies and that notifications are allowed for Buddies in your iPhone settings. Review your Focus and notification-delivery settings, then open Buddies again. Device settings and iOS can delay or suppress notifications; keep a separate reminder for medically important or time-sensitive doses." },
  { title: "What does ‘Not logged’ mean?", answer: "It means Buddies has no recorded check-in for that dose or routine. It does not mean you definitely missed it. Buddies records what you log; it cannot verify whether you completed a routine." },
  { title: "Do I need an account? Is my data synced?", answer: "No account is needed. Your routines and history are stored on your device, with no Buddies cloud sync. Device backups may include app data, depending on your settings. We cannot retrieve your locally stored records for you." },
  { title: "What happens when I remove a routine?", answer: "Removing a routine archives it so it no longer appears in your active routines. Its past history is preserved. Removing a routine is not the same as erasing all app data." },
  { title: "Can you advise me about my health routine or a missed dose?", answer: "Our support team can help with the app, but cannot provide medical or dosing advice. Contact your pharmacist or healthcare professional for questions about medicines in your routine and follow their instructions. Buddies is not an emergency service." },
];

export default function Support() {
  return <InfoPage current="support" eyebrow="A LITTLE HELP, WHEN YOU NEED IT" title="We’re here to help." intro="Have a question about Buddies or something not working as expected? Let’s take a look together.">
    <section className="contact-card" aria-labelledby="contact-title">
      <div><h2 id="contact-title">Say hello to support</h2><p>Email us about a problem, a question, or an idea for Buddies.</p><a className="contact-button" href="mailto:support@mybuddiesapp.com">support@mybuddiesapp.com <span aria-hidden="true">↗</span></a></div>
      <div className="support-details"><h3>Help us understand what happened</h3><ul><li>Your iPhone model, iOS version, and Buddies version.</li><li>What you were doing and what you expected to happen.</li><li>A screenshot, if useful—with personal details covered.</li></ul><p>Please avoid sending routine names, dose history, or other sensitive health information unless necessary.</p></div>
    </section>
    <section className="faq-section" aria-labelledby="faq-title"><p className="eyebrow">QUICK ANSWERS</p><h2 id="faq-title">A few things you might be wondering</h2><div className="faq-list">{questions.map(({ title, answer }) => <details key={title}><summary>{title}</summary><p>{answer}</p></details>)}</div></section>
    <aside className="privacy-note"><h2>Your information deserves care.</h2><p>For a privacy question or request, email the same address and mention “Privacy” in your subject. Our <a href="/privacy">privacy policy</a> explains local storage, support messages, and your choices.</p><p className="company-line">Buddies is provided by Soft Signals Lab Inc., British Columbia, Canada.</p></aside>
  </InfoPage>;
}
