import HeroSection from '@/components/HeroSection'
import AboutUsSection from '@/components/AboutUsSection'
import NectraFoundationSection from '@/components/NectraFoundationSection'
import InteractiveServicesSection from '@/components/InteractiveServicesSection'
import ServicesSection from '@/components/ServicesSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import PricingSection from '@/components/PricingSection'
import UnifiedGradientWrapper from '@/components/UnifiedGradientWrapper'

export default function Home() {
  return (
    <main>
      <UnifiedGradientWrapper>
        <HeroSection noBg={true} />
        <AboutUsSection noBg={true} />
      </UnifiedGradientWrapper>

      <NectraFoundationSection />
      <InteractiveServicesSection />
      <WhyChooseUs />
      <ServicesSection />
      <PricingSection />
    </main>
  )
}