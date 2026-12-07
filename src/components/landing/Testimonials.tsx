import { BlurFade } from '@/components/ui/blur-fade'
import { Marquee } from '@/components/ui/marquee'
import { cn } from '@/lib/utils'

const QUOTES = [
  {
    name: 'Maya Chen',
    role: 'Artisans · Vanguard',
    quote:
      'Missions forced me to ship accessible systems instead of endless mockups. The review loop is the best mentor I’ve had.',
  },
  {
    name: 'Soren Vale',
    role: 'Forge Masters · Gladiator',
    quote:
      'Proof of Work is public and specific. Leaderboards finally feel earned — not engagement farming.',
  },
  {
    name: 'Imani Okoye',
    role: 'Heralds · Strategos',
    quote:
      'Hosting events inside The Arena means newcomers land in a House with a clear next mission the same day.',
  },
  {
    name: 'Jules Park',
    role: 'Seers · Spartan',
    quote:
      'Academy tracks map cleanly into missions. I stopped collecting certificates and started collecting verified work.',
  },
  {
    name: 'Noor Rahman',
    role: 'Scribes · Vanguard',
    quote:
      'Documentation missions are first-class. My House treats writing like infrastructure, not afterthought.',
  },
  {
    name: 'Leo Martins',
    role: 'Echoes · Gladiator',
    quote:
      'Community outreach is measured with the same rigor as code. That changed how our org shows up.',
  },
]

function QuoteCard({
  name,
  role,
  quote,
}: (typeof QUOTES)[number]) {
  return (
    <figure
      className={cn(
        'relative w-[320px] overflow-hidden rounded-2xl border border-[#d7e2f1] landing-border bg-white landing-surface p-5',
        'shadow-[0_10px_28px_rgba(22,55,100,0.06)]',
      )}
    >
      <blockquote className="text-sm leading-relaxed text-[#3d536e]">“{quote}”</blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#1e5cb5] to-[#1e5cb5] text-[11px] font-bold text-white">
          {name
            .split(' ')
            .map((p) => p[0])
            .join('')}
        </span>
        <div>
          <p className="text-sm font-semibold text-[#173252] landing-ink">{name}</p>
          <p className="text-xs text-[#6b7f98]">{role}</p>
        </div>
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  const first = QUOTES.slice(0, 3)
  const second = QUOTES.slice(3)

  return (
    <section className="landing-section testimonials-section" id="stories">
      <div className="landing-section-inner">
        <BlurFade delay={0.05} inView>
          <div className="landing-section-header text-center mx-auto">
            <p className="landing-section-kicker">BUILDER STORIES</p>
            <h2 className="landing-section-title">
              Proof from people who <span className="text-accent-brand">show up.</span>
            </h2>
          </div>
        </BlurFade>
      </div>

      <div className="relative mt-10">
        <div className="logo-fade logo-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-28" />
        <div className="logo-fade logo-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-28" />
        <Marquee pauseOnHover className="[--duration:48s] [--gap:1rem]">
          {first.map((q) => (
            <QuoteCard key={q.name} {...q} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="mt-4 [--duration:52s] [--gap:1rem]">
          {second.map((q) => (
            <QuoteCard key={q.name} {...q} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
