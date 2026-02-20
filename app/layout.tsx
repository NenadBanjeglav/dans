import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/site-footer";
import { Barlow_Condensed, IBM_Plex_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import "./globals.css";

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-brand-display",
  fallback: ["Arial Narrow", "Franklin Gothic Medium", "Segoe UI", "sans-serif"],
});

const bodyFont = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-brand-ui",
  fallback: ["Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "DANS | Sewn Casings",
  description:
    "Sewn casings for regional specialties at industrial scale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} antialiased`}>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
