import Link from "next/link";
import { Children, isValidElement, ReactNode } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { GuideAd } from "@/components/ads/GuideAd";
import { ArticleByline } from "@/components/content/ArticleByline";
import { getBlogPostsForGuide } from "@/lib/blog";
import { readingMinutes } from "@/lib/reading";
import { datesForPath } from "@/lib/seo";

export function GuideLayout({
  breadcrumbs,
  children,
  jsonLd,
}: {
  breadcrumbs: { name: string; href: string }[];
  children: ReactNode;
  jsonLd?: object | object[];
}) {
  const scripts = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
  const guideCrumb = breadcrumbs.find(
    (b) => b.href.startsWith("/guides/") && b.href !== "/guides"
  );
  const guideSlug = guideCrumb?.href.replace(/^\/guides\//, "");
  const relatedArticles = guideSlug ? getBlogPostsForGuide(guideSlug) : [];
  const path = breadcrumbs[breadcrumbs.length - 1]?.href ?? "";
  const dates = datesForPath(path);
  const isArticle =
    /^\/guides\/[^/]+$/.test(path) || /^\/qr-code-for\/[^/]+$/.test(path);
  const items = Children.toArray(children);
  const first = items[0];
  const heading =
    isArticle && isValidElement(first) && first.type === "h1" ? first : null;
  const body = heading ? items.slice(1) : items;

  return (
    <>
      {scripts.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <Nav />
      <main className="mx-auto w-[min(800px,92vw)] flex-1 py-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[var(--muted)]">
          <ol className="flex flex-wrap items-center gap-1.5">
            {breadcrumbs.map((b, i) => (
              <li key={b.href} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden>/</span>}
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-[var(--foreground)]">{b.name}</span>
                ) : (
                  <Link href={b.href} className="transition hover:text-[var(--foreground)]">
                    {b.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {heading}
        {isArticle ? (
          <ArticleByline
            published={dates.datePublished}
            modified={dates.dateModified}
            minutes={readingMinutes(children)}
          />
        ) : null}
        {body}
        <GuideCta />
        {relatedArticles.length > 0 ? (
          <aside className="mt-12 border-t border-[var(--border)] pt-6">
            <h2 className="text-lg font-semibold">Related articles</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {relatedArticles.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[var(--brand-2)] underline"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
        <GuideAd />
      </main>
      <Footer />
    </>
  );
}

export function GuideCta({ label = "Open free studio" }: { label?: string }) {
  return (
    <div className="glass glow my-8 rounded-2xl p-6 text-center">
      <p className="text-lg font-semibold">Ready to create yours?</p>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Free static QR codes - no watermark.{" "}
        <Link href="/pricing" className="text-[var(--brand-2)] underline">
          See Pro
        </Link>{" "}
        for unlimited dynamics &amp; analytics.
      </p>
      <Link
        href="/studio"
        className="btn-primary mt-4 inline-block rounded-xl px-6 py-2.5 text-sm font-semibold"
      >
        {label}
      </Link>
    </div>
  );
}
