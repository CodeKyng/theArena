import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { BlurFade } from '@/components/ui/blur-fade'

const FAQS = [
  {
    q: 'What is The Arena?',
    a: 'A community platform for becoming — combining Houses (craft communities), Academy (learning), Missions (verified work), Events, and progression into one identity.',
  },
  {
    q: 'Do I need Web3 experience to join?',
    a: 'No. Start as a Spartan, explore Houses, and take beginner-friendly Academy tracks and missions. Craft depth matters more than prior credentials.',
  },
  {
    q: 'How do XP and Contribution Points work?',
    a: 'Complete missions and get steward-approved submissions. XP drives Ascendancy ranks; Contribution Points reflect verified impact across Houses and seasons.',
  },
  {
    q: 'What are the Six Houses?',
    a: 'Scribes, Heralds, Artisans, Echoes, Forge Masters, and Seers — each focused on a craft lane with stewards, missions, and culture.',
  },
  {
    q: 'Is this the full production product?',
    a: 'You are viewing a high-fidelity functional prototype in demo mode. Data is local to your browser session so you can explore freely.',
  },
  {
    q: 'Can organisations participate?',
    a: 'When the organisations flag is enabled, you can represent a project, team, brand, or community initiative under your existing member account.',
  },
]

export default function FAQSection() {
  return (
    <section className="landing-section faq-section" id="faq">
      <div className="landing-section-inner grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <BlurFade delay={0.05} inView>
          <p className="landing-section-kicker">FAQ</p>
          <h2 className="landing-section-title">
            Answers before you <span className="text-accent-brand">step in.</span>
          </h2>
          <p className="landing-section-copy mt-4 max-w-md">
            Still unsure? Enter as a guest, explore missions and Houses, then create an account when you are ready to ship.
          </p>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <Accordion type="single" collapsible className="rounded-2xl border border-[#d7e2f1] bg-white px-5 shadow-sm">
            {FAQS.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-[15px] font-semibold text-[#173252] hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-[#5f738f]">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </BlurFade>
      </div>
    </section>
  )
}
