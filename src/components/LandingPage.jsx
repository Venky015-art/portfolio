import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { officialLinks } from '../data/study';
import { Icon } from './Icon';

const POWER4_OUT = [0.16, 1, 0.3, 1];

const NODE_NODES = [
  {
    id: 'pyq',
    target: 'pyq',
    position: 'top-left',
    tag: 'ARCHIVE · 2007–2026',
    title: 'In-Browser PYQ Canvas',
    metric: '20 Years · 28 Sets',
    accent: 'canvas',
  },
  {
    id: 'tutor',
    target: 'tutor',
    position: 'top-right',
    tag: 'AI MODEL · HYDROGEN 4',
    title: 'Neural Study Tutor',
    metric: 'Medium–High Thinking',
    accent: 'neural',
  },
  {
    id: 'syllabus',
    target: 'syllabus',
    position: 'bottom-left',
    tag: 'ROADMAP · IITM 2027',
    title: '10-Subject Mastery',
    metric: '47 Core Topics',
    accent: 'circuit',
  },
  {
    id: 'tests',
    target: 'tests',
    position: 'bottom-right',
    tag: 'EXAM LAB · TIMED',
    title: '65-Q Mock Engine',
    metric: 'MCQ · MSQ · NAT',
    accent: 'spectrum',
  },
];

const FEATURE_CARDS = [
  {
    id: 'syllabus',
    icon: 'book',
    title: 'Structured ECE Roadmap',
    copy: 'Every IIT Madras EC unit broken into chapters, mark weights, and instant completion sync.',
  },
  {
    id: 'pyq',
    icon: 'file',
    title: 'Zero-Download PYQs',
    copy: 'Read all 2007–2026 papers, sets, and answer keys inside an inline PDF canvas.',
  },
  {
    id: 'tutor',
    icon: 'bolt',
    title: 'Gemini 4 Hydrogen',
    copy: 'Step-by-step derivations, LaTeX equations, and circuit image analysis tuned for GATE ECE.',
  },
  {
    id: 'tests',
    icon: 'timer',
    title: 'Mock & Mistake Lab',
    copy: 'Full 3-hour simulations, negative-marking analytics, and 1/3/7/14/30-day revision loops.',
  },
];

const CENTER_PREVIEW_MODES = {
  pyq: {
    label: 'INLINE ARCHIVE · GATE ECE 2026',
    heading: 'Canvas-rendered papers with instant key toggles.',
    stats: ['2007–2026 Coverage', 'Zero local downloads', '28 Official paper sets'],
  },
  tutor: {
    label: 'GEMINI 4 HYDROGEN · INTERACTIONS API',
    heading: 'Derive Bode margins, MOSFET curves, and transforms live.',
    stats: ['Medium & High reasoning', 'PNG / JPEG circuit upload', 'Clean LaTeX rendering'],
  },
  syllabus: {
    label: 'EC 2027 SPECIFICATION · 10 AREAS',
    heading: 'Track weekly momentum across Maths, Aptitude, and Core.',
    stats: ['Auto-tracked signed-in hours', 'One-click topic checks', 'Cloud synced progress'],
  },
  tests: {
    label: 'ADAPTIVE PRACTICE ENGINE',
    heading: 'Simulated 65-question sprints with automatic error notebooks.',
    stats: ['−⅓ & −⅔ MCQ scoring', 'Weak-topic diagnostics', 'Spaced repetition queue'],
  },
};

