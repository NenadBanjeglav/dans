import { AboutSection } from "@/components/home/about-section";
import { ApplicationsSection } from "@/components/home/applications-section";
import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { ContactSection } from "@/components/home/contact-section";
import { HeroSection } from "@/components/home/hero-section";
import { ProductsSection } from "@/components/home/products-section";
import { QualitySection } from "@/components/home/quality-section";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-text-body">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(circle_at_18%_10%,rgba(174,214,241,0.42),transparent_52%)]" />
      <main className="pb-[var(--section-space-default)]">
        <HeroSection />
        <ProductsSection />
        <ApplicationsSection />
        <CapabilitiesSection />
        <QualitySection />
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  );
}
