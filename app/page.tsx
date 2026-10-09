const AppStoreButton = ({ compact = false }: { compact?: boolean }) => (
  <a className={`store-button ${compact ? "store-button--compact" : ""}`} href="#download" aria-label="Buddies: meds & health routine tracker is coming soon to the App Store">
    <span className="store-icon" aria-hidden="true">●</span>
    <span><small>Coming soon on the</small><strong>App Store</strong></span>
  </a>
);

type BuddyKind = "blob" | "ghost" | "mint" | "egg" | "cloud" | "spike" | "moon" | "runner" | "zen";

const Buddy = ({ kind = "mint", sleepy = false, size = 64 }: { kind?: BuddyKind; sleepy?: boolean; size?: number }) => {
  if (kind === "runner" || kind === "zen") {
    return <img className={`buddy-svg buddy-png buddy-png--${kind}`} src={`/${kind}.png`} width={size} height={size} alt="" aria-hidden="true" draggable={false} />;
  }

  const face = (eyesY: number, mouthY: number, extraEye = false) => <>
    {sleepy ? <><path d={`M20 ${eyesY}h6M38 ${eyesY}h6`} className="buddy-ink buddy-line" /></> : <><circle cx="24" cy={eyesY} r="3" className="buddy-ink" />{extraEye && <circle cx="32" cy={eyesY - 2} r="3" className="buddy-ink" />}<circle cx="40" cy={eyesY} r="3" className="buddy-ink" /></>}
    <circle cx="20" cy={mouthY - 2} r="2.4" className="buddy-blush" /><circle cx="44" cy={mouthY - 2} r="2.4" className="buddy-blush" />
    <path d={sleepy ? `M29 ${mouthY}h6` : `M28 ${mouthY} Q32 ${mouthY + 3} 36 ${mouthY}`} className="buddy-ink buddy-line" />
  </>;
  return <svg className={`buddy-svg buddy-svg--${kind}`} viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
    {kind === "blob" && <><line x1="32" y1="6" x2="32" y2="14" className="buddy-body-stroke" /><circle cx="32" cy="5" r="3" className="buddy-body" /><ellipse cx="32" cy="38" rx="22" ry="20" className="buddy-body" /><ellipse cx="32" cy="48" rx="22" ry="14" className="buddy-shade" />{face(36,44)}</>}
    {kind === "ghost" && <><path d="M24 10 22 4 28 8ZM40 10 42 4 36 8Z" className="buddy-body" /><path d="M12 30Q12 14 32 14T52 30V56Q47 50 42 56Q37 50 32 56Q27 50 22 56Q17 50 12 56Z" className="buddy-body" />{face(30,38)}</>}
    {kind === "mint" && <><ellipse cx="32" cy="36" rx="22" ry="22" className="buddy-body" /><ellipse cx="32" cy="36" rx="22" ry="6" className="buddy-shade soft" />{face(30,40,true)}</>}
    {kind === "egg" && <><ellipse cx="22" cy="14" rx="3" ry="9" className="buddy-body" /><ellipse cx="42" cy="14" rx="3" ry="9" className="buddy-body" /><ellipse cx="22" cy="14" rx="1.4" ry="6" className="buddy-inner" /><ellipse cx="42" cy="14" rx="1.4" ry="6" className="buddy-inner" /><ellipse cx="32" cy="38" rx="20" ry="22" className="buddy-body" />{face(36,44)}</>}
    {kind === "cloud" && <><circle cx="20" cy="38" r="12" className="buddy-body" /><circle cx="44" cy="38" r="12" className="buddy-body" /><circle cx="32" cy="30" r="14" className="buddy-body" /><ellipse cx="32" cy="46" rx="20" ry="10" className="buddy-body" />{face(36,42)}</>}
    {kind === "spike" && <><circle cx="14" cy="22" r="3" className="buddy-body" /><circle cx="50" cy="22" r="3" className="buddy-body" /><circle cx="32" cy="10" r="3" className="buddy-body" /><circle cx="32" cy="36" r="22" className="buddy-body" />{face(34,42)}</>}
    {kind === "moon" && <><ellipse cx="32" cy="36" rx="20" ry="20" className="buddy-body" /><path d="M12 36Q14 50 28 54Q18 48 16 36Q18 24 28 18Q14 22 12 36Z" className="buddy-shade soft" />{face(34,40)}<text x="46" y="20" className="buddy-z">z</text></>}
  </svg>;
};

const BuddyLine = () => (
  <div className="buddy-divider" aria-hidden="true">
    <span className="divider-line" />
    <div className="buddy-parade">
      <Buddy kind="egg" size={47} /><Buddy kind="spike" size={50} /><Buddy kind="mint" size={56} /><Buddy kind="cloud" size={51} /><Buddy kind="ghost" size={50} /><Buddy kind="moon" size={49} sleepy />
    </div>
    <span className="divider-line" />
  </div>
);

