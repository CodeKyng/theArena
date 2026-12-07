import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { Button } from '@/components/ui/button'
import { useArena } from '../../app/arenaContext'

export default function FinalCTA() {
  const { isAuthenticated } = useArena()

  return (
    <section className="landing-section final-cta-section">
      <div className="landing-section-inner">
        <BlurFade delay={0.05} inView>
          <div className="relative overflow-hidden rounded-3xl border border-[#1e5cb5]/35 bg-gradient-to-br from-[#102d5b] via-[#1a4f96] to-[#1e5cb5] px-8 py-14 text-center shadow-[0_24px_60px_rgba(16,45,91,0.28)] sm:px-12">
            <BorderBeam size={120} duration={9} colorFrom="#ffffff" colorTo="#ffb4bf" borderWidth={2} />
            <p className="relative z-10 font-mono text-[10px] tracking-[0.18em] text-white/75">
              SEASON 2 · 90-DAY CYCLE
            </p>
            <h2 className="relative z-10 mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
              Ready to build what comes next?
            </h2>
            <p className="relative z-10 mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Join a House, learn in the Academy, take real missions, and earn recognition for verified work — one identity, every path.
            </p>
            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white landing-surface text-[#163a6d] hover:bg-[#f0f5fc] dark:text-[#0b1220]"
              >
                <Link to={isAuthenticated ? '/dashboard' : '/register'}>
                  {isAuthenticated ? 'Open workspace' : 'Create your account'}
                  <ArrowRight size={16} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/missions">Explore missions</Link>
              </Button>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
