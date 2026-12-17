import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { qrPlatforms } from "@/lib/qr-platforms";
import { blogPosts } from "@/lib/blog";
import { isRedirectedPath, platformIsConsolidated } from "@/lib/cannibalization-redirects";
import { GUIDE_MODIFIED, indexableGuides } from "@/lib/seo";

/** Stable lastmod for static/platform URLs (not build time). */
const STATIC_LAST_MODIFIED = new Date("2026-07-16");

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
      lastModified: new Date("2026-12-16"), // facebook + pdf guides left this index
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: new Date("2026-12-16"), // facebook + pdf how-tos kept here
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteConfig.url}/qr-code-for`,
      lastModified: new Date("2026-11-25"), // removed platforms that redirect to guides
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
      lastModified: new Date(GUIDE_MODIFIED),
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
      lastModified: new Date(GUIDE_MODIFIED),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/authors/ashir`,
      lastModified: new Date(GUIDE_MODIFIED),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/site-map`,
      lastModified: new Date(GUIDE_MODIFIED),
      changeFrequency: "weekly",
      priority: 0.4,
    },
  ];

  // Every indexable guide lost filler sections and gained a byline on 2026-12-17.
  const guideRoutes: MetadataRoute.Sitemap = indexableGuides().map((g) => ({
    url: `${siteConfig.url}/guides/${g.slug}`,
    lastModified: new Date(GUIDE_MODIFIED),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Kept blog posts only (competing how-tos redirect to guides and are omitted).
  // Includes: how-to-make-telegram-qr-code, how-to-make-venmo-qr-code,
  // how-to-make-zoom-meeting-qr-code, how-to-make-phone-number-qr-code,
  // how-to-make-sms-qr-code, how-to-make-qr-code-for-waze-location,
  // which-agency-issues-upc-codes-and-branded-qr-codes,
  // how-to-make-qr-code-for-google-maps-location, how-to-create-qr-code-for-website,
  // quishing-fake-qr-code-scams, gs1-sunrise-2027-qr-codes-packaging,
  // qr-codes-with-logo-more-scans, qr-code-met-logo-maken, qr-code-logo-design-best-practices,
  // error-correction-logos-pretty-qr-fail, print-qr-codes-that-scan, static-vs-dynamic-qr-cost,
  // static-qr-privacy-in-the-browser, small-business-qr-playbook, finish-the-qr-workflow.
  const blogRoutes: MetadataRoute.Sitemap = blogPosts
    .filter((p) => !isRedirectedPath(`/blog/${p.slug}`))
    .map((p) => ({
    url: `${siteConfig.url}/blog/${p.slug}`,
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const explicitKeptBlogPosts: MetadataRoute.Sitemap = [
    {
      url: `${siteConfig.url}/blog/how-to-make-telegram-qr-code`,
      lastModified: new Date("2026-12-11"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-make-venmo-qr-code`,
      lastModified: new Date("2026-12-09"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-make-zoom-meeting-qr-code`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-make-phone-number-qr-code`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-make-sms-qr-code`,
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/festival-qr-code`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-make-email-qr-code`,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-make-paypal-qr-code`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-make-qr-code-for-waze-location`,
      lastModified: new Date("2026-11-25"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/which-agency-issues-upc-codes-and-branded-qr-codes`,
      lastModified: new Date("2026-11-24"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-make-qr-code-for-google-maps-location`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/how-to-create-qr-code-for-website`,
      lastModified: new Date("2026-11-18"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/quishing-fake-qr-code-scams`,
      lastModified: new Date("2026-11-03"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/gs1-sunrise-2027-qr-codes-packaging`,
      lastModified: new Date("2026-10-30"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${siteConfig.url}/blog/qr-codes-with-logo-more-scans`,
      lastModified: new Date("2026-10-27"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  const allBlogRoutes = [
    ...explicitKeptBlogPosts,
    ...blogRoutes.filter(
      (r) => !explicitKeptBlogPosts.some((e) => e.url === r.url)
    ),
  ].map((route) => {
    const slug = route.url.split("/blog/")[1];
    const post = blogPosts.find((p) => p.slug === slug);
    return post?.updated
      ? { ...route, lastModified: new Date(post.updated) }
      : route;
  });

  // Common-mistakes lists were removed from these pages on 2026-12-17.
  const platformRoutes: MetadataRoute.Sitemap = qrPlatforms
    .filter((p) => !platformIsConsolidated(p.slug))
    .map((p) => ({
      url: `${siteConfig.url}/qr-code-for/${p.slug}`,
      lastModified: new Date(GUIDE_MODIFIED),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...staticRoutes, ...guideRoutes, ...allBlogRoutes, ...platformRoutes];
}