const feedBuddies: Array<{ name: string; dose: string; kind: BuddyKind; tone: string; status: string; fed?: boolean; sleepy?: boolean }> = [
  { name: "Vitamin D", dose: "1 capsule", kind: "egg", tone: "yellow", status: "MORNING · 8:00 AM", fed: true, sleepy: true },
  { name: "Morning run", dose: "20 minutes", kind: "runner", tone: "blue", status: "MORNING · 8:30 AM", fed: true },
  { name: "Diane", dose: "1 tablet", kind: "mint", tone: "mint", status: "AFTERNOON · 1:00 PM" },
  { name: "Meditation", dose: "10 minutes", kind: "zen", tone: "purple", status: "AFTERNOON · 5:00 PM" },
  { name: "Allergy pill", dose: "10 mg", kind: "ghost", tone: "purple", status: "EVENING · 8:00 PM" },
  { name: "Reading", dose: "20 minutes", kind: "moon", tone: "orange", status: "EVENING · 9:30 PM", sleepy: true },
];

const FeedPhone = () => (
  <div className="feed-phone" aria-label="Buddies: meds & health routine tracker Feed page preview">
    <div className="feed-phone-speaker" />
    <div className="feed-screen">
      <div className="feed-status"><span>9:41</span><span>● ● ▰</span></div>
      <div className="feed-header"><span className="feed-back">‹</span><div><small>TODAY</small><h3>Care for your buddies</h3></div></div>
      <div className="feed-summary"><div><strong>Tap a buddy when you check in</strong><small>2 of 6 cared for today</small></div><b>2/6</b></div>
      <div className="feed-grid">
        {feedBuddies.map((buddy) => <div className={`feed-card ${buddy.fed ? "feed-card--fed" : ""}`} key={buddy.name}>
          {!buddy.fed && <span className="hungry-dot" />}
          {buddy.fed && <span className="fed-check">✓</span>}
          <div className={`feed-stage feed-stage--${buddy.tone}`}><Buddy kind={buddy.kind} sleepy={buddy.sleepy} size={58} /></div>
          <strong>{buddy.name}</strong><small>{buddy.dose}</small><em>{buddy.fed ? "DONE ✓" : buddy.status}</em>
        </div>)}
      </div>
      <p className="feed-encouragement">Every check-in is a little act of care 💙</p>
      <div className="feed-tabs"><span className="active">☀<small>Today</small></span><span>▦<small>History</small></span><span>◒<small>Routines</small></span><span>♡<small>Me</small></span></div>
    </div>
  </div>
);

