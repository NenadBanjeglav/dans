import { heroMedia } from "@/components/home/data";
import { PhotoTile } from "@/components/home/photo-tile";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";

export function ProductsSection() {
  return (
    <section id="products" className="section-space-tight">
      <div className="layout-shell">
        <SectionHeader
          eyebrow="Product Families"
          title="Collagen and fibrous sewn casing systems"
          description="Start category-first, then tune by permeability, caliber range, printing, and process requirements."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="surface-panel overflow-hidden p-0">
            <PhotoTile
              src={heroMedia.top}
              alt="Collagen casing production"
              className="aspect-[16/10] rounded-none border-none shadow-none"
              sizes="(min-width: 1024px) 34vw, 100vw"
            />
            <div className="p-5 md:p-6">
              <Badge>Collagen</Badge>
              <h3 className="mt-3 font-display text-3xl leading-tight text-text-strong">
                Permeable and non-permeable options
              </h3>
              <p className="mt-3 text-sm leading-6 text-text-body md:text-base">
                Flexible for dry-cured, semi-dry, and cooked workflows with
                industrially consistent inputs.
              </p>
            </div>
          </article>

          <article className="surface-panel overflow-hidden p-0">
            <PhotoTile
              src={heroMedia.main}
              alt="Fibrous casing and formed products"
              className="aspect-[16/10] rounded-none border-none shadow-none"
              sizes="(min-width: 1024px) 34vw, 100vw"
            />
            <div className="p-5 md:p-6">
              <Badge>Fibrous</Badge>
              <h3 className="mt-3 font-display text-3xl leading-tight text-text-strong">
                High-caliber stability and shape control
              </h3>
              <p className="mt-3 text-sm leading-6 text-text-body md:text-base">
                Suitable where log profile, handling strength, and slicing
                uniformity are critical.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
