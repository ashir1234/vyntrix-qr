/**
 * Permanent consolidations for keyword cannibalization.
 * /qr-code-for/[platform] pages with a relatedGuideSlug → /guides/<slug>
 * Competing how-to blog posts → matching /guides/<slug>
 */
export const platformGuideRedirects: { source: string; destination: string }[] =
  [
    { source: "/qr-code-for/spotify", destination: "/guides/qr-code-for-spotify" },
    {
      source: "/qr-code-for/facebook",
      destination: "/blog/how-to-make-qr-code-for-facebook-page",
    },
    { source: "/qr-code-for/linkedin", destination: "/guides/qr-code-for-linkedin" },
    { source: "/qr-code-for/tiktok", destination: "/guides/qr-code-for-tiktok" },
    { source: "/qr-code-for/google-form", destination: "/guides/qr-code-for-google-form" },
    {
      source: "/qr-code-for/app-store",
      destination: "/guides/qr-code-for-app-download",
    },
    {
      source: "/qr-code-for/email-signature",
      destination: "/guides/qr-code-for-email-signature",
    },
    {
      source: "/qr-code-for/real-estate",
      destination: "/guides/qr-code-for-real-estate",
    },
    {
      source: "/qr-code-for/product-packaging",
      destination: "/guides/qr-code-for-product-packaging",
    },
    { source: "/qr-code-for/resume", destination: "/guides/qr-code-for-resume" },
    {
      source: "/qr-code-for/menu-board",
      destination: "/guides/qr-code-for-restaurant-menu",
    },
    {
      source: "/qr-code-for/google-business",
      destination: "/guides/qr-code-for-google-reviews",
    },
    {
      source: "/qr-code-for/eventbrite",
      destination: "/guides/qr-code-for-event-tickets",
    },
    {
      source: "/qr-code-for/pdf-menu",
      destination: "/blog/how-to-make-qr-code-for-pdf",
    },
    { source: "/qr-code-for/wifi-guest", destination: "/guides/wifi-qr-code" },
  ];

/**
 * Platform pages that redirect to blog posts (not guides).
 * These have deeper how-to content in the blog rather than a /guides article.
 */
export const platformBlogRedirects: { source: string; destination: string }[] =
  [
    {
      source: "/qr-code-for/google-maps",
      destination: "/blog/how-to-make-qr-code-for-google-maps-location",
    },
    {
      source: "/qr-code-for/zoom",
      destination: "/blog/how-to-make-zoom-meeting-qr-code",
    },
    {
      source: "/qr-code-for/telegram",
      destination: "/blog/how-to-make-telegram-qr-code",
    },
  ];

/** Blog posts that targeted the same primary query as an existing guide. */
export const blogGuideRedirects: { source: string; destination: string }[] = [
  {
    source: "/blog/linkedin-qr-code-guide",
    destination: "/guides/qr-code-for-linkedin",
  },
  {
    source: "/blog/youtube-qr-code-guide",
    destination: "/guides/qr-code-for-youtube",
  },
  {
    source: "/blog/qr-code-with-logo-guide",
    destination: "/guides/qr-code-with-logo",
  },
  {
    source: "/blog/how-to-generate-qr-code-for-facebook",
    destination: "/blog/how-to-make-qr-code-for-facebook-page",
  },
  {
    source: "/blog/how-to-make-qr-code-for-instagram",
    destination: "/guides/qr-code-for-instagram",
  },
  {
    source: "/blog/how-to-make-whatsapp-qr-code",
    destination: "/guides/qr-code-for-whatsapp",
  },
  {
    source: "/blog/how-to-make-qr-code-for-tiktok",
    destination: "/guides/qr-code-for-tiktok",
  },
  {
    source: "/blog/how-to-make-qr-code-for-google-form",
    destination: "/guides/qr-code-for-google-form",
  },
  {
    source: "/blog/how-to-make-wifi-qr-code",
    destination: "/guides/wifi-qr-code",
  },
  {
    source: "/blog/how-to-make-qr-code-for-google-reviews",
    destination: "/guides/qr-code-for-google-reviews",
  },
  {
    source: "/blog/how-to-make-vcard-qr-code",
    destination: "/guides/vcard-qr-code",
  },
  {
    source: "/guides/qr-code-for-facebook",
    destination: "/blog/how-to-make-qr-code-for-facebook-page",
  },
  {
    source: "/guides/qr-code-for-pdf",
    destination: "/blog/how-to-make-qr-code-for-pdf",
  },
  {
    source: "/blog/how-to-make-qr-code-business-card",
    destination: "/guides/qr-code-for-business-card",
  },
  {
    source: "/blog/how-to-make-qr-code-for-restaurant-menu",
    destination: "/guides/qr-code-for-restaurant-menu",
  },
  {
    source: "/blog/qr-code-met-logo-maken",
    destination: "/guides/qr-code-with-logo",
  },
];

const consolidatedPlatformSources = new Map<string, string>(
  [...platformGuideRedirects, ...platformBlogRedirects].map((r) => [
    r.source,
    r.destination,
  ]),
);

/** True when /qr-code-for/[slug] 301s to a guide or blog post. */
export function platformIsConsolidated(slug: string) {
  return consolidatedPlatformSources.has(`/qr-code-for/${slug}`);
}

export function consolidatedDestination(slug: string) {
  return consolidatedPlatformSources.get(`/qr-code-for/${slug}`);
}

const allRedirects = [
  ...platformGuideRedirects,
  ...platformBlogRedirects,
  ...blogGuideRedirects,
];

const redirectSources = new Set(allRedirects.map((r) => r.source));

/** True for a path that permanently redirects (no trailing slash). */
export function isRedirectedPath(path: string) {
  const normalized = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  return redirectSources.has(normalized);
}

export const cannibalizationRedirects = allRedirects.flatMap((r) => [
  {
    source: r.source,
    destination: r.destination,
    permanent: true as const, // 308 in Next.js App Router redirects
  },
  {
    source: `${r.source}/`,
    destination: r.destination,
    permanent: true as const,
  },
]);
