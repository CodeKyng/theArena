import { CheckCircle2, MessageSquare, Rocket, Trophy } from 'lucide-react'
import { AnimatedList } from '@/components/ui/animated-list'
import { BlurFade } from '@/components/ui/blur-fade'
import { cn } from '@/lib/utils'

const ITEMS = [
  {
    icon: Rocket,
    title: 'Mission submitted',
    body: 'Maya · Accessibility colour tokens · under review',
    tone: 'bg-[#e8f0fb] landing-soft text-[#1e5cb5]',
  },
  {
    icon: CheckCircle2,
    title: 'Proof of Work verified',
    body: 'Soren · +120 XP · +40 CP · Forge Masters',
    tone: 'activity-tone',
  },
  {
    icon: Trophy,
    title: 'Ascendancy rank up',
    body: 'Alex · Spartan → Vanguard',
    tone: 'activity-tone',
  },
  {
    icon: MessageSquare,
    title: 'House discussion',
    body: 'Heralds · Workshop recap for Season 2 openers',
    tone: 'bg-[#e8f0fb] landing-soft text-[#1e5cb5]',
  },
  {
    icon: Rocket,
    title: 'New mission live',
    body: 'Artisans · Light-mode infographic system',
    tone: 'activity-tone',
  },
]

function ActivityRow({
  icon: Icon,
  title,
  body,
  tone,
}: (typeof ITEMS)[number]) {
  return (
    <div
      className={cn(
        'flex w-full items-start gap-3 rounded-2xl border border-[#d7e2f1] landing-border bg-white landing-surface/95 p-4 shadow-[0_8px_24px_rgba(22,55,100,0.06)] backdrop-blur',
      )}
    >
      <span className={cn('mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', tone)}>
        <Icon size={17} strokeWidth={1.9} />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-[#173252] landing-ink">{title}</p>
        <p className="mt-0.5 truncate text-xs text-[#6b7f98]">{body}</p>
      </div>
    </div>
  )
}

export default function ActivityShowcase() {
  return (
    <section className="landing-section activity-showcase-section">
      <div className="landing-section-inner grid items-center gap-12 lg:grid-cols-2">
        <BlurFade delay={0.05} inView>
          <p className="landing-section-kicker">LIVE ACTIVITY</p>
          <h2 className="landing-section-title">
            The Arena never sits <span className="text-accent-brand">still.</span>
          </h2>
          <p className="landing-section-copy mt-4 max-w-md">
            Submissions, reviews, rank-ups, and House conversations stream through the Activity feed — so progress is visible, not hidden in DMs.
          </p>
          <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
            {[
              ['Verified work', 'Steward-reviewed submissions'],
              ['Transparent XP', 'Ranks you can audit'],
              ['House signal', 'Craft communities in motion'],
              ['Season cadence', '90-day focused cycles'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-[#d7e2f1] landing-border bg-white landing-surface p-4">
                <p className="text-sm font-semibold text-[#173252] landing-ink">{t}</p>
                <p className="mt-1 text-xs text-[#6b7f98]">{d}</p>
              </div>
            ))}
          </div>
        </BlurFade>

        <BlurFade delay={0.12} inView>
          <div className="relative mx-auto h-[420px] max-w-md overflow-hidden rounded-3xl border border-[#d5e0ef] landing-border bg-gradient-to-b from-[#eef4fc] to-white p-5 shadow-[0_20px_50px_rgba(22,55,100,0.08)]">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-white to-transparent" />
            <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-[#7a90ab]">ACTIVITY · DEMO STREAM</p>
            <AnimatedList delay={1600} className="h-full items-stretch gap-3 overflow-hidden">
              {ITEMS.map((item) => (
                <ActivityRow key={item.title + item.body} {...item} />
              ))}
            </AnimatedList>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
