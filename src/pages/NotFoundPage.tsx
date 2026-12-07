import { ArrowLeft, Compass, Home, LayoutDashboard, Search } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useArena } from '../app/arenaContext'
import { BlurFade } from '../components/ui/blur-fade'
import { BorderBeam } from '../components/ui/border-beam'
import { Button } from '../components/ui/button'
import { ShineBorder } from '../components/ui/shine-border'
import Brand from '../components/Brand'
import { cn } from '../lib/utils'

const SUGGESTIONS = [
  { to: '/', label: 'Landing', desc: 'Back to The Arena home', icon: Home },
  { to: '/missions', label: 'Missions', desc: 'Find work and opportunities', icon: Compass },
  { to: '/getting-started', label: 'Getting started', desc: 'How the platform works', icon: Search },
] as const

export default function NotFoundPage() {
  const { isAuthenticated } = useArena()
  const location = useLocation()
  const attempted = location.pathname

  return (
    <div className="not-found-page">
      <div className="not-found-bg" aria-hidden="true">
        <div className="not-found-glow not-found-glow-a" />
        <div className="not-found-glow not-found-glow-b" />
        <div className="not-found-grid" />
      </div>

      {!isAuthenticated && (
        <header className="not-found-topbar">
          <Brand to="/" />
          <div className="not-found-topbar-actions">
            <Button asChild variant="ghost" size="sm" className="not-found-ghost-btn">
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="not-found-primary-btn">
              <Link to="/register">Join</Link>
            </Button>
          </div>
        </header>
      )}

      <main className="not-found-main">
        <BlurFade delay={0.05} inView={false}>
          <div className="not-found-kicker">
            <span className="not-found-kicker-dot" />
            PAGE NOT FOUND
          </div>
        </BlurFade>

        <BlurFade delay={0.12} inView={false}>
          <div
            className={cn(
              'not-found-card relative overflow-hidden rounded-3xl border border-[#d7e2f1] bg-white/90 p-8 shadow-[0_20px_60px_rgba(22,55,100,0.08)] backdrop-blur-sm sm:p-12',
              'dark:border-[#243347] dark:bg-[#0f1826]/92 dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)]',
            )}
          >
            <ShineBorder
              borderWidth={1}
              duration={12}
              shineColor={['#1e5cb5', '#5b9dff', '#7eb0ff']}
              className="rounded-[inherit]"
            />
            <BorderBeam
              size={120}
              duration={8}
              colorFrom="#1e5cb5"
              colorTo="#7eb0ff"
              borderWidth={1.5}
            />

            <div className="relative z-10 text-center">
              <p className="not-found-code" aria-hidden="true">
                404
              </p>
              <h1 className="not-found-title">
                This route left the arena
                <span className="not-found-title-dot">.</span>
              </h1>
              <p className="not-found-copy">
                We couldn't find{' '}
                <code className="not-found-path">{attempted || '/'}</code>
                . It may have moved, been renamed, or never existed.
              </p>

              <div className="not-found-actions">
                {isAuthenticated ? (
                  <>
                    <Button asChild size="lg" className="not-found-primary-btn gap-2">
                      <Link to="/dashboard">
                        <LayoutDashboard size={16} />
                        Go to Dashboard
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="not-found-outline-btn gap-2">
                      <Link to="/">
                        <ArrowLeft size={16} />
                        Back to Landing
                      </Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild size="lg" className="not-found-primary-btn gap-2">
                      <Link to="/">
                        <Home size={16} />
                        Back to Landing
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="not-found-outline-btn gap-2">
                      <Link to="/login">Sign in</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={0.22} inView={false}>
          <div className="not-found-suggestions">
            <p className="not-found-suggestions-label">Try one of these</p>
            <div className="not-found-suggestion-grid">
              {(isAuthenticated
                ? [
                    {
                      to: '/dashboard',
                      label: 'Dashboard',
                      desc: 'Your workspace home',
                      icon: LayoutDashboard,
                    },
                    ...SUGGESTIONS.filter((s) => s.to !== '/'),
                  ]
                : [...SUGGESTIONS]
              ).map((item) => {
                const Icon = item.icon
                return (
                  <Link key={item.to} to={item.to} className="not-found-suggestion">
                    <span className="not-found-suggestion-icon">
                      <Icon size={16} />
                    </span>
                    <span className="not-found-suggestion-copy">
                      <b>{item.label}</b>
                      <small>{item.desc}</small>
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </BlurFade>
      </main>
    </div>
  )
}
