import { BlurFade } from '@/components/ui/blur-fade'
import { Marquee } from '@/components/ui/marquee'
import { cn } from '@/lib/utils'

const PARTNERS = [
  'Forge Masters',
  'House Scribes',
  'Heralds',
  'Artisans',
  'Echoes',
  'Seers',
  'Academy Track',
  'Season 2',
  'Proof of Work',
  'Contribution Points',
]

function PartnerPill({ name }: { name: string }) {
  return (
    <div
      className={cn(
        'logo-pill flex h-11 items-center justify-center rounded-full border px-5',
        'text-[11px] font-semibold tracking-wide shadow-sm backdrop-blur',
      )}
    >
      {name}
    </div>
  )
}

export default function LogoCloud() {
  return (
    <section className="landing-section logo-cloud-section" aria-label="Arena disciplines">
      <BlurFade delay={0.05} inView>
        <p className="landing-section-kicker text-center">BUILT AROUND REAL CRAFT</p>
      </BlurFade>
      <div className="relative mt-5">
        <div className="logo-fade logo-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-24" />
        <div className="logo-fade logo-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-24" />
        <Marquee pauseOnHover className="[--duration:36s] [--gap:0.85rem]">
          {PARTNERS.map((name) => (
            <PartnerPill key={name} name={name} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="mt-2 [--duration:42s] [--gap:0.85rem]">
          {[...PARTNERS].reverse().map((name) => (
            <PartnerPill key={`r-${name}`} name={name} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
