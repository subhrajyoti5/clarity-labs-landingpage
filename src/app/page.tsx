import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { NetworkStrip } from "@/components/NetworkStrip";
import { HowItWorks } from "@/components/HowItWorks";
import { ProcessSection } from "@/components/ProcessSection";
import { LabNetworkSection } from "@/components/LabNetworkSection";
import { TrustPrivacySection } from "@/components/TrustPrivacySection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <NetworkStrip />
        <HowItWorks />
        <ProcessSection />
        <LabNetworkSection />
        <TrustPrivacySection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
