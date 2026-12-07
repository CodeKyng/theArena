import { BookOpen, Flame, Target, UsersRound } from 'lucide-react'
import { BlurFade } from '@/components/ui/blur-fade'
import { NumberTicker } from '@/components/ui/number-ticker'
import { useArena } from '../../app/arenaContext'

const ICONS = [UsersRound, Target, Flame, BookOpen] as const

export default function StatsSection() {
  const { state } = useArena()
  const activeMissions = state.missions.filter((m) => m.status === 'active').length
  const stats = [
    { label: 'Community members', value: state.members.length, suffix: '+' },
    { label: 'Active missions', value: activeMissions, suffix: '' },
    { label: 'Houses of craft', value: state.houses.length, suffix: '' },
    { label: 'Live projects', value: state.projects.length, suffix: '' },
  ]

  return (
    <section className="landing-section stats-section">
      <div className="landing-section-inner">
        <BlurFade delay={0.05} inView>
          <div className="landing-section-header">
            <p className="landing-section-kicker">SEASON 2 · LIVE SIGNALS</p>
            <h2 className="landing-section-title">
              A working ecosystem, <span className="text-accent-brand">not a brochure.</span>
            </h2>
            <p className="landing-section-copy">
              Numbers update from the demo store — real missions, houses, and builders already in motion.
            </p>
          </div>
        </BlurFade>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = ICONS[i]
            return (
              <BlurFade key={stat.label} delay={0.08 + i * 0.06} inView>
                <div className="stat-tile group relative overflow-hidden rounded-2xl border border-[#d7e2f1] landing-border bg-white landing-surface p-6 shadow-[0_10px_30px_rgba(22,55,100,0.06)]">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f0fb] landing-soft text-[#1e5cb5]">
                    <Icon size={18} strokeWidth={1.9} />
                  </div>
                  <div className="flex items-baseline gap-1">
                    <NumberTicker
                      value={stat.value}
                      className="text-3xl font-extrabold tracking-tight text-[#142b4b] landing-ink !text-[#142b4b] landing-ink landing-ink"
                    />
                    {stat.suffix && (
                      <span className="text-2xl font-bold text-[#1e5cb5]">{stat.suffix}</span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[#5f738f]">{stat.label}</p>
                </div>
              </BlurFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
