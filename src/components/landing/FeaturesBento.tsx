import {
  BookOpen,
  Compass,
  Flame,
  ShieldCheck,
  Target,
  Trophy,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid'
import { BlurFade } from '@/components/ui/blur-fade'
import { ShineBorder } from '@/components/ui/shine-border'

const features = [
  {
    Icon: Flame,
    name: 'Six Houses',
    description:
      'Pick a Primary House — and optional Secondary — across Forge Masters, Scribes, Heralds, Artisans, Echoes, and Seers. Specialize without locking yourself in.',
    href: '/houses-guide',
    cta: 'Explore the Houses',
    badge: 'Core',
    className: 'feature-card--wide',
    background: (
      <div className="feature-card-pattern feature-card-pattern--houses" />
    ),
  },
  {
    Icon: Target,
    name: 'Missions',
    description:
      'Ship real work, submit proof, get reviewed, and earn XP plus Contribution Points for verified effort.',
    href: '/missions',
    cta: 'Browse missions',
    badge: 'Action',
    className: '',
    background: <div className="feature-card-pattern feature-card-pattern--missions" />,
  },
  {
    Icon: BookOpen,
    name: 'Academy',
    description:
      'Learning paths that feed missions and House craft — from digital skills to real-world Academy impact.',
    href: '/academy-mission',
    cta: 'Academy mission',
    badge: 'Learn',
    className: '',
    background: <div className="feature-card-pattern feature-card-pattern--academy" />,
  },
  {
    Icon: Trophy,
    name: 'Ascendancy',
    description:
      'Climb from Spartan through Vanguard, Gladiator, Strategos, Elder, and Champion with transparent progress.',
    href: '/ascendancy',
    cta: 'See the ladder',
    badge: 'Progress',
    className: '',
    background: <div className="feature-card-pattern feature-card-pattern--ranks" />,
  },
  {
    Icon: ShieldCheck,
    name: 'Stewardship',
    description:
      'Review submissions, mentor builders, and keep quality high with role-aware permissions.',
    href: '/spartan-system',
    cta: 'How roles work',
    badge: 'Ops',
    className: '',
    background: <div className="feature-card-pattern feature-card-pattern--steward" />,
  },
  {
    Icon: Compass,
    name: 'Events & Discovery',
    description:
      'Workshops, AMAs, and Explore for projects, services, and community resources — one surface to stay current.',
    href: '/events',
    cta: 'Discover more',
    badge: 'Live',
    className: 'feature-card--wide',
    background: <div className="feature-card-pattern feature-card-pattern--events" />,
  },
]

export default function FeaturesBento() {
  return (
    <section className="landing-section features-bento-section" id="features">
      <div className="landing-section-inner">
        <BlurFade delay={0.05} inView>
          <div className="landing-section-header features-header">
            <p className="landing-section-kicker">PLATFORM FEATURES</p>
            <h2 className="landing-section-title">
              Everything you need to <span className="text-accent-brand">become.</span>
            </h2>
            <p className="landing-section-copy">
              One identity across Houses, Academy, Missions, and Events — designed for builders who ship.
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView className="mt-10">
          <BentoGrid>
            {features.map((feature, i) => (
              <BlurFade key={feature.name} delay={0.06 + i * 0.04} inView className={feature.className || undefined}>
                <BentoCard {...feature} className={feature.className} />
              </BlurFade>
            ))}
          </BentoGrid>
        </BlurFade>

        <BlurFade delay={0.2} inView className="mt-8 flex justify-center">
          <div className="features-bottom-note relative overflow-hidden rounded-2xl border border-[#d5e0ef] landing-border bg-white landing-surface px-6 py-4 shadow-sm">
            <ShineBorder shineColor={['#1e5cb5', '#5b9dff', '#1e5cb5']} duration={12} borderWidth={1} />
            <p className="relative z-10 text-center text-sm leading-relaxed text-[#4a607c]">
              Prefer a guided start?{' '}
              <Link to="/getting-started" className="font-semibold text-[#1e5cb5] hover:underline">
                Read Getting Started
              </Link>{' '}
              or{' '}
              <Link to="/register" className="font-semibold text-[#1e5cb5] hover:underline">
                create your Spartan account
              </Link>
              .
            </p>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
