import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../styles/omega-landing.css'
import { brand, images } from '../../assets/paths'

/** Empty image location — fill later without changing layout */
function ImgSlot({
  className = '',
  alt = '',
  src,
}: {
  className?: string
  alt?: string
  /** When set, renders a real image; otherwise keeps an empty layout slot */
  src?: string
}) {
  if (src) {
    return <img className={className} src={src} alt={alt} decoding="async" />
  }
  return <span className={['img-slot', className].filter(Boolean).join(' ')} role="img" aria-label={alt || undefined} />
}

const HOUSES = [
  {
    n: '01',
    name: 'Scribes',
    icon: 'quill',
    desc: <>Writing, storytelling<br />and communication.</>,
    tag: 'WORDS THAT MOVE',
    svg: '<path d="M37 8C24 8 11 17 10 31c8 2 19-1 24-9 3-5 3-10 3-14ZM10 39c5-9 12-15 22-22M15 31l-5 1m12-8-2-5m8 0-1-5"/>',
  },
  {
    n: '02',
    name: 'Heralds',
    icon: 'herald',
    desc: <>Speaking, hosting and<br />community communication.</>,
    tag: 'VOICES THAT CONNECT',
    svg: '<path d="M24 7v34m-12-28h24v13c0 7-5 12-12 12s-12-5-12-12V13Zm-6 0h6m24 0h6M17 20h14"/>',
  },
  {
    n: '03',
    name: 'Artisans',
    icon: 'artisan',
    desc: <>Design, editing and<br />visual creativity.</>,
    tag: 'IDEAS MADE VISIBLE',
    svg: '<path d="m9 36 20-23 10 10-23 20-7-7Zm18-19 8 8M12 33l6 6m-6-19 6 6m8-17 2-5m8 8 5-2"/>',
  },
  {
    n: '04',
    name: 'Echoes',
    icon: 'echo',
    desc: <>Distribution, outreach<br />and amplification.</>,
    tag: 'GOOD WORK, HEARD',
    svg: '<path d="M8 24h8l17-11v22L16 24m0 0 4 14h8l-4-11m15-11c3 4 3 12 0 16m-5-20c5 6 5 18 0 24"/>',
  },
  {
    n: '05',
    name: 'Forge Masters',
    icon: 'forge',
    desc: <>Development, technology<br />and building.</>,
    tag: 'TURN THOUGHT INTO THING',
    svg: '<path d="M9 37h30M13 37V22l11-11 11 11v15m-19-9h16m-8-17v10m-6 8v8m12-8v8"/>',
  },
  {
    n: '06',
    name: 'Seers',
    icon: 'seer',
    desc: <>Research, analysis and<br />discovering opportunities.</>,
    tag: "SEE WHAT'S NEXT",
    svg: '<circle cx="23" cy="22" r="12"/><path d="m32 31 9 9M19 22l3 3 6-7m-5-16v4M7 22H3m38 0h4M8 7l3 3m27-3-3 3"/>',
  },
]


