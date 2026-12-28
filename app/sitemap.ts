import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Add new pages here so search engines can find them.
const PATHS = ["/", "/step-up-sip-calculator/", "/lumpsum-calculator/", "/learn/", "/glossary/", "/faq/"]; // trailing slashes match next.config.ts

// Written to a plain file at build time (static export)
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
