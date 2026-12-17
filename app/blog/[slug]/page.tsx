import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import {
  ErrorCorrectionLogosPost,
  FestivalQrCodePost,
  FinishTheQrWorkflowPost,
  Gs1Sunrise2027Post,
  PrintQrChecklistPost,
  QrCodeLogoDesignPost,
  QrCodesWithLogoMoreScansPost,
  QuishingFakeQrCodeScamsPost,
  SmallBusinessQrPlaybookPost,
  StaticQrPrivacyPost,
  StaticVsDynamicCostPost,
  WebsiteUrlQrCodeGuidePost,
  GoogleMapsLocationQrCodeGuidePost,
  WhichAgencyIssuesUpcAndBrandedQrPost,
  WazeLocationQrCodeGuidePost,
  PayPalQrCodeGuidePost,
  EmailQrCodeGuidePost,
  SmsQrCodeGuidePost,
  PhoneNumberQrCodeGuidePost,
  ZoomMeetingQrCodeGuidePost,
  VenmoQrCodeGuidePost,
  TelegramQrCodeGuidePost,
} from "@/components/blog/posts";
import {
  Gs1RequirementsPost,
  Gs1SwitchCostPost,
  Scanners2dPost,
  UpcVsDigitalLinkPost,
} from "@/components/blog/gs1-posts";
import { Gs1ClusterNav, isGs1ClusterPath } from "@/components/guides/Gs1ClusterNav";
import { FacebookQrBody } from "@/app/guides/qr-code-for-facebook/page";
import { PdfQrBody } from "@/app/guides/qr-code-for-pdf/page";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { ArticleByline } from "@/components/content/ArticleByline";
import { GuideCta } from "@/components/guides/GuideLayout";
import { readingMinutes, unwrap } from "@/lib/reading";
import {
  absoluteUrl,
  articleJsonLd,
  breadcrumbJsonLd,
  datesForPath,
  getGuide,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const BODY: Record<string, () => ReactNode> = {
  "festival-qr-code": () => <FestivalQrCodePost />,
  "static-qr-privacy-in-the-browser": () => <StaticQrPrivacyPost />,
  "print-qr-codes-that-scan": () => <PrintQrChecklistPost />,
  "static-vs-dynamic-qr-cost": () => <StaticVsDynamicCostPost />,
  "error-correction-logos-pretty-qr-fail": () => <ErrorCorrectionLogosPost />,
  "small-business-qr-playbook": () => <SmallBusinessQrPlaybookPost />,
  "finish-the-qr-workflow": () => <FinishTheQrWorkflowPost />,
  "qr-code-logo-design-best-practices": () => <QrCodeLogoDesignPost />,
  "qr-codes-with-logo-more-scans": () => <QrCodesWithLogoMoreScansPost />,
  "gs1-sunrise-2027-requirements": () => <Gs1RequirementsPost />,
  "will-existing-scanners-read-2d-barcodes": () => <Scanners2dPost />,
  "cost-to-switch-to-gs1-digital-link": () => <Gs1SwitchCostPost />,
  "upc-vs-gs1-digital-link": () => <UpcVsDigitalLinkPost />,
  "gs1-sunrise-2027-qr-codes-packaging": () => <Gs1Sunrise2027Post />,
  "quishing-fake-qr-code-scams": () => <QuishingFakeQrCodeScamsPost />,
  "how-to-create-qr-code-for-website": () => <WebsiteUrlQrCodeGuidePost />,
  "how-to-make-qr-code-for-google-maps-location": () => (
    <GoogleMapsLocationQrCodeGuidePost />
  ),
  "which-agency-issues-upc-codes-and-branded-qr-codes": () => (
    <WhichAgencyIssuesUpcAndBrandedQrPost />
  ),
  "how-to-make-qr-code-for-waze-location": () => (
    <WazeLocationQrCodeGuidePost />
  ),
  "how-to-make-paypal-qr-code": () => <PayPalQrCodeGuidePost />,
  "how-to-make-email-qr-code": () => <EmailQrCodeGuidePost />,
  "how-to-make-sms-qr-code": () => <SmsQrCodeGuidePost />,
  "how-to-make-phone-number-qr-code": () => <PhoneNumberQrCodeGuidePost />,
  "how-to-make-zoom-meeting-qr-code": () => <ZoomMeetingQrCodeGuidePost />,
  "how-to-make-venmo-qr-code": () => <VenmoQrCodeGuidePost />,
  "how-to-make-telegram-qr-code": () => <TelegramQrCodeGuidePost />,
  "how-to-make-qr-code-for-facebook-page": () => <FacebookQrBody />,
  "how-to-make-qr-code-for-pdf": () => <PdfQrBody />,
};

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: [...post.keywords],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: absoluteUrl(`/blog/${post.slug}`),
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const Body = BODY[slug];
  if (!post || !Body) notFound();

  const sorted = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
  const index = sorted.findIndex((p) => p.slug === slug);
  const newer = index > 0 ? sorted[index - 1] : null;
  const older = index >= 0 && index < sorted.length - 1 ? sorted[index + 1] : null;
  const relatedGuide = post.relatedGuideSlug
    ? getGuide(post.relatedGuideSlug)
    : undefined;
  const body = unwrap(Body());
  const dates = datesForPath(`/blog/${post.slug}`);
  const bodyHasCta =
    slug === "how-to-make-qr-code-for-facebook-page" ||
    slug === "how-to-make-qr-code-for-pdf";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
            articleJsonLd({
              title: post.title,
              description: post.description,
              path: `/blog/${post.slug}`,
              datePublished: dates.datePublished,
              dateModified: dates.dateModified,
            }),
          ]),
        }}
      />
      <Nav />
      <main className="mx-auto w-[min(800px,92vw)] flex-1 py-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[var(--muted)]">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition hover:text-[var(--foreground)]">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href="/blog"
                className="transition hover:text-[var(--foreground)]"
              >
                Blog
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-[var(--foreground)]">{post.topic}</li>
          </ol>
        </nav>

        <p className="text-xs font-medium uppercase tracking-wide text-[var(--brand-2)]">
          {post.topic}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <ArticleByline
          published={dates.datePublished}
          modified={dates.dateModified}
          minutes={readingMinutes(body)}
        />
        <p className="mt-4 text-lg text-[var(--muted)]">{post.description}</p>

        {isGs1ClusterPath(`/blog/${post.slug}`) ? (
          <Gs1ClusterNav current={`/blog/${post.slug}`} />
        ) : null}

        {bodyHasCta ? null : <GuideCta />}
        <div className="mt-10">{body}</div>
        <GuideCta />

        {relatedGuide && post.relatedGuideSlug ? (
          <p className="mt-10 text-sm text-[var(--muted)]">
            <span className="font-medium text-[var(--foreground)]">
              Related guide:{" "}
            </span>
            <Link
              href={`/guides/${post.relatedGuideSlug}`}
              className="text-[var(--brand-2)] underline"
            >
              {relatedGuide.title}
            </Link>
          </p>
        ) : null}

        <nav
          aria-label="More posts"
          className="mt-12 grid gap-3 border-t border-[var(--border)] pt-6 text-sm sm:grid-cols-2"
        >
          {newer ? (
            <Link href={`/blog/${newer.slug}`} className="transition hover:text-[var(--foreground)]">
              <span className="block text-xs text-[var(--muted)]">Newer</span>
              {newer.title}
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link
              href={`/blog/${older.slug}`}
              className="transition hover:text-[var(--foreground)] sm:text-right"
            >
              <span className="block text-xs text-[var(--muted)]">Older</span>
              {older.title}
            </Link>
          ) : null}
        </nav>
        <p className="mt-6 text-sm text-[var(--muted)]">
          <Link href="/blog" className="text-[var(--brand-2)] underline">
            ← All posts
          </Link>
          {" · "}
          <Link href="/studio" className="text-[var(--brand-2)] underline">
            Open Studio
          </Link>
          {" · "}
          <Link href="/guides" className="text-[var(--brand-2)] underline">
            Guides
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
