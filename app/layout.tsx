import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "SIPWise – SIP Calculator & Guide", template: "%s | SIPWise" },
  description:
    "Calculate SIP and lumpsum returns, and learn how Systematic Investment Plans work: definitions, charts, types, benefits and FAQs.",
  // Each page's own title and description are filled in automatically.
  openGraph: { type: "website", siteName: "SIPWise", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  // Proves site ownership to Google Search Console. Keep it, or the site becomes unverified.
  verification: { google: "DimN89gT7T-cp2-lGW33OSM0h4owJz8dHGSxuC5iiBM" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
