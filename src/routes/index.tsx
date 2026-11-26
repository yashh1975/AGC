import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { GoldJourney } from "@/components/site/GoldJourney";
import { BrandIntro, Services, TrustBar } from "@/components/site/sections-a";
import { HowItWorks, Valuation, XRFTesting } from "@/components/site/sections-b";
import {
  MobileService,
  PledgedGold,
  RepledgeGold,
  ServiceAreas,
  WhyUs,
  YearsExperience,
} from "@/components/site/sections-c";
import {
  FAQ,
  Footer,
  QuoteAndContact,
  Testimonials,
  WhatsAppFloat,
} from "@/components/site/sections-d";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background">
      <GoldJourney />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TrustBar />
        <BrandIntro />
        <Services />
        <HowItWorks />
        <XRFTesting />
        <Valuation />
        <PledgedGold />
        <RepledgeGold />
        <MobileService />
        <ServiceAreas />
        <WhyUs />
        <YearsExperience />
        <Testimonials />
        <FAQ />
        <QuoteAndContact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <WhatsAppFloat />
    </div>
  );
}
