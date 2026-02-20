import { Badge } from "@/components/ui/badge";

export function AboutSection() {
  return (
    <section id="about" className="section-space-tight">
      <div className="layout-shell">
        <article className="surface-panel seam-motif relative overflow-hidden p-6 md:p-8">
          <div className="relative z-10 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <Badge>About DANS</Badge>
              <h2 className="mt-4 font-display text-4xl leading-tight text-text-strong">
                Novi Sad manufacturer since 1993
              </h2>
            </div>
            <p className="text-sm leading-7 text-text-body md:text-base">
              DANS serves regional specialty producers across EU and
              USA-oriented programs with sewn casing systems designed for
              industrial reliability, documentation readiness, and long-term
              supply planning.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
