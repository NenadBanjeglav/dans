import { heroMedia, proofPoints } from "@/components/home/data";
import { PhotoTile } from "@/components/home/photo-tile";
import { Button } from "@/components/ui/button";
import { ProofChip } from "@/components/ui/proof-chip";
import { SectionHeader } from "@/components/ui/section-header";

export function HeroSection() {
  return (
    <section
      id="home"
      className="seam-motif seam-motif-left hero-fade-bottom relative isolate overflow-hidden border-y border-brand-200/80 bg-[linear-gradient(180deg,#eef6fd_0%,#e8f2fb_30%,#f6f8fa_100%)] [--seam-opacity:0.12]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(93,173,226,0.12),transparent_44%)]" />
      <div className="layout-wide flex min-h-[clamp(31rem,72svh,45rem)] items-start pt-[7rem] pb-10 md:pt-[7.75rem] md:pb-12">
        <div className="relative z-10 grid w-full items-start gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="self-center">
            <SectionHeader
              eyebrow="Industrial alternative to natural casings"
              title="Sewn casings that sell predictability, not guesswork"
              description="Replace natural-casing variability with predictable supply, hygienic inputs, and repeatable shape and process performance for dried and cooked regional specialties."
              className="max-w-2xl"
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg">Request RFQ</Button>
              <Button size="lg" variant="secondary">
                View Products
              </Button>
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {proofPoints.map((item) => (
                <ProofChip key={item}>{item}</ProofChip>
              ))}
            </ul>
          </div>

          <div className="relative">
            <PhotoTile
              src={heroMedia.main}
              alt="Large caliber sausage products in controlled production"
              badgeLabel="ISO & HACCP production"
              className="aspect-[4/3] lg:aspect-[5/4]"
              sizes="(min-width: 1280px) 36vw, (min-width: 768px) 48vw, 100vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
