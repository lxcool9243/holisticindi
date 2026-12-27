import { CtaDisclaimerSection } from '../components/home/CtaDisclaimerSection';
import { DiseaseCategoriesSection } from '../components/home/DiseaseCategoriesSection';
import { FaqSection } from '../components/home/FaqSection';
import { HeroSection } from '../components/home/HeroSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { PhysicianSpotlightSection } from '../components/home/PhysicianSpotlightSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { WellnessMatcherSection } from '../components/home/WellnessMatcherSection';
import { WhyChooseSection } from '../components/home/WhyChooseSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <DiseaseCategoriesSection />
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
