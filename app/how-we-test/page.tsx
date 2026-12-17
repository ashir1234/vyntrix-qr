import type { Metadata } from "next";
import Link from "next/link";
import { ArticleByline } from "@/components/content/ArticleByline";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { author } from "@/lib/author";
import { absoluteUrl, articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const path = "/how-we-test";
const published = "2026-12-17";
const title = "How Vyntrix QR tests QR codes";
const description =
  "The phone, print, and pass rules for Vyntrix QR scan tests. The first written result is a December 17, 2026 print read by one iPhone and one Android phone.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: absoluteUrl(path),
    type: "article",
  },
};

export default function HowWeTestPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "How we test", path },
            ]),
            articleJsonLd({
              title,
              description,
              path,
              datePublished: published,
              dateModified: published,
            }),
          ]),
        }}
      />
      <Nav />
      <main className="mx-auto w-[min(800px,92vw)] flex-1 py-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <ArticleByline published={published} modified={published} minutes={1} />
        <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
          {author.name} runs these tests for {siteConfig.name}. This page is
          the method. The first written result is on the{" "}
          <Link
            href="/guides/qr-code-size-for-print#phone-check-2026-12-17"
            className="text-[var(--brand-2)] underline"
          >
            print size guide
          </Link>
          : on December 17, 2026, one iPhone and one Android phone both read a
          printed cyan code with no logo. That round did not record phone
          models, scan distance, or a separate pass or fail for the 2 cm print
          and the 5 cm print.
        </p>

        <div className="mt-10 space-y-8 text-[var(--muted)] leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-[var(--foreground)]">Phones</h2>
            <p className="mt-3">
              Each round uses at least five phones: a current iPhone, an iPhone
              that is at least four years old, a flagship Android, a mid-range
              Android, and a budget Android. The native camera is the scanner.
              On Android, the same code is also tried in Google Lens.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[var(--foreground)]">
              One variable at a time
            </h2>
            <p className="mt-3">
              Every code in a round encodes the same short URL. Only one thing
              changes: logo area (0, 10, 20, 25, 30, or 35 percent), error
              correction (L, M, Q, or H), module shape (square, rounded, or
              dots), color (black on white, a dark brand color, inverted, low
              contrast, or a gradient), print size (1 to 5 cm), or distance
              (10 cm to 2 m). Print finish is matte, glossy, or the phone
              screen. Size and distance are also checked in dim light.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[var(--foreground)]">
              What counts as a pass
            </h2>
            <p className="mt-3">
              Three attempts per phone. A pass means the camera opens the URL
              within 3 seconds. Matte prints are checked with a ruler so the
              printed size matches the file. A failed attempt is recorded as a
              fail, not retried until it works.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-[var(--foreground)]">
              What this page will not say yet
            </h2>
            <p className="mt-3">
              The{" "}
              <Link
                href="/guides/qr-code-size-for-print"
                className="text-[var(--brand-2)] underline"
              >
                print size calculator
              </Link>{" "}
              still uses a 10:1 rule of thumb. The December 17 check did not
              record scan distance, so the formula stays as it is. A later
              round that writes down distance can replace it.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