export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeNav, setActiveNav] = useState('top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // Reveal + XP meter (parity with Omega script.js)
    const reveals = document.querySelectorAll('.omega-landing .reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-visible')
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    reveals.forEach((el) => io.observe(el))

    const xp = document.querySelector('.omega-landing .xp-panel')
    const xpIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('is-visible')
        })
      },
      { threshold: 0.35 },
    )
    if (xp) xpIo.observe(xp)

    // Active nav section highlighting
    const sections = ['about', 'houses', 'progression', 'community']
    const navIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveNav(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) navIo.observe(el)
    })

    return () => {
      io.disconnect()
      xpIo.disconnect()
      navIo.disconnect()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const navClass = (id: string) => `nav-link${activeNav === id || (id === 'top' && activeNav === 'top') ? ' is-active' : ''}`

  return (
    <div className="omega-landing">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="top">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="The Arena home" onClick={() => setActiveNav('top')}>
            <ImgSlot className="brand-mark" src={brand.logo} alt="The Arena" />
            <span className="brand-name">
              <span>THE</span> ARENA
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a className={navClass('top')} href="#top" onClick={() => setActiveNav('top')}>
              Home
            </a>
            <a className={navClass('about')} href="#about">
              About
            </a>
            <a className={navClass('houses')} href="#houses">
              Houses
            </a>
            <a className={navClass('progression')} href="#progression">
              Progression
            </a>
            <a className={navClass('community')} href="#community">
              Community
            </a>
          </nav>
          <div className="header-actions">
            <Link className="header-join button button-primary" to="/login">
              Join <span className="button-arrow" aria-hidden="true">↗</span>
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
          <div className="mobile-auth">
            <Link className="mobile-auth-btn mobile-auth-signin" to="/login" onClick={closeMenu}>
              Sign in <span aria-hidden="true">↗</span>
            </Link>
            <Link className="mobile-auth-btn mobile-auth-signup" to="/register" onClick={closeMenu}>
              Sign up <span aria-hidden="true">↗</span>
            </Link>
          </div>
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
          <ImgSlot className="watermark watermark-hero" src={brand.logo} alt="" />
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
              {/* Image location intentionally empty */}
              <ImgSlot className="hero-image" src={images.hero.arena} alt="The Arena community" />
              <div className="image-shade" />
              <div className="image-caption">
                <span className="caption-index">01 / 06</span>
                <span>Different paths. One Arena.</span>
              </div>
              <span className="image-corner" aria-hidden="true" />
            </div>
            <div className="hero-stamp">
              <ImgSlot src={brand.logo} alt="" />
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
              <br />A different kind of community.
            </span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section-shell section-pad" id="about" aria-labelledby="about-title">
          <div className="about-watermark" aria-hidden="true">
            <ImgSlot src={brand.logo} alt="" />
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
              The Arena is organised around different skill paths called Houses. Follow your curiosity, or discover a new
              direction.
            </p>
          </div>
          <div className="house-grid">
            {HOUSES.map((h) => (
              <a className="house-card reveal" href="#discovery" key={h.n}>
                <div className="house-top">
                  <span className="house-number">{h.n}</span>
                  <span className={`house-icon icon-${h.icon}`} aria-hidden="true">
                    <svg viewBox="0 0 48 48" dangerouslySetInnerHTML={{ __html: h.svg }} />
                  </span>
                </div>
                <h3>{h.name}</h3>
                <p>{h.desc}</p>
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
            {(
              [
                ['01', 'Explore', 'Follow a question', 'or a spark.'],
                ['02', 'Discover', 'Notice what feels', 'like you.'],
                ['03', 'Practice', 'Learn by making', 'and doing.'],
                ['04', 'Contribute', 'Put your skills', 'to work for others.'],
                ['05', 'Grow', 'Carry your progress', 'forward.'],
              ] as const
            ).map(([n, t, a, b]) => (
              <div className="journey-step reveal" key={n}>
                <span className="step-count">{n}</span>
                <span className="step-node">
                  <span />
                </span>
                <h3>{t}</h3>
                <p>
                  {a}
                  <br />
                  {b}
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
            <div>
              <p className="eyebrow">07 — Grow with it</p>
              <h2 id="community-title">
                Contribution should
                <br />
                <span>help you build.</span>
              </h2>
            </div>
          </div>
          <div className="pillars-grid" aria-label="What contribution helps you build">
            {(
              [
                ['01', 'Skills', 'Confidence earned through practice.'],
                ['02', 'Experience', 'Real work you can point to.'],
                ['03', 'Reputation', 'A track record shaped over time.'],
                ['04', 'Relationships', 'People who learn and build beside you.'],
                ['05', 'Opportunities', 'New paths made possible by what you do.'],
              ] as const
            ).map(([n, t, p]) => (
              <div className="pillar reveal" key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{p}</p>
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
              A living record of contribution can help you understand how far you've come — and what you can do next.
            </p>
          </div>
          <div className="progression-list">
            {(
              [
                ['01', '⌕', 'Discover', 'Find what pulls you in.'],
                ['02', '◉', 'Learn & practice', 'Build ability through action.'],
                ['03', '⌁', 'Contribute', 'Make something useful together.'],
                ['04', '＋', 'Earn XP', 'See your effort take shape.'],
                ['05', '↗', 'Build reputation', 'Let consistency open doors.'],
                ['06', '✳', 'Create opportunities', 'Take what you build into the world.'],
              ] as const
            ).map(([n, s, t, p]) => (
              <div className="progress-item reveal" key={n}>
                <span className="progress-index">{n}</span>
                <span className="progress-symbol">{s}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{p}</p>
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
          <ImgSlot className="watermark watermark-final" src={brand.logo} alt="" />
          <div className="final-inner reveal">
            <p className="eyebrow">Your story, still unfolding</p>
            <h2 id="final-title">
              Start where you are.
              <br />
              <span>Build from there.</span>
            </h2>
            <p>
              The Arena gives you a place to learn through practice, discover your strengths, contribute meaningfully, and
              grow alongside others.
            </p>
            <a className="button button-primary" href="#houses">
              Explore The Arena <span className="button-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
          <div className="final-aside">
            <ImgSlot src={brand.logo} alt="" />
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
              <ImgSlot className="brand-mark" src={brand.logo} alt="The Arena" />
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
            <a href="https://x.com/_THE_ARENA" target="_blank" rel="noopener noreferrer" aria-label="Follow The Arena on X">
              X / @_THE_ARENA <span aria-hidden="true">↗</span>
            </a>
            <a
              href="https://the-arena-1.gitbook.io/the-arena"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read The Arena GitBook"
            >
              GitBook <span aria-hidden="true">↗</span>
            </a>
            <p className="footer-statement">
              A community built for learning, contribution, skill development, and growth.
            </p>
            <p className="footer-statement" style={{ marginTop: 12 }}>
              <Link to="/register" style={{ color: '#91a4ff', fontWeight: 600 }}>
                Create account ↗
              </Link>
              {' · '}
              <Link to="/login" style={{ color: '#91a4ff', fontWeight: 600 }}>
                Sign in ↗
              </Link>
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
