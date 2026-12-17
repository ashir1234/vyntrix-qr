import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { qrPlatforms } from "@/lib/qr-platforms";
import { blogPosts } from "@/lib/blog";
import { isRedirectedPath, platformIsConsolidated } from "@/lib/cannibalization-redirects";
import { datesForPath, indexableGuides } from "@/lib/seo";

/** Stable lastmod for static/platform URLs (not build time). */
const STATIC_LAST_MODIFIED = new Date("2026-07-16");

/** Post-audit content refresh (UPC agency, GS1 cost title, scanners CTAs). */
const AUDIT_LAST_MODIFIED = new Date("2026-12-17");

/** Blog posts updated in the 2026-12-17 post-audit pass. */
const AUDIT_BLOG_SLUGS = new Set([
  "which-agency-issues-upc-codes-and-branded-qr-codes",
  "cost-to-switch-to-gs1-digital-link",
  "will-existing-scanners-read-2d-barcodes",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/studio`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${siteConfig.url}/gallery`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/guides`,
      lastModified: new Date(datesForPath("/guides").dateModified),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: AUDIT_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/qr-code-for`,
      lastModified: new Date(datesForPath("/qr-code-for").dateModified),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/pricing`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: new Date(datesForPath("/about").dateModified),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/privacy`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/terms`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/how-we-test`,
      lastModified: new Date(datesForPath("/how-we-test").dateModified),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/authors/ashir`,
      lastModified: new Date(datesForPath("/authors/ashir").dateModified),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/site-map`,
      lastModified: new Date(datesForPath("/site-map").dateModified),
      changeFrequency: "weekly",
      priority: 0.4,
    },
  ];

  // lastModified is that page's dateModified. It is not the deploy date.
  const guideRoutes: MetadataRoute.Sitemap = indexableGuides().map((g) => ({
    url: `${siteConfig.url}/guides/${g.slug}`,
    lastModified: new Date(datesForPath(`/guides/${g.slug}`).dateModified),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts
    .filter((p) => !isRedirectedPath(`/blog/${p.slug}`))
    .map((p) => ({
      url: `${siteConfig.url}/blog/${p.slug}`,
      lastModified: AUDIT_BLOG_SLUGS.has(p.slug)
        ? AUDIT_LAST_MODIFIED
        : new Date(datesForPath(`/blog/${p.slug}`).dateModified),
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  const platformRoutes: MetadataRoute.Sitemap = qrPlatforms
    .filter((p) => !platformIsConsolidated(p.slug))
    .map((p) => ({
      url: `${siteConfig.url}/qr-code-for/${p.slug}`,
      lastModified: new Date(datesForPath(`/qr-code-for/${p.slug}`).dateModified),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...staticRoutes, ...guideRoutes, ...blogRoutes, ...platformRoutes];
}
