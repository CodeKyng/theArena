import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'
import { OrbitingCircles } from '@/components/ui/orbiting-circles'
import { HOUSES } from '../../domain/constants'

export default function HousesOrbit() {
  const outer = HOUSES.slice(0, 4)
  const inner = HOUSES.slice(4)

  return (
    <section className="landing-section houses-orbit-section" id="houses">
      <div className="landing-section-inner grid items-center gap-12 lg:grid-cols-2">
        <BlurFade delay={0.05} inView>
          <div>
            <p className="landing-section-kicker">THE SIX HOUSES</p>
            <h2 className="landing-section-title">
              Find your craft.
              <br />
              <span className="text-accent-brand">Grow with your House.</span>
            </h2>
            <p className="landing-section-copy mt-4 max-w-md">
              Houses focus your missions, mentorship, and reputation. Choose a Primary House — add a Secondary when you are ready to branch.
            </p>
            <ul className="mt-6 space-y-2">
              {HOUSES.map((house) => (
                <li key={house.id}>
                  <Link
                    to={`/houses/${house.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-transparent px-2 py-2 transition hover:border-[#d5e0ef] landing-border hover:bg-white landing-surface"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8f0fb] landing-soft text-sm font-bold text-[#1e5cb5]">
                      {house.glyph}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-[#173252] landing-ink">House {house.name}</span>
                      <span className="block truncate text-xs text-[#6b7f98]">{house.tagline}</span>
                    </span>
                    <ArrowRight
                      size={15}
                      className="text-[#9aadc4] transition group-hover:translate-x-0.5 group-hover:text-[#1e5cb5]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-6 bg-[#1e5cb5] hover:bg-[#174b99]">
              <Link to="/houses">
                Explore all Houses <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </BlurFade>

        <BlurFade delay={0.12} inView className="relative mx-auto flex h-[380px] w-full max-w-[420px] items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,#1e5cb512,transparent_65%)]" />
          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#d5e0ef] landing-border bg-white landing-surface shadow-lg">
            <img src="/brand/logo.png" alt="The Arena" className="h-12 w-12 object-contain" />
          </div>
          <OrbitingCircles radius={130} iconSize={44} duration={28}>
            {outer.map((house) => (
              <div
                key={house.id}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d5e0ef] landing-border bg-white landing-surface text-sm font-bold text-[#1e5cb5] shadow-md"
                title={house.name}
              >
                {house.glyph}
              </div>
            ))}
          </OrbitingCircles>
          <OrbitingCircles radius={70} iconSize={36} duration={18} reverse speed={1.1}>
            {inner.map((house) => (
              <div
                key={house.id}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d5e0ef] landing-border bg-white landing-surface text-xs font-bold text-[#1e5cb5] shadow-md"
                title={house.name}
              >
                {house.glyph}
              </div>
            ))}
          </OrbitingCircles>
        </BlurFade>
      </div>
    </section>
  )
}
