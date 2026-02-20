import { applicationCards } from "@/components/home/data";
import { PhotoTile } from "@/components/home/photo-tile";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";

export function ApplicationsSection() {
  return (
    <section id="applications" className="section-space-tight">
      <div className="layout-shell">
        <SectionHeader
          eyebrow="Application Coverage"
          title="Category-first view for buyer confidence"
          description="Every application page maps directly to sewn casing recommendations by process behavior, permeability, and caliber expectations."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {applicationCards.map((application) => (
            <article
              key={application.title}
              className="group overflow-hidden rounded-[1.2rem] border border-border bg-surface shadow-[0_20px_52px_-36px_rgba(15,23,42,0.36)]"
            >
              <PhotoTile
                src={application.image}
                alt={application.title}
                className="aspect-[4/3] rounded-none border-none shadow-none"
                sizes="(min-width: 1280px) 26vw, (min-width: 640px) 42vw, 100vw"
              />
              <div className="space-y-3 p-5">
                <Badge tone="neutral" className="bg-surface-muted">
                  {application.process}
                </Badge>
                <h3 className="font-display text-2xl leading-tight text-text-strong">
                  {application.title}
                </h3>
                <p className="text-sm leading-6 text-text-body">
                  {application.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
