import { ComplianceCallout } from "@/components/ui/compliance-callout";

export function QualitySection() {
  return (
    <section id="quality" className="section-space-tight pt-2">
      <div className="layout-shell">
        <ComplianceCallout
          title="Compliance-ready documentation for export programs"
          body="ISO and HACCP assets are easy to access for buyer reviews. Our process supports traceability expectations for QA-sensitive industrial environments."
        />
      </div>
    </section>
  );
}
