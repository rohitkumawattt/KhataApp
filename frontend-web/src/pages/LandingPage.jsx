import { PublicLayout } from '../components/landing/PublicLayout';
import { HeroSection } from '../components/landing/HeroSection';
import { ProblemSection } from '../components/landing/ProblemSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { BenefitsSection } from '../components/landing/BenefitsSection';
import { FaqSection } from '../components/landing/FaqSection';

export const LandingPage = () => {
  return (
    <PublicLayout
      title="Khata - Personal Money Ledger & Password vault App"
      description="Know who owes you, and whom you owe — plus keep your passwords locked."
    >
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <BenefitsSection />
      <FaqSection />
    </PublicLayout>
  );
};

export default LandingPage;
