/**
 * Public address of the site, used for canonical URLs, the sitemap and share previews.
 * Netlify provides the site's main address as URL (the custom domain, once one is set).
 * Set NEXT_PUBLIC_SITE_URL to override it. Read at build time: redeploy after changing it.
 */
const netlify = process.env.NETLIFY === "true" ? process.env.URL : undefined;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || netlify || "http://localhost:3000").replace(/\/+$/, "");
