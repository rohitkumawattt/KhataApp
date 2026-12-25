import { PublicLayout } from '../components/landing/PublicLayout';
import { HeroSection } from '../components/landing/HeroSection';
import { ProblemSection } from '../components/landing/ProblemSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { BenefitsSection } from '../components/landing/BenefitsSection';
import { FaqSection } from '../components/landing/FaqSection';

export const LandingPage = () => {
  return (
    <PublicLayout
      title="Personal Money & Ledger App"
      description="Track money you give and receive, manage person accounts, and sync records across Web and Android."
    >
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <BenefitsSection />
      {/* <TestimonialsSection /> */}
      {/* <PricingSection /> */}
      <FaqSection />
    </PublicLayout>
  );
};

export default LandingPage;
