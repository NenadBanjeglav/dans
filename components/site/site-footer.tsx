import Link from "next/link";

const quickLinks = [
  { label: "Products", href: "/#products" },
  { label: "Applications", href: "/#applications" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Quality", href: "/#quality" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-brand-200/80 bg-[linear-gradient(180deg,#eef4fa_0%,#f6f8fa_42%)]">
      <div className="layout-wide py-12 md:py-14">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <section>
            <div className="inline-flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                D
              </span>
              <span className="font-display text-2xl leading-none text-text-strong">DANS</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-text-body">
              Sewn artificial casings for dried and cooked regional specialties. Built for
              industrial predictability, hygiene, and process consistency.
            </p>
            <p className="mt-4 text-sm font-medium text-text-strong">Founded 1993 · Novi Sad, Serbia</p>
            <p className="mt-2 text-sm leading-6 text-text-body">Export-ready for EU and USA programs.</p>
          </section>

          <section>
            <h3 className="font-display text-xl text-text-strong">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-text-body">
              <li>
                <a href="mailto:sales@dans.example">sales@dans.example</a>
              </li>
              <li>
                <a href="tel:+38121123456">+381 21 123 456</a>
              </li>
              <li>
                <span>Novi Sad, Serbia</span>
              </li>
            </ul>
            <Link
              href="/#contact"
              className="mt-4 inline-flex h-10 items-center justify-center rounded-full border border-transparent bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover active:bg-primary-active"
              style={{ color: "#ffffff" }}
            >
              Request RFQ
            </Link>
          </section>

          <section>
            <h3 className="font-display text-xl text-text-strong">Navigate</h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-text-body">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-display text-xl text-text-strong">Quality</h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-text-body">
              <li>ISO certificate available</li>
              <li>HACCP certificate available</li>
              <li>Traceability support for audits</li>
            </ul>
            <p className="mt-4 rounded-lg border border-info-border bg-info-bg px-3 py-2 text-xs leading-5 text-info-text">
              Supplier-provided material declarations are available on request.
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-brand-200/80 pt-5 text-xs leading-6 text-text-muted md:flex-row md:items-center md:justify-between">
          <p>{year} DANS. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/#">Privacy</Link>
            <Link href="/#">Terms</Link>
            <span>Placeholder imagery by Pexels for concept preview.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