export default function Home() {
  return (
    <main>
      <nav className="nav wrap" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Buddies: meds & health routine tracker home"><img src="/pill-buddies-icon.svg" alt="" /><span className="brand-lockup"><strong>Buddies</strong><small>meds &amp; health routine tracker</small></span></a>
        <div className="nav-links"><a href="#how-it-works">How it works</a><a href="#our-story">Our story</a><AppStoreButton compact /></div>
      </nav>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>♥</span> Meds and healthy routines, made kinder</p>
          <h1>Care for your health.<br /><em>Grow with a buddy.</em></h1>
          <p className="hero-lede">Buddies: meds &amp; health routine tracker turns medications and everyday health habits into small acts of care—without the guilt when life gets messy.</p>
          <div className="hero-actions"><AppStoreButton /><a className="text-link" href="#how-it-works">See how it works <span>↓</span></a></div>
          <p className="platform-note">For medications, supplements, movement, mindfulness, reading, and more.</p>
        </div>

        <div className="hero-visual" aria-label="Buddies: meds & health routine tracker app preview">
          <span className="spark spark--one">✦</span><span className="spark spark--two">♥</span><span className="spark spark--three">✦</span>
          <div className="phone"><div className="phone-speaker" /><div className="phone-screen">
            <div className="phone-status"><span>9:41</span><span>● ● ▰</span></div>
            <div className="app-header"><div><small>TODAY · AUG 13</small><h2>Hi, Sam!</h2></div><div className="mini-avatar">S</div></div>
            <div className="next-card"><div className="buddy-stage"><Buddy kind="mint" size={62} /></div><div className="dose-copy"><small>NEXT DOSE</small><strong>Allergy pill</strong><span>10 mg · now</span></div><button>Take now</button></div>
            <div className="progress-row"><div><small>TODAY</small><strong>2 <span>/ 3 check-ins</span></strong><i><b /></i></div><div className="streak"><small>STREAK</small><strong>7 <span>days ✦</span></strong><p>Look at you go!</p></div></div>
            <p className="day-title">Your day <span>See all →</span></p>
            <div className="med-row"><span className="med-buddy"><Buddy kind="egg" sleepy size={42} /></span><span><strong>Vitamin D</strong><small>1 capsule</small></span><b>✓</b></div>
            <div className="med-row"><span className="med-buddy alt"><Buddy kind="cloud" size={42} /></span><span><strong>Diane</strong><small>1 tablet · 8:00 PM</small></span><b className="next">→</b></div>
          </div></div>
          <div className="celebration-card"><span>✦</span><div><strong>You did it!</strong><small>Your buddy is happy & fed.</small></div></div>
        </div>
      </section>

      <section className="kind-note"><div className="wrap kind-note-inner"><span className="heart-orbit">♥</span><p>Buddies isn’t here to judge you when a routine slips.</p><h2>It’s here to celebrate every time you show up for yourself.</h2></div></section>

      <section className="how wrap" id="how-it-works">
        <div className="section-heading"><p className="eyebrow">HOW IT WORKS</p><h2>A little encouragement goes a long way.</h2><p>Build a routine that feels friendly, forgiving, and genuinely yours.</p></div>
        <div className="feature-grid">
          <article className="feature-card feature-card--blue"><span className="step">01</span><span className="feature-icon">◷</span><h3>Choose what you care for</h3><p>Add a medication, supplement, or health routine and make it fit your real life.</p></article>
          <article className="feature-card feature-card--lavender"><span className="step">02</span><span className="feature-icon">♥</span><h3>Care for your little buddy</h3><p>Give each routine a buddy. Check in and watch them perk up right alongside you.</p></article>
          <article className="feature-card feature-card--peach"><span className="step">03</span><span className="feature-icon">✦</span><h3>Celebrate the win</h3><p>Notice your progress, build gentle streaks, and feel proud of the care you gave yourself.</p></article>
        </div>
      </section>

      <section className="feed-showcase" id="inside-the-app"><div className="feed-showcase-inner wrap">
        <div className="feed-copy"><p className="eyebrow">MEET THE WHOLE CREW</p><h2>One little check-in.<br />One very happy buddy.</h2><p>Open the Feed page to see everyone waiting for you. Log a dose, finish a routine, and watch your whole crew perk up as you move through the day.</p><div className="feed-points"><span><b>2 / 6</b><small>See today’s progress at a glance</small></span><span><b>✦</b><small>Every completed check-in gets its moment</small></span></div></div>
        <div className="feed-visual"><span className="feed-blob feed-blob--one" /><span className="feed-blob feed-blob--two" /><FeedPhone /><div className="feed-float"><Buddy kind="cloud" size={50} /><span><strong>Everyone’s waiting!</strong><small>Tap a buddy to feed them.</small></span></div></div>
      </div></section>

      <BuddyLine />

      <section className="story" id="our-story"><div className="story-inner wrap">
        <div className="story-art"><div className="big-buddy"><Buddy kind="mint" size={250} /></div><span className="story-pill story-pill--one" /><span className="story-pill story-pill--two" /><span className="story-star">✦</span></div>
        <div className="story-copy"><p className="eyebrow">WHY I BUILT BUDDIES</p><h2>I needed a kinder way to care for myself, too.</h2><p>I take everyday medications and supplements—like allergy pills, Diane, and vitamins—and I try to make time for movement, mindfulness, and reading. My mom takes daily medication to manage her blood pressure, and a close friend relies on daily medication for a hormone-related condition.</p><p>We all know what it’s like to forget or fall out of rhythm.</p><p>Feeling guilty afterward never really helped any of us. I wanted something that wouldn’t judge me on a messy day, but would notice and celebrate every time I showed up for myself—creating a positive cycle that makes healthy habits easier to build.</p><p>So I built Buddies: meds &amp; health routine tracker for myself and for everyone like me. Take care of your little buddies, and they’ll help you take care of yourself.</p><p className="signature">— Shufei, creator of Buddies <span>♥</span></p></div>
      </div></section>

      <section className="trust wrap"><div><span>♡</span><h3>Your routine, your data.</h3><p>Your health information deserves care. Buddies is designed with privacy in mind and never sells your personal data.</p></div><div><span>☼</span><h3>Progress, not perfection.</h3><p>Missed a dose or a routine? You’re human. Start again without losing the joy of everything you’ve already accomplished.</p></div><div><span>✦</span><h3>Customizable and fun to explore.</h3><p>Pick your buddies, accessories, and reminder style. Track medications, running, meditation, reading, and more. Whatever you’re caring for, there’s a buddy for you.</p></div></section>

      <section className="download" id="download"><div className="download-inner wrap"><img src="/pill-buddies-icon.svg" alt="Buddies: meds & health routine tracker app icon" /><p className="eyebrow">COMING SOON</p><h2>Meet the buddy who helps you care for yourself.</h2><p>Kinder medication reminders and joyful health routines are on their way to your pocket.</p><AppStoreButton /><small>iPhone first · Android to follow</small></div></section>

      <footer className="footer wrap"><a className="brand" href="#top"><img src="/pill-buddies-icon.svg" alt="" /><span className="brand-lockup"><strong>Buddies</strong><small>meds &amp; health routine tracker</small></span></a><p>by Soft Signals Lab Inc.<br /><span>Made with care in Vancouver ♥</span></p><div><a href="/privacy">Privacy</a><a href="/support">Support</a><a href="#download">App updates</a></div></footer>
    </main>
  );
}
