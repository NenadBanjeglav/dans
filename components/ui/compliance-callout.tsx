import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ComplianceCalloutProps = {
  title: string;
  body: string;
};

export function ComplianceCallout({ title, body }: ComplianceCalloutProps) {
  return (
    <aside className="surface-panel-muted p-6 md:p-8">
      <Badge tone="info">Quality and Documentation</Badge>
      <h3 className="mt-4 font-display text-3xl leading-tight text-text-strong">{title}</h3>
      <p className="mt-4 text-sm leading-6 text-text-body md:text-base">{body}</p>
      <p className="mt-5 rounded-lg border border-info-border bg-info-bg px-4 py-3 text-sm text-info-text">
        Supplier-provided material declarations are available on request.
      </p>
      <div className="mt-6">
        <Button variant="ghost">View Quality Documents</Button>
      </div>
    </aside>
  );
}