function SatelliteArt({ variant }) {
  if (variant === 'neural') {
    return (
      <svg viewBox="0 0 280 150" className="sat-art-svg" aria-hidden="true">
        <defs>
          <radialGradient id="goldHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e8d5b7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#a78b71" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="280" height="150" fill="#121110" />
        <circle cx="140" cy="75" r="58" fill="url(#goldHalo)" />
        <g stroke="#c9b8a0" strokeOpacity="0.45" strokeWidth="1.2">
          <line x1="48" y1="36" x2="140" y2="75" />
          <line x1="48" y1="75" x2="140" y2="75" />
          <line x1="48" y1="114" x2="140" y2="75" />
          <line x1="140" y1="75" x2="232" y2="45" />
          <line x1="140" y1="75" x2="232" y2="105" />
        </g>
        <circle cx="48" cy="36" r="5" fill="#a78b71" />
        <circle cx="48" cy="75" r="5" fill="#a78b71" />
        <circle cx="48" cy="114" r="5" fill="#a78b71" />
        <circle cx="140" cy="75" r="11" fill="#e8d5b7" />
        <circle cx="232" cy="45" r="6" fill="#c9b8a0" />
        <circle cx="232" cy="105" r="6" fill="#c9b8a0" />
      </svg>
    );
  }
  if (variant === 'circuit') {
    return (
      <svg viewBox="0 0 280 150" className="sat-art-svg" aria-hidden="true">
        <rect width="280" height="150" fill="#11100f" />
        <g stroke="#c9b8a0" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 75 H68 L78 58 L92 92 L106 58 L120 92 L130 75 H172" />
          <path d="M172 52 V98 M188 52 V98" stroke="#e8d5b7" strokeWidth="2.4" />
          <path d="M188 75 H256" />
          <circle cx="140" cy="75" r="54" stroke="#a78b71" strokeOpacity="0.22" strokeDasharray="4 6" />
        </g>
        <circle cx="68" cy="75" r="3.5" fill="#e8d5b7" />
        <circle cx="222" cy="75" r="3.5" fill="#e8d5b7" />
      </svg>
    );
  }
  if (variant === 'spectrum') {
    return (
      <svg viewBox="0 0 280 150" className="sat-art-svg" aria-hidden="true">
        <rect width="280" height="150" fill="#121110" />
        <path
          d="M16 112 Q55 112 78 68 T140 34 T202 68 T264 112"
          fill="none"
          stroke="#e8d5b7"
          strokeWidth="2.2"
        />
        <path
          d="M16 118 Q70 116 105 90 T140 58 T175 90 T264 118"
          fill="none"
          stroke="#a78b71"
          strokeOpacity="0.6"
          strokeWidth="1.4"
        />
        <line x1="140" y1="22" x2="140" y2="128" stroke="#c9b8a0" strokeOpacity="0.3" strokeDasharray="3 4" />
        <circle cx="140" cy="34" r="4.5" fill="#e8d5b7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 150" className="sat-art-svg" aria-hidden="true">
      <rect width="280" height="150" fill="#11100f" />
      <rect x="44" y="20" width="192" height="110" rx="8" fill="#1a1714" stroke="#a78b71" strokeOpacity="0.38" />
      <line x1="64" y1="42" x2="152" y2="42" stroke="#e8d5b7" strokeWidth="3" strokeLinecap="round" />
      <line x1="64" y1="62" x2="210" y2="62" stroke="#c9b8a0" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      <line x1="64" y1="78" x2="192" y2="78" stroke="#c9b8a0" strokeOpacity="0.38" strokeWidth="2" strokeLinecap="round" />
      <rect x="64" y="96" width="66" height="18" rx="9" fill="#a78b71" fillOpacity="0.28" stroke="#e8d5b7" strokeOpacity="0.55" />
    </svg>
  );
}

function TeamPlateArt({ kind }) {
  if (kind === 'analog') {
    return (
      <svg viewBox="0 0 400 500" className="team-plate-svg" aria-hidden="true">
        <defs>
          <radialGradient id="plateGlowA" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#e8d5b7" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#a78b71" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="500" fill="#100f0d" />
        <rect width="400" height="500" fill="url(#plateGlowA)" />
        <g stroke="#c9b8a0" strokeOpacity="0.35" fill="none">
          <circle cx="200" cy="210" r="130" strokeWidth="1" />
          <circle cx="200" cy="210" r="92" strokeDasharray="4 6" strokeWidth="1.2" />
          <path d="M40 210 C110 95, 160 325, 200 210 C240 95, 290 325, 360 210" stroke="#e8d5b7" strokeWidth="2" />
          <path d="M40 250 C115 160, 165 340, 200 250 C235 160, 285 340, 360 250" stroke="#a78b71" strokeOpacity="0.65" strokeWidth="1.2" />
        </g>
        <rect x="132" y="372" width="136" height="1" fill="#a78b71" fillOpacity="0.45" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 500" className="team-plate-svg" aria-hidden="true">
      <defs>
        <radialGradient id="plateGlowB" cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#c9b8a0" stopOpacity="0.3" />
          <stop offset="60%" stopColor="#a78b71" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="#100f0d" />
      <rect width="400" height="500" fill="url(#plateGlowB)" />
      <g stroke="#c9b8a0" strokeOpacity="0.4" fill="none">
        <polygon points="200,82 314,148 314,280 200,346 86,280 86,148" strokeWidth="1.2" />
        <polygon points="200,118 282,165 282,262 200,310 118,262 118,165" stroke="#e8d5b7" strokeWidth="1.8" />
        <line x1="200" y1="82" x2="200" y2="346" strokeDasharray="3 5" />
        <line x1="86" y1="214" x2="314" y2="214" strokeDasharray="3 5" />
        <circle cx="200" cy="214" r="24" fill="#a78b71" fillOpacity="0.22" stroke="#e8d5b7" strokeWidth="2" />
      </g>
      <rect x="132" y="372" width="136" height="1" fill="#a78b71" fillOpacity="0.45" />
    </svg>
  );
}

export function LandingPage({
  session,
  onEnterWorkspace,
  onOpenAccount,
  onNotice,
}) {
  const [activeNode, setActiveNode] = useState('tutor');
  const [billingCycle, setBillingCycle] = useState('annual');
  const [digestEmail, setDigestEmail] = useState('');
  const [digestSaved, setDigestSaved] = useState(false);
  const stageRef = useRef(null);
  const heroRectRef = useRef(null);
  const rafRef = useRef(0);

  const preview = CENTER_PREVIEW_MODES[activeNode];

  useEffect(() => () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const updateTiltVars = (tx, ty) => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      const stage = stageRef.current;
      if (!stage) return;
      stage.style.setProperty('--tilt-x', String(tx));
      stage.style.setProperty('--tilt-y', String(ty));
    });
  };

  const handleHeroMouseEnter = (event) => {
    heroRectRef.current = event.currentTarget.getBoundingClientRect();
  };

  const handleHeroMouseMove = (event) => {
    const rect = heroRectRef.current || event.currentTarget.getBoundingClientRect();
    heroRectRef.current = rect;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    updateTiltVars((nx * 8).toFixed(3), (ny * 8).toFixed(3));
  };

  const handleHeroMouseLeave = () => {
    heroRectRef.current = null;
    updateTiltVars(0, 0);
  };

  const submitDigest = (event) => {
    event.preventDefault();
    if (!digestEmail.trim()) return;
    setDigestSaved(true);
    setDigestEmail('');
    onNotice?.('Subscribed to GATE 2027 weekly release notes.');
  };

  return (
    <div className="luxury-landing bg-dots">
      <header className="lux-nav">
        <a
          id="lux-brand-home"
          href="#top"
          className="lux-logo"
          aria-label="GATE ECE Study Hub"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img src="/icons/gate-ece-logo.png" alt="GATE ECE Study Hub" className="lux-logo-img" />
        </a>

        <nav className="lux-nav-links" aria-label="Landing sections">
          <a id="lux-nav-features" href="#features">Architecture</a>
          <a id="lux-nav-plans" href="#plans">Access</a>
          <a id="lux-nav-team" href="#team">Tracks</a>
          <a id="lux-nav-footer" href="#digest">Digest</a>
        </nav>

        <div className="lux-nav-actions">
          <button
            type="button"
            className="lux-sign-in-link"
            onClick={onOpenAccount}
          >
            {session ? 'Account synced' : 'Sign in'}
          </button>
          <button
            type="button"
            className="lux-pill-cta"
            onClick={() => onEnterWorkspace('home')}
          >
            {session ? 'Open Workspace' : 'Start Free Trial'}
          </button>
        </div>
      </header>

      <main id="top" className="lux-main">
        <section className="lux-hero" onMouseEnter={handleHeroMouseEnter} onMouseMove={handleHeroMouseMove} onMouseLeave={handleHeroMouseLeave}>
          <motion.div
            className="lux-live-pill"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: POWER4_OUT }}
          >
            <span className="lux-live-dot" aria-hidden="true" />
            <span className="lux-live-tag">LIVE</span>
            <span className="lux-live-text">GATE 2027 · Gemini 4 Hydrogen Active</span>
          </motion.div>

          <motion.h1
            className="lux-hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: POWER4_OUT }}
          >
            Master GATE ECE,{' '}
            <span>one signal</span>
            {' '}at a time.
          </motion.h1>

          <motion.p
            className="lux-hero-sub"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: POWER4_OUT }}
          >
            A quiet, neural-linked study workspace pairing 2007–2026 in-browser past papers,
            10-subject mastery tracking, and Gemini 4 Hydrogen reasoning.
          </motion.p>

          <motion.div
            className="lux-hero-ctas"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: POWER4_OUT }}
          >
            <button
              type="button"
              className="lux-btn-bordered"
              onClick={() => onEnterWorkspace('pyq')}
            >
              Browse 2007–2026 PYQs
            </button>
            <button
              type="button"
              className="lux-btn-solid"
              onClick={() => onEnterWorkspace('home')}
            >
              Enter Study Hub <Icon name="arrow" size={16} />
            </button>
          </motion.div>

          <motion.div
            ref={stageRef}
            className="lux-neural-stage"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: POWER4_OUT }}
          >
            <svg className="lux-neural-svg" viewBox="0 0 1200 560" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="goldBranchLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="10%" stopColor="#a78b71" stopOpacity="0.2" />
                  <stop offset="90%" stopColor="#c9b8a0" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id="goldBranchRight" x1="100%" y1="0%" x2="0%" y2="0%">
                  <stop offset="10%" stopColor="#a78b71" stopOpacity="0.2" />
                  <stop offset="90%" stopColor="#c9b8a0" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              <path className="node-line" stroke="url(#goldBranchLeft)" d="M 220 110 C 350 110, 340 245, 455 258" />
              <path className="node-line node-line-flow" stroke="#e8d5b7" d="M 220 110 C 350 110, 340 245, 455 258" />

              <path className="node-line" stroke="url(#goldBranchRight)" d="M 980 110 C 850 110, 860 245, 745 258" />
              <path className="node-line node-line-flow" stroke="#e8d5b7" d="M 980 110 C 850 110, 860 245, 745 258" />

              <path className="node-line" stroke="url(#goldBranchLeft)" d="M 220 450 C 350 450, 340 315, 455 302" />
              <path className="node-line node-line-flow" stroke="#e8d5b7" d="M 220 450 C 350 450, 340 315, 455 302" />

              <path className="node-line" stroke="url(#goldBranchRight)" d="M 980 450 C 850 450, 860 315, 745 302" />
              <path className="node-line node-line-flow" stroke="#e8d5b7" d="M 980 450 C 850 450, 860 315, 745 302" />
            </svg>

            <div className="lux-central-node">
              <div className="lux-node-topbar">
                <span>{preview.label}</span>
                <button type="button" onClick={() => onEnterWorkspace(activeNode)}>
                  Launch module <Icon name="arrow" size={13} />
                </button>
              </div>
              <div className="lux-node-content">
                <h2>{preview.heading}</h2>
                <div className="lux-node-metrics">
                  {preview.stats.map((stat) => (
                    <span key={stat}>{stat}</span>
                  ))}
                </div>
              </div>
              <div className="lux-node-switcher" role="tablist" aria-label="Workspace preview modules">
                {NODE_NODES.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={activeNode === node.id}
                    className={activeNode === node.id ? 'is-active' : ''}
                    onClick={() => setActiveNode(node.id)}
                  >
                    {node.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="lux-satellites">
              {NODE_NODES.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  className={`lux-satellite-card sat-${node.position} ${activeNode === node.id ? 'is-selected' : ''}`}
                  onMouseEnter={() => setActiveNode(node.id)}
                  onFocus={() => setActiveNode(node.id)}
                  onClick={() => onEnterWorkspace(node.target)}
                >
                  <div className="lux-sat-media">
                    <SatelliteArt variant={node.accent} />
                  </div>
                  <div className="lux-sat-meta">
                    <span>{node.tag}</span>
                    <strong>{node.title}</strong>
                    <small>{node.metric}</small>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="features" className="lux-section">
          <div className="lux-section-head">
            <span className="lux-eyebrow">SYSTEM ARCHITECTURE</span>
            <h2>Precision instruments for GATE 2027.</h2>
          </div>
          <div className="lux-features-grid">
            {FEATURE_CARDS.map((card, index) => (
              <motion.button
                type="button"
                key={card.id}
                className="lux-feature-card"
                onClick={() => onEnterWorkspace(card.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.06, ease: POWER4_OUT }}
              >
                <span className="lux-feature-icon">
                  <Icon name={card.icon} size={20} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </motion.button>
            ))}
          </div>
        </section>

        <section id="plans" className="lux-section">
          <div className="lux-section-head">
            <span className="lux-eyebrow">TRANSPARENT ACCESS</span>
            <h2>Every instrument unlocked. Zero paywall.</h2>
            <div className="lux-billing-toggle" role="group" aria-label="Preparation horizon">
              <button
                type="button"
                className={billingCycle === 'monthly' ? 'is-active' : ''}
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly Sprint
              </button>
              <button
                type="button"
                className={billingCycle === 'annual' ? 'is-active' : ''}
                onClick={() => setBillingCycle('annual')}
              >
                Full GATE Cycle
              </button>
            </div>
          </div>

          <div className="lux-pricing-grid">
            <article className="lux-price-card">
              <span className="lux-tier-label">OPEN ARCHIVE</span>
              <div className="lux-price-value">
                <strong>₹0</strong>
                <span>/ {billingCycle === 'annual' ? 'year' : 'month'}</span>
              </div>
              <p>Immediate guest access with local browser persistence.</p>
              <ul>
                <li>10-subject EC 2027 syllabus roadmap</li>
                <li>2007–2026 in-browser PYQ PDF viewer</li>
                <li>Video library & formula flashcards</li>
              </ul>
              <button type="button" className="lux-btn-bordered full" onClick={() => onEnterWorkspace('pyq')}>
                Open Archive
              </button>
            </article>

            <article className="lux-price-card is-featured">
              <span className="lux-popular-badge">Most Popular</span>
              <span className="lux-tier-label">SCHOLAR SYNC</span>
              <div className="lux-price-value">
                <strong>₹0</strong>
                <span>/ {billingCycle === 'annual' ? 'full prep' : 'month'}</span>
              </div>
              <p>Everything in Open Archive synced automatically with email login.</p>
              <ul>
                <li>Automatic signed-in weekly study timer</li>
                <li>Gemini 4 Hydrogen AI Tutor (medium–high)</li>
                <li>65-Q mock simulator & mistake notebook</li>
              </ul>
              <button
                type="button"
                className="lux-btn-solid full"
                onClick={() => (session ? onEnterWorkspace('home') : onOpenAccount())}
              >
                {session ? 'Continue Synced Prep' : 'Sign in Free'}
              </button>
            </article>

            <article className="lux-price-card">
              <span className="lux-tier-label">REVISION LAB</span>
              <div className="lux-price-value">
                <strong>₹0</strong>
                <span>/ {billingCycle === 'annual' ? 'year' : 'month'}</span>
              </div>
              <p>Built for final-stretch mock analysis and spaced recall.</p>
              <ul>
                <li>1 / 3 / 7 / 14 / 30-day revision intervals</li>
                <li>Curated NPTEL & GATE Wallah playlists</li>
                <li>Target-rank weekly scheduler</li>
              </ul>
              <button type="button" className="lux-btn-bordered full" onClick={() => onEnterWorkspace('tests')}>
                Launch Mock Lab
              </button>
            </article>
          </div>
        </section>

        <section id="team" className="lux-section">
          <div className="lux-section-head">
            <span className="lux-eyebrow">CURRICULUM ARCHITECTURE</span>
            <h2>Two disciplines, unified clarity.</h2>
          </div>

          <div className="lux-team-grid">
            <button type="button" className="lux-team-card" onClick={() => onEnterWorkspace('syllabus')}>
              <div className="lux-team-media">
                <TeamPlateArt kind="analog" />
              </div>
              <div className="lux-team-caption">
                <h3>Analog, Devices & Fields</h3>
                <span>SEMICONDUCTORS · OP-AMPS · ELECTROMAGNETICS</span>
              </div>
            </button>

            <button type="button" className="lux-team-card" onClick={() => onEnterWorkspace('tutor')}>
              <div className="lux-team-media">
                <TeamPlateArt kind="signals" />
              </div>
              <div className="lux-team-caption">
                <h3>Signals, Networks & Hydrogen AI</h3>
                <span>SYSTEMS · TRANSFORMS · INTERACTIVE TUTOR</span>
              </div>
            </button>
          </div>
        </section>
      </main>

      <footer id="digest" className="lux-footer">
        <div className="lux-footer-grid">
          <div className="lux-footer-brand">
            <span className="lux-logo">
              <img src="/icons/gate-ece-logo.png" alt="GATE ECE Study Hub" className="lux-logo-img lux-logo-img-lg" />
            </span>
            <p>Distraction-free preparation built around the official GATE 2027 Electronics & Communication syllabus.</p>
            <div className="lux-social-row">
              <a id="lux-foot-github" href="https://github.com/Venky015-art/portfolio" target="_blank" rel="noreferrer" aria-label="GitHub repository">
                <Icon name="external" size={15} />
              </a>
              <a id="lux-foot-syllabus" href={officialLinks.syllabus} target="_blank" rel="noreferrer" aria-label="Official GATE 2027 Syllabus PDF">
                <Icon name="book" size={15} />
              </a>
              <a id="lux-foot-papers" href={officialLinks.papers2026} target="_blank" rel="noreferrer" aria-label="Official GATE 2026 Papers">
                <Icon name="file" size={15} />
              </a>
            </div>
          </div>

          <div className="lux-footer-col">
            <h4>Curriculum</h4>
            <button type="button" onClick={() => onEnterWorkspace('syllabus')}>Syllabus Roadmap</button>
            <button type="button" onClick={() => onEnterWorkspace('resources')}>Video Library</button>
            <button type="button" onClick={() => onEnterWorkspace('formulas')}>Formula Book</button>
          </div>

          <div className="lux-footer-col">
            <h4>Practice</h4>
            <button type="button" onClick={() => onEnterWorkspace('pyq')}>2007–2026 PYQs</button>
            <button type="button" onClick={() => onEnterWorkspace('tests')}>Mock Simulator</button>
            <button type="button" onClick={() => onEnterWorkspace('mistakes')}>Mistake Notebook</button>
          </div>

          <div className="lux-footer-col">
            <h4>Intelligence</h4>
            <button type="button" onClick={() => onEnterWorkspace('tutor')}>Gemini 4 Hydrogen</button>
            <button type="button" onClick={() => onEnterWorkspace('progress')}>Weekly Timer</button>
            <button type="button" onClick={() => onEnterWorkspace('revision')}>Spaced Revision</button>
          </div>

          <div className="lux-footer-digest">
            <h4>Join Digest</h4>
            <p>Weekly GATE ECE milestone notes & mock updates.</p>
            <form className="lux-digest-form" onSubmit={submitDigest}>
              <input
                type="email"
                value={digestEmail}
                onChange={(event) => {
                  setDigestEmail(event.target.value);
                  setDigestSaved(false);
                }}
                placeholder="you@example.com"
                aria-label="Join Digest email"
                required
              />
              <button type="submit" aria-label="Subscribe to digest">
                <Icon name="arrow" size={14} />
              </button>
            </form>
            {digestSaved && <small className="lux-digest-ok">Digest note saved locally.</small>}
          </div>
        </div>

        <div className="lux-footer-bottom">
          <span>GATE ECE Hub · Independent free study workspace</span>
          <a id="lux-foot-official" href={officialLinks.syllabusPage} target="_blank" rel="noreferrer">
            IIT Madras Official GATE 2027 Source <Icon name="external" size={12} />
          </a>
        </div>
      </footer>
    </div>
  );
}
