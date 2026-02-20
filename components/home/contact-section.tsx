import { CtaBand } from "@/components/ui/cta-band";

export function ContactSection() {
  return (
    <section id="contact" className="pt-4 pb-[var(--section-space-tight)]">
      <div className="layout-shell">
        <CtaBand
          title="Plan stable production with sewn casings"
          body="Tell us your product type, process, and caliber range. We will propose a sewn casing solution aligned to drying or cooking needs, with lot consistency and documentation readiness."
          primaryLabel="Request RFQ"
          secondaryLabel="View Products"
        />
      </div>
    </section>
  );
}
