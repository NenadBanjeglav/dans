import {
  buyerBenefits,
  collaborationSteps,
  heroMedia,
} from "@/components/home/data";
import { PhotoTile } from "@/components/home/photo-tile";
import { SplitLayout } from "@/components/ui/split-layout";

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section-space-tight">
      <div className="layout-shell">
        <SplitLayout
          lead={
            <article className="surface-panel p-6 md:p-8">
              <h2 className="font-display text-3xl leading-tight text-text-strong md:text-4xl">
                Why procurement and QA teams approve faster
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-text-body md:text-base">
                {buyerBenefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-700"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <ol className="mt-7 space-y-4 rounded-2xl border border-brand-200 bg-brand-50/70 p-4 text-sm leading-6 text-brand-900 md:text-base">
                {collaborationSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-700 text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </article>
          }
          aside={
            <PhotoTile
              src={heroMedia.process}
              alt="Hands crafting sausage casing"
              caption="Technical collaboration starts with process context"
              className="aspect-[4/5]"
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 40vw, 100vw"
            />
          }
        />
      </div>
    </section>
  );
}
