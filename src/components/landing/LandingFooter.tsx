import { Link } from 'react-router-dom'
import Brand from '../Brand'
import { Separator } from '@/components/ui/separator'

type FooterLink = { label: string; to: string; external?: boolean }
type FooterCol = { title: string; links: FooterLink[] }

const COLS: FooterCol[] = [
  {
    title: 'Learn',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Getting started', to: '/getting-started' },
      { label: 'Spartan System', to: '/spartan-system' },
      { label: 'Houses guide', to: '/houses-guide' },
      { label: 'Ascendancy', to: '/ascendancy' },
    ],
  },
  {
    title: 'Mission',
    links: [
      { label: 'Arena Academy', to: '/academy-mission' },
      { label: 'How to contribute', to: '/contribute' },
      { label: 'Roadmap', to: '/roadmap' },
      { label: 'Brand bible', to: '/brand' },
      { label: 'Full GitBook', to: 'https://the-arena-1.gitbook.io/the-arena', external: true },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign in', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: 'Dashboard', to: '/dashboard' },
    ],
  },
]

export default function LandingFooter() {
  return (
    <footer className="landing-footer-v2">
      <div className="landing-section-inner py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#647790] landing-mute">
              The Arena — Forge. Fight. Rise. A Base community where Spartans choose Houses, contribute, and ascend.
            </p>
            <p className="mt-3 font-mono text-[10px] tracking-widest text-[#8aa0ba]">DEMO MODE</p>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#173252] landing-ink">{col.title}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.to}>
                    {link.external ? (
                      <a
                        href={link.to}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-[#647790] landing-mute transition hover:text-[#1e5cb5]"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.to} className="text-sm text-[#647790] landing-mute transition hover:text-[#1e5cb5]">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8 bg-[var(--dash-line,#dce4ef)]" />
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#7a90ab]">
          <span>© {new Date().getFullYear()} The Arena. Functional prototype.</span>
          <span>Season 2 · Built for builders & learners</span>
        </div>
      </div>
    </footer>
  )
}
