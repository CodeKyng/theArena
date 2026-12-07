import { CheckCircle2, Compass, Rocket, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BlurFade } from '@/components/ui/blur-fade'
import { Button } from '@/components/ui/button'

const STEPS = [
  {
    icon: UserPlus,
    title: 'Join as a Spartan',
    body: 'One account. Claim your identity, complete onboarding, and unlock the full Arena workspace.',
  },
  {
    icon: Compass,
    title: 'Choose your House',
    body: 'Align with a Primary House (and optional Secondary) that matches your craft and ambitions.',
  },
  {
    icon: Rocket,
    title: 'Ship missions',
    body: 'Take active missions, submit deliverables, and get reviewed by stewards for XP and CP.',
  },
  {
    icon: CheckCircle2,
    title: 'Climb Ascendancy',
    body: 'Verified Proof of Work compounds into ranks, reputation, and leadership opportunities.',
  },
]

export default function HowItWorks() {
  return (
    <section className="landing-section how-it-works-section" id="how-it-works">
      <div className="landing-section-inner">
        <BlurFade delay={0.05} inView>
          <div className="landing-section-header max-w-2xl">
            <p className="landing-section-kicker">HOW THE ARENA WORKS</p>
            <h2 className="landing-section-title">
              From newcomer to <span className="text-accent-brand">Champion.</span>
            </h2>
            <p className="landing-section-copy">
              A clear loop: join, specialize, ship, and rise — with real stakes and transparent progression.
            </p>
          </div>
        </BlurFade>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step, i) => {
            const Icon = step.icon
            return (
              <BlurFade key={step.title} delay={0.08 + i * 0.07} inView>
                <li className="relative h-full rounded-2xl border border-[#d7e2f1] landing-border bg-white landing-surface p-6 shadow-[0_8px_28px_rgba(22,55,100,0.05)]">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1e5cb5] text-white">
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                    <span className="font-mono text-[11px] tracking-widest text-[#8aa0ba]">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-[#142b4b] landing-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5f738f]">{step.body}</p>
                </li>
              </BlurFade>
            )
          })}
        </ol>

        <BlurFade delay={0.2} inView className="mt-10 flex flex-wrap gap-3">
          <Button asChild className="bg-[#1e5cb5] hover:bg-[#174b99]">
            <Link to="/register">Enter The Arena</Link>
          </Button>
          <Button asChild variant="outline" className="border-[#c9d7ea] text-[#25466f]">
            <Link to="/houses">Explore Houses</Link>
          </Button>
        </BlurFade>
      </div>
    </section>
  )
}
