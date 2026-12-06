import { HelpCircle, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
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
      <div className="landing-section-inner faq-layout">
        <BlurFade delay={0.05} inView className="faq-intro">
          <p className="landing-section-kicker">FAQ</p>
          <h2 className="landing-section-title">
            Answers before you <span className="text-accent-brand">step in.</span>
          </h2>
          <p className="landing-section-copy mt-4 max-w-md">
            Still unsure? Enter as a guest, explore missions and Houses, then create an account when you are ready to ship.
          </p>
          <div className="faq-intro-card">
            <span className="faq-intro-icon" aria-hidden="true">
              <HelpCircle size={20} strokeWidth={1.8} />
            </span>
            <div>
              <strong>Need more detail?</strong>
              <p>
                Read the{' '}
                <Link to="/getting-started">Getting Started</Link> guide or{' '}
                <Link to="/about">About The Arena</Link>.
              </p>
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={0.1} inView className="faq-panel-wrap">
          <div className="faq-panel">
            <div className="faq-panel-head">
              <MessageCircle size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Common questions</span>
            </div>
            <Accordion type="single" collapsible className="faq-accordion" defaultValue="item-0">
              {FAQS.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`} className="faq-item">
                  <AccordionTrigger className="faq-trigger">
                    <span className="faq-q-index" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="faq-q-text">{item.q}</span>
                  </AccordionTrigger>
                  <AccordionContent className="faq-answer">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </BlurFade>
      </div>
    </section>
  )
}
