import { useArena } from '../../app/arenaContext'
import ActivityShowcase from '../../components/landing/ActivityShowcase'
import CommunitySection from '../../components/landing/CommunitySection'
import FAQSection from '../../components/landing/FAQSection'
import FeaturesBento from '../../components/landing/FeaturesBento'
import FinalCTA from '../../components/landing/FinalCTA'
import HeroSection from '../../components/landing/HeroSection'
import HousesOrbit from '../../components/landing/HousesOrbit'
import HowItWorks from '../../components/landing/HowItWorks'
import LandingFooter from '../../components/landing/LandingFooter'
import LogoCloud from '../../components/landing/LogoCloud'
import Newsletter from '../../components/landing/Newsletter'
import OpportunityHighlights from '../../components/landing/OpportunityHighlights'
import StatsSection from '../../components/landing/StatsSection'
import Testimonials from '../../components/landing/Testimonials'

export default function LandingPage() {
  const { flash } = useArena()

  return (
    <div className="landing-page-rebuild">
      {/* Hero stays exactly as designed — do not restructure */}
      <HeroSection />

      <LogoCloud />
      <StatsSection />
      <FeaturesBento />
      <HowItWorks />
      <HousesOrbit />
      <OpportunityHighlights />
      <ActivityShowcase />
      <Testimonials />
      <CommunitySection />
      <FAQSection />
      <Newsletter flash={flash} />
      <FinalCTA />
      <LandingFooter />
    </div>
  )
}
