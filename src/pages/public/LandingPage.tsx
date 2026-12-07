import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../omega-landing.css'

function EmptyImg({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return <span className={`img-empty ${className}`.trim()} style={style} aria-hidden="true" />
}

const HOUSES = [
  {
    n: '01',
    name: 'Scribes',
    desc: 'Writing, storytelling\nand communication.',
    tag: 'WORDS THAT MOVE',
    path: 'M37 8C24 8 11 17 10 31c8 2 19-1 24-9 3-5 3-10 3-14ZM10 39c5-9 12-15 22-22M15 31l-5 1m12-8-2-5m8 0-1-5',
  },
  {
    n: '02',
    name: 'Heralds',
    desc: 'Speaking, hosting and\ncommunity communication.',
    tag: 'VOICES THAT CONNECT',
    path: 'M24 7v34m-12-28h24v13c0 7-5 12-12 12s-12-5-12-12V13Zm-6 0h6m24 0h6M17 20h14',
  },
  {
    n: '03',
    name: 'Artisans',
    desc: 'Design, editing and\nvisual creativity.',
    tag: 'IDEAS MADE VISIBLE',
    path: 'm9 36 20-23 10 10-23 20-7-7Zm18-19 8 8M12 33l6 6m-6-19 6 6m8-17 2-5m8 8 5-2',
  },
  {
    n: '04',
    name: 'Echoes',
    desc: 'Distribution, outreach\nand amplification.',
    tag: 'GOOD WORK, HEARD',
    path: 'M8 24h8l17-11v22L16 24m0 0 4 14h8l-4-11m15-11c3 4 3 12 0 16m-5-20c5 6 5 18 0 24',
  },
  {
    n: '05',
    name: 'Forge Masters',
    desc: 'Development, technology\nand building.',
    tag: 'TURN THOUGHT INTO THING',
    path: 'M9 37h30M13 37V22l11-11 11 11v15m-19-9h16m-8-17v10m-6 8v8m12-8v8',
  },
  {
    n: '06',
    name: 'Seers',
    desc: 'Research, analysis and\ndiscovering opportunities.',
    tag: "SEE WHAT'S NEXT",
    path: 'M23 10a12 12 0 1 1 0 24 12 12 0 0 1 0-24Zm9 21 9 9M19 22l3 3 6-7m-5-16v4M7 22H3m38 0h4M8 7l3 3m27-3-3 3',
  },
]

const JOURNEY = [
  { n: '01', t: 'Explore', p: 'Follow a question\nor a spark.' },
  { n: '02', t: 'Discover', p: 'Notice what feels\nlike you.' },
  { n: '03', t: 'Practice', p: 'Learn by making\nand doing.' },
  { n: '04', t: 'Contribute', p: 'Put your skills\nto work for others.' },
  { n: '05', t: 'Grow', p: 'Carry your progress\nforward.' },
]

const PILLARS = [
  { n: '01', t: 'Skills', p: 'Confidence earned through practice.' },
  { n: '02', t: 'Experience', p: 'Real work you can point to.' },
  { n: '03', t: 'Reputation', p: 'A track record shaped over time.' },
  { n: '04', t: 'Relationships', p: 'People who learn and build beside you.' },
  { n: '05', t: 'Opportunities', p: 'New paths made possible by what you do.' },
]

const PROGRESS = [
  { n: '01', s: '⌕', t: 'Discover', p: 'Find what pulls you in.' },
  { n: '02', s: '◉', t: 'Learn & practice', p: 'Build ability through action.' },
  { n: '03', s: '⌁', t: 'Contribute', p: 'Make something useful together.' },
  { n: '04', s: '＋', t: 'Earn XP', p: 'See your effort take shape.' },
  { n: '05', s: '↗', t: 'Build reputation', p: 'Let consistency open doors.' },
  { n: '06', s: '✳', t: 'Create opportunities', p: 'Take what you build into the world.' },
]

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = document.querySelectorAll('.omega-landing .reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-visible')
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))

    const xp = document.querySelector('.omega-landing .xp-panel')
    let xpIo: IntersectionObserver | null = null
    if (xp) {
      xpIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add('is-visible')
          })
        },
        { threshold: 0.35 },
      )
      xpIo.observe(xp)
    }

    return () => {
      io.disconnect()
      xpIo?.disconnect()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="omega-landing">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="top">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="The Arena home">
            <EmptyImg className="brand-mark" />
            <span className="brand-name">
              <span>THE</span> ARENA
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a className="nav-link is-active" href="#top">
              Home
            </a>
            <a className="nav-link" href="#about">
              About
            </a>
            <a className="nav-link" href="#houses">
              Houses
            </a>
            <a className="nav-link" href="#progression">
              Progression
            </a>
            <a className="nav-link" href="#community">
              Community
            </a>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link className="button button-primary" to="/register" style={{ minHeight: 42, padding: '0 14px' }}>
              Join <span className="button-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="menu-icon" aria-hidden="true">
                <i />
                <i />
              </span>
              <span className="menu-label">Menu</span>
            </button>
          </div>
        </div>
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
          <a href="#top" onClick={closeMenu}>
            Home <span>01</span>
          </a>
          <a href="#about" onClick={closeMenu}>
            About <span>02</span>
          </a>
          <a href="#houses" onClick={closeMenu}>
            Houses <span>03</span>
          </a>
          <a href="#progression" onClick={closeMenu}>
            Progression <span>04</span>
          </a>
          <a href="#community" onClick={closeMenu}>
            Community <span>05</span>
          </a>
          <p>
            Learn. Discover. Build. Contribute. Grow.
            <br />
            <a
              className="footer-gitbook"
              href="https://the-arena-1.gitbook.io/the-arena"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the GitBook <span aria-hidden="true">↗</span>
            </a>
          </p>
        </nav>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero section-shell" aria-labelledby="hero-title">
          <EmptyImg className="watermark watermark-hero" />
          <div className="hero-copy reveal">
            <p className="eyebrow">
              <span className="eyebrow-line" /> A community for becoming
            </p>
            <h1 id="hero-title">
              Everyone starts <span>somewhere.</span>
            </h1>
            <p className="hero-mantra">
              Learn. Discover.
              <br />
              Build. Contribute. Grow.
            </p>
            <p className="hero-description">
              A community built around learning, contribution, skill development, and growth.
            </p>
            <p className="hero-detail">
              From first steps to meaningful work, find your people, practice what matters, and grow into what comes
              next.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#about">
                Explore The Arena <span className="button-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a className="button button-text" href="#houses">
                Discover the Houses <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-dot" /> A place to learn by doing
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="image-frame">
              {/* Image slot left empty by request */}
              <EmptyImg className="hero-image" />
              <div className="image-shade" />
              <div className="image-caption">
                <span className="caption-index">01 / 06</span>
                <span>Different paths. One Arena.</span>
              </div>
              <span className="image-corner" aria-hidden="true" />
            </div>
            <div className="hero-stamp">
              <EmptyImg />
              <span>
                Find your
                <br />
                next chapter
              </span>
              <span className="stamp-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <div className="visual-index">
              <span>THE ARENA</span>
              <span>COMMUNITY / 01</span>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>Built for people in progress</span>
            <span className="bottomline-rule" />
            <span>Since day one of your journey</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro section-shell section-pad" id="welcome" aria-labelledby="welcome-title">
          <div className="intro-top reveal">
            <p className="eyebrow">01 — A place to begin</p>
            <p className="section-index">THE ARENA / MANIFESTO</p>
          </div>
          <div className="intro-grid">
            <h2 id="welcome-title" className="intro-heading reveal">
              Welcome to <span>The Arena.</span>
            </h2>
            <div className="intro-copy reveal">
              <p className="copy-lead">
                The Arena is a community built around learning, contribution, skill development, and growth.
              </p>
              <p>
                We bring together people at different stages of their journey — from complete beginners discovering new
                skills to experienced builders, creators, researchers, speakers, designers, developers, and community
                contributors.
              </p>
              <p>
                Come in, learn, discover what you are good at, practice that skill, contribute to others, and grow with
                the community. You do not have to arrive with it all figured out.
              </p>
            </div>
          </div>
          <div className="manifesto-line reveal">
            <span className="manifesto-mark" aria-hidden="true">
              “
            </span>
            <p>
              Learn. Discover. <em>Build.</em>
              <br />
              Contribute. Grow.
            </p>
            <span className="manifesto-aside">
              A simple idea.
              <br />
              A different kind of community.
            </span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section-shell section-pad" id="about" aria-labelledby="about-title">
          <div className="about-watermark" aria-hidden="true">
            <EmptyImg />
          </div>
          <div className="about-left reveal">
            <p className="eyebrow eyebrow-light">02 — The idea</p>
            <h2 id="about-title">
              What is
              <br />
              <span>The Arena?</span>
            </h2>
            <div className="about-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
              <b>A</b>
            </div>
          </div>
          <div className="about-right reveal">
            <p className="about-lead">A community focused on people development through learning and contribution.</p>
            <p>
              Many people have talent but lack the environment, guidance, practice, or opportunities needed to develop
              it. The Arena is designed to help close that gap.
            </p>
            <p>
              Start as a beginner. Explore different areas, discover what interests you, then build your skill through
              real practice and collaboration.
            </p>
            <a className="inline-link" href="#discovery">
              Find your starting point <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="about-foot">
            <span>01 — LEARN</span>
            <span>02 — PRACTICE</span>
            <span>03 — BECOME</span>
          </div>
        </section>

        {/* HOUSES */}
        <section className="houses section-shell section-pad" id="houses" aria-labelledby="houses-title">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">03 — Find your House</p>
              <h2 id="houses-title">
                Many ways to <span>make an impact.</span>
              </h2>
            </div>
            <p className="heading-aside">
              The Arena is organised around different skill paths called Houses. Follow your curiosity, or discover a
              new direction.
            </p>
          </div>
          <div className="house-grid">
            {HOUSES.map((h) => (
              <a className="house-card reveal" href="#discovery" key={h.n}>
                <div className="house-top">
                  <span className="house-number">{h.n}</span>
                  <span className="house-icon" aria-hidden="true">
                    <svg viewBox="0 0 48 48">
                      <path d={h.path} fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                </div>
                <h3>{h.name}</h3>
                <p>
                  {h.desc.split('\n').map((line, i) => (
                    <span key={i}>
                      {i > 0 ? <br /> : null}
                      {line}
                    </span>
                  ))}
                </p>
                <div className="house-footer">
                  <span>{h.tag}</span>
                  <span className="house-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
          <div className="houses-note reveal">
            <span className="note-star" aria-hidden="true">
              ✳
            </span>
            <p>You can explore before you choose. Your first House is a beginning, not a box.</p>
          </div>
        </section>

        {/* DISCOVERY */}
        <section className="discovery section-shell section-pad" id="discovery" aria-labelledby="discovery-title">
          <div className="discovery-head reveal">
            <p className="eyebrow">04 — The journey</p>
            <h2 id="discovery-title">
              You don't have to know
              <br />
              <span>your path immediately.</span>
            </h2>
            <p>Part of the journey is discovering what you are good at. Take the next step, not every step.</p>
          </div>
          <div className="journey-track" aria-label="Explore, discover, practice, contribute, grow">
            {JOURNEY.map((s) => (
              <div className="journey-step reveal" key={s.n}>
                <span className="step-count">{s.n}</span>
                <span className="step-node">
                  <span />
                </span>
                <h3>{s.t}</h3>
                <p>
                  {s.p.split('\n').map((line, i) => (
                    <span key={i}>
                      {i > 0 ? <br /> : null}
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <div className="journey-foot">
            <span>NO FINISH LINE REQUIRED</span>
            <span>
              JUST YOUR NEXT STEP <b>↗</b>
            </span>
          </div>
        </section>

        {/* CONTRIBUTION */}
        <section className="contribution section-shell section-pad" id="contribution" aria-labelledby="contribution-title">
          <div className="contribution-copy reveal">
            <p className="eyebrow">05 — More than a score</p>
            <h2 id="contribution-title">
              Contribution
              <br />
              <span>matters.</span>
            </h2>
            <p>
              Contribution means more than completing tasks. When you write, design, research, build, speak, organise,
              teach, or help another member, you are developing yourself, too.
            </p>
            <p>
              XP and progression are ways to recognise contribution and growth — a record of the work, learning, and care
              you put in along the way.
            </p>
            <a className="inline-link" href="#progression">
              See how progress adds up <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="xp-panel reveal" aria-label="Illustration of member progression">
            <div className="xp-panel-top">
              <div>
                <span className="xp-label">YOUR PROGRESS, IN MOTION</span>
                <h3>
                  Every contribution
                  <br />
                  moves you forward.
                </h3>
              </div>
              <span className="xp-mark">XP</span>
            </div>
            <div className="xp-number-row">
              <span>0 XP</span>
              <span className="xp-live">
                <i /> GROWING
              </span>
              <span>1,000 XP</span>
            </div>
            <div
              className="xp-meter"
              role="progressbar"
              aria-label="Example progression from beginner to leader"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={0}
            >
              <span className="xp-meter-fill" />
              <i className="xp-marker" />
            </div>
            <div className="xp-levels">
              <span>Beginner</span>
              <span>Contributor</span>
              <span>Builder</span>
              <span>Leader</span>
            </div>
            <div className="xp-panel-foot">
              <span>SMALL STEPS COUNT</span>
              <span>01 / 04</span>
            </div>
            <div className="xp-glow" aria-hidden="true" />
          </div>
        </section>

        {/* BELIEF */}
        <section className="belief section-shell section-pad" id="belief" aria-labelledby="belief-title">
          <div className="belief-top reveal">
            <p className="eyebrow eyebrow-light">06 — Our belief</p>
            <span className="belief-mark" aria-hidden="true">
              A / 01
            </span>
          </div>
          <h2 id="belief-title" className="sr-only">
            Our Belief
          </h2>
          <div className="belief-statements">
            <p className="belief-line reveal">
              You do not need to arrive
              <br />
              with everything <em>figured out.</em>
            </p>
            <p className="belief-line reveal">
              <span>Start where you are.</span>
            </p>
            <p className="belief-line reveal">
              <span>Learn what you need.</span>
            </p>
            <p className="belief-line reveal">
              <span>Find what you're good at.</span>
            </p>
            <p className="belief-line reveal">
              <span>Build the skill.</span>
            </p>
            <p className="belief-line reveal">
              <span>Use it to contribute.</span>
            </p>
            <p className="belief-line belief-last reveal">
              <span>
                Help someone else
                <br />
                do the same.
              </span>
              <b aria-hidden="true">↗</b>
            </p>
          </div>
          <div className="belief-footer">
            <span>EVERYONE STARTS SOMEWHERE</span>
            <span>THE ARENA / 2025—</span>
          </div>
        </section>

        {/* COMMUNITY */}
        <section className="community section-shell section-pad" id="community" aria-labelledby="community-title">
          <div className="community-heading reveal">
            <p className="eyebrow">07 — Grow with it</p>
            <h2 id="community-title">
              Contribution should
              <br />
              <span>help you build.</span>
            </h2>
          </div>
          <div className="pillars-grid" aria-label="What contribution helps you build">
            {PILLARS.map((p) => (
              <div className="pillar reveal" key={p.n}>
                <span>{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.p}</p>
              </div>
            ))}
          </div>
          <blockquote className="community-quote reveal">
            <p>
              We do not want people to simply grow the community.
              <br />
              <em>We want people to grow with it.</em>
            </p>
            <span>THE ARENA PRINCIPLE / 01</span>
          </blockquote>
        </section>

        {/* PROGRESSION */}
        <section className="progression section-shell section-pad" id="progression" aria-labelledby="progression-title">
          <div className="progression-head reveal">
            <div>
              <p className="eyebrow eyebrow-light">08 — Keep your momentum</p>
              <h2 id="progression-title">
                Make your growth
                <br />
                <span>something you can see.</span>
              </h2>
            </div>
            <p>
              A living record of contribution can help you understand how far you've come — and what you can do
              next.
            </p>
          </div>
          <div className="progression-list">
            {PROGRESS.map((item) => (
              <div className="progress-item reveal" key={item.n}>
                <span className="progress-index">{item.n}</span>
                <span className="progress-symbol">{item.s}</span>
                <div>
                  <h3>{item.t}</h3>
                  <p>{item.p}</p>
                </div>
                <span className="progress-arrow">↗</span>
              </div>
            ))}
          </div>
          <div className="progression-foot">
            <span>PROGRESS ISN'T A RACE</span>
            <span>
              IT'S YOURS TO BUILD <b>↗</b>
            </span>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cta section-shell section-pad" id="start" aria-labelledby="final-title">
          <EmptyImg className="watermark watermark-final" />
          <div className="final-inner reveal">
            <p className="eyebrow">Your story, still unfolding</p>
            <h2 id="final-title">
              Start where you are.
              <br />
              <span>Build from there.</span>
            </h2>
            <p>
              The Arena gives you a place to learn through practice, discover your strengths, contribute meaningfully,
              and grow alongside others.
            </p>
            <Link className="button button-primary" to="/register">
              Explore The Arena <span className="button-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
          <div className="final-aside">
            <EmptyImg />
            <span>
              LEARN TOGETHER.
              <br />
              BUILD WHAT'S NEXT.
            </span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-shell">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#top">
              <EmptyImg className="brand-mark" />
              <span className="brand-name">
                <span>THE</span> ARENA
              </span>
            </a>
            <p>
              Learn. Discover. Build.
              <br />
              Contribute. Grow.
            </p>
            <span className="footer-edition">AN OPEN FIELD FOR WHAT'S NEXT.</span>
          </div>
          <div className="footer-nav">
            <p className="footer-label">EXPLORE</p>
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#houses">Houses</a>
            <a href="#progression">Progression</a>
            <a href="#community">Community</a>
          </div>
          <div className="footer-social">
            <p className="footer-label">FOLLOW THE JOURNEY</p>
            <a href="https://x.com/_THE_ARENA" target="_blank" rel="noopener noreferrer">
              X / @_THE_ARENA <span aria-hidden="true">↗</span>
            </a>
            <a href="https://the-arena-1.gitbook.io/the-arena" target="_blank" rel="noopener noreferrer">
              GitBook <span aria-hidden="true">↗</span>
            </a>
            <p className="footer-statement">
              A community built for learning, contribution, skill development, and growth.
            </p>
          </div>
        </div>
        <div className="footer-bottom section-shell">
          <span>© THE ARENA. ALL RIGHTS RESERVED.</span>
          <a href="#top">
            BACK TO TOP <span aria-hidden="true">↑</span>
          </a>
          <span>LEARN. DISCOVER. BUILD. CONTRIBUTE. GROW.</span>
        </div>
      </footer>
    </div>
  )
}
