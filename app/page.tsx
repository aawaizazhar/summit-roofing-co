import { getFaqPageJsonLd } from '@/lib/seo';
import AnatomySection from '@/components/sections/AnatomySection';
import AreasSection from '@/components/sections/AreasSection';
import CraftSection from '@/components/sections/CraftSection';
import CtaSection from '@/components/sections/CtaSection';
import FaqSection from '@/components/sections/FaqSection';
import HeroSection from '@/components/sections/HeroSection';
import MaterialsSection from '@/components/sections/MaterialsSection';
import OwnerNoteSection from '@/components/sections/OwnerNoteSection';
import PricingSection from '@/components/sections/PricingSection';
import ProcessSection from '@/components/sections/ProcessSection';
import ProofSection from '@/components/sections/ProofSection';
import RibbonSection from '@/components/sections/RibbonSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WorkSection from '@/components/sections/WorkSection';
import { ChalkDivider } from '@/components/ui/SummitIcons';

export default function HomePage() {
  const faqJsonLd = getFaqPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      <RibbonSection />
      <CraftSection />
      <ProofSection />
      <ChalkDivider />
      <AnatomySection />
      <ServicesSection />
      <WorkSection />
      <ChalkDivider flip />
      <ProcessSection />
      <MaterialsSection />
      <PricingSection />
      <AreasSection />
      <ChalkDivider />
      <FaqSection />
      <CtaSection />
      <OwnerNoteSection />
    </>
  );
}
