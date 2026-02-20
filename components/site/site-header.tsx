"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";

const navItems = [
  { label: "Products", href: "#products" },
  { label: "Applications", href: "#applications" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Quality", href: "#quality" },
  { label: "About", href: "#about" },
  { label: "Contact / RFQ", href: "#contact" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-2 md:px-6 md:pt-2.5">
      <div className="mx-auto w-full max-w-[90rem]">
        <div className="rounded-2xl border border-brand-200/90 bg-white/90 backdrop-blur-md shadow-[0_20px_44px_-30px_rgba(15,23,42,0.45)]">
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                D
              </span>
              <span className="font-display text-2xl leading-none text-text-strong">DANS</span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-text-body transition-colors hover:bg-brand-50 hover:text-brand-900"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href="#contact"
                className="inline-flex h-10 min-w-36 items-center justify-center rounded-full border border-transparent bg-primary px-5 text-sm font-semibold transition-colors hover:bg-primary-hover active:bg-primary-active"
                style={{ color: "#ffffff" }}
              >
                Request RFQ
              </a>
            </div>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-brand-50 text-brand-900 lg:hidden"
            >
              <span className="sr-only">Toggle menu</span>
              <span className="text-xl leading-none">{mobileOpen ? "x" : "+"}</span>
            </button>
          </div>

          <div
            className={cn(
              "grid overflow-hidden transition-all duration-300 lg:hidden",
              mobileOpen ? "grid-rows-[1fr] border-t border-brand-200/80" : "grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden" id="mobile-nav">
              <nav className="flex flex-col gap-1 px-4 py-4">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-text-body transition-colors hover:bg-brand-50 hover:text-brand-900"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2">
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-11 w-full items-center justify-center rounded-full border border-transparent bg-primary px-5 text-sm font-semibold transition-colors hover:bg-primary-hover active:bg-primary-active"
                    style={{ color: "#ffffff" }}
                  >
                    Request RFQ
                  </a>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
