import { Button } from "@/components/ui/button";

type CtaBandProps = {
  title: string;
  body: string;
  primaryLabel: string;
  secondaryLabel?: string;
};

export function CtaBand({ title, body, primaryLabel, secondaryLabel }: CtaBandProps) {
  return (
    <section className="surface-panel seam-motif relative overflow-hidden p-8 md:p-12">
      <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl leading-tight text-text-strong md:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-text-body">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="lg">{primaryLabel}</Button>
          {secondaryLabel ? (
            <Button size="lg" variant="secondary">
              {secondaryLabel}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
