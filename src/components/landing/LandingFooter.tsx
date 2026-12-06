import { Link } from 'react-router-dom'
import Brand from '../Brand'
import { Separator } from '@/components/ui/separator'

const COLS = [
  {
    title: 'Product',
    links: [
      { label: 'Houses', to: '/houses' },
      { label: 'Missions', to: '/missions' },
      { label: 'Academy', to: '/academy' },
      { label: 'Events', to: '/events' },
      { label: 'Explore', to: '/explore' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Leaderboards', to: '/leaderboards' },
      { label: 'Activity', to: '/activity' },
      { label: 'Help', to: '/help' },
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
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#647790]">
              The Arena — a community for becoming. Learn, discover, build, contribute, and grow.
            </p>
            <p className="mt-3 font-mono text-[10px] tracking-widest text-[#8aa0ba]">DEMO MODE</p>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#173252]">{col.title}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-[#647790] transition hover:text-[#1e5cb5]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8 bg-[#dce4ef]" />
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#7a90ab]">
          <span>© {new Date().getFullYear()} The Arena. Functional prototype.</span>
          <span>Season 2 · Built for builders & learners</span>
        </div>
      </div>
    </footer>
  )
}
