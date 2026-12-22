import { CtaDisclaimerSection } from '../components/home/CtaDisclaimerSection';
import { FaqSection } from '../components/home/FaqSection';
import { HeroSection } from '../components/home/HeroSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { PhysicianSpotlightSection } from '../components/home/PhysicianSpotlightSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { SpecializedFocusSection } from '../components/home/SpecializedFocusSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { WellnessMatcherSection } from '../components/home/WellnessMatcherSection';
import { WhyChooseSection } from '../components/home/WhyChooseSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <SpecializedFocusSection />
      <WellnessMatcherSection />
      <WhyChooseSection />
      <PhysicianSpotlightSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaDisclaimerSection />
    </>
  );
}
