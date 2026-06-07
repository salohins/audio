import { ContactSection } from "@/components/landing/contact-section";
import { FAQSection } from "@/components/landing/faq-section";
import { FinalCTASection } from "@/components/landing/final-cta-section";
import { FitSection } from "@/components/landing/fit-section";
import { Footer } from "@/components/landing/footer";
import { FunnelSection } from "@/components/landing/funnel-section";
import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { IncludedSection } from "@/components/landing/included-section";
import { LandingPageMockupSection } from "@/components/landing/landing-page-mockup-section";
import { LeadSystemSection } from "@/components/landing/lead-system-section";
import { OpportunitySection } from "@/components/landing/opportunity-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { ProcessSection } from "@/components/landing/process-section";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <OpportunitySection />
        <LeadSystemSection />
        <IncludedSection />
        <FitSection />
        <FunnelSection />
        <LandingPageMockupSection />
        <PricingSection />
        <ProcessSection />
        <FAQSection />
        <FinalCTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
