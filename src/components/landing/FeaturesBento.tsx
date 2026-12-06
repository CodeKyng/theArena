import {
  BookOpen,
  Flame,
  ShieldCheck,
  Sparkles,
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
      'Pick a Primary House (and optional Secondary) — Forge Masters, Scribes, Heralds, Artisans, Echoes, or Seers.',
    href: '/houses',
    cta: 'Explore Houses',
    className: 'lg:col-span-2',
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#1e5cb522,transparent_55%),linear-gradient(145deg,#f8fbff,#eef4fc)]" />
    ),
  },
  {
    Icon: Target,
    name: 'Missions',
    description: 'Ship real work, get reviewed, and earn XP + Contribution Points for verified Proof of Work.',
    href: '/missions',
    cta: 'Browse missions',
    className: 'lg:col-span-1',
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#1e5cb522,transparent_50%),#f7faff]" />
    ),
  },
  {
    Icon: BookOpen,
    name: 'Academy',
    description: 'Structured learning paths that feed directly into missions and House progression.',
    href: '/academy',
    cta: 'Start learning',
    className: 'lg:col-span-1',
    background: (
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#eef5ff,#fff)]" />
    ),
  },
  {
    Icon: Trophy,
    name: 'Leaderboards',
    description: 'Climb Ascendancy ranks from Spartan to Champion with transparent, opt-out-friendly rankings.',
    href: '/leaderboards',
    cta: 'View ranks',
    className: 'lg:col-span-1',
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#5b9dff22,transparent_50%),#fafbff]" />
    ),
  },
  {
    Icon: ShieldCheck,
    name: 'Stewardship',
    description: 'Review submissions, mentor builders, and keep quality high with role-aware permissions.',
    href: '/stewardship',
    cta: 'See stewardship',
    className: 'lg:col-span-1',
    background: (
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#f3f8ff,#fff)]" />
    ),
  },
  {
    Icon: Sparkles,
    name: 'Events & Discovery',
    description: 'Workshops, AMAs, and an Explore surface for projects, services, and community resources.',
    href: '/events',
    cta: 'Discover more',
    className: 'lg:col-span-2',
    background: (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,#1e5cb51a,transparent_45%),linear-gradient(120deg,#f9fbff,#eef3fa)]" />
    ),
  },
]

export default function FeaturesBento() {
  return (
    <section className="landing-section features-bento-section" id="features">
      <div className="landing-section-inner">
        <BlurFade delay={0.05} inView>
          <div className="landing-section-header">
            <p className="landing-section-kicker">PLATFORM FEATURES</p>
            <h2 className="landing-section-title">
              Everything you need to <span className="text-accent-brand">become.</span>
            </h2>
            <p className="landing-section-copy">
              One identity across Houses, Academy, Missions, and Events — designed for builders who ship.
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.12} inView className="mt-10">
          <BentoGrid className="auto-rows-[16rem] grid-cols-1 md:grid-cols-2 lg:auto-rows-[18rem] lg:grid-cols-3">
            {features.map((feature) => (
              <BentoCard key={feature.name} {...feature} />
            ))}
          </BentoGrid>
        </BlurFade>

        <BlurFade delay={0.18} inView className="mt-8 flex justify-center">
          <div className="relative overflow-hidden rounded-2xl border border-[#d5e0ef] bg-white px-6 py-4 shadow-sm">
            <ShineBorder shineColor={['#1e5cb5', '#1e5cb5', '#1e5cb5']} duration={12} borderWidth={1} />
            <p className="relative z-10 text-center text-sm text-[#4a607c]">
              Prefer a guided start?{' '}
              <Link to="/register" className="font-semibold text-[#1e5cb5] hover:text-[#1e5cb5]">
                Create your Spartan account
              </Link>{' '}
              and pick a House in under two minutes.
            </p>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
