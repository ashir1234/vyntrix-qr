import type { Metadata } from "next";
import Link from "next/link";
import { Gs1ClusterNav } from "@/components/guides/Gs1ClusterNav";
import { GuideCta, GuideLayout } from "@/components/guides/GuideLayout";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  getGuide,
} from "@/lib/seo";

const slug = "qr-code-for-product-packaging";
const guide = getGuide(slug)!;

const FAQS = [
  {
    q: "Can I drop the UPC in 2027?",
    a: "Not until the retailers who scan that product confirm their lanes read 2D. Until then, print the UPC and the 2D symbol together.",
  },
  {
    q: "What size should a packaging QR be?",
    a: "At least 2×2 cm for a close scan, larger on a curve or if people stand farther back. Proof it on the real pack.",
  },
  {
    q: "Is a marketing QR the same as a GS1 code?",
    a: "No. A QR to your homepage does not carry a GTIN. Checkout identification needs a GS1 Digital Link built from a licensed GTIN.",
  },
];

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  keywords: [...guide.keywords],
  alternates: { canonical: `/guides/${slug}` },
  openGraph: {
    title: guide.title,
    description: guide.description,
    type: "article",
  },
};

export default function PackagingGuidePage() {
  return (
    <GuideLayout
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Guides", href: "/guides" },
        { name: "Packaging QR", href: `/guides/${slug}` },
      ]}
      jsonLd={[
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.h1, path: `/guides/${slug}` },
        ]),
        articleJsonLd({
          title: guide.title,
          description: guide.description,
          path: `/guides/${slug}`,
        }),
        faqJsonLd(FAQS),
      ]}
    >
      <h1 className="text-4xl font-bold tracking-tight">{guide.h1}</h1>
      <p className="mt-4 text-lg text-[var(--muted)]">
        A{" "}
        <strong className="text-[var(--foreground)]">
          GS1 Digital Link QR code
        </strong>{" "}
        puts the product’s GTIN in a web URL, then prints that URL as a 2D
        symbol. Retailers are moving checkout scanners toward those symbols
        under{" "}
        <a
          href="https://www.gs1us.org/industries-and-insights/by-topic/sunrise-2027"
          className="text-[var(--brand-2)] underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          GS1 US Sunrise 2027
        </a>
        . The URL format is{" "}
        <a
          href="https://www.gs1.org/standards/gs1-digital-link"
          className="text-[var(--brand-2)] underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          GS1 Digital Link
        </a>
        . A QR that only opens your homepage is a different thing: useful for a
        manual, useless as a barcode.
      </p>

      <Gs1ClusterNav current={`/guides/${slug}`} />

      <GuideCta label="Encode a packaging QR code" />

      <h2 className="mt-10 text-2xl font-semibold">What this page is for</h2>
      <p className="mt-3 text-[var(--muted)]">
        Brand owners and packaging teams land here. The posts linked above
        answer the questions people already search: what Sunrise 2027 is, the
        requirements, whether current scanners can read 2D, what the switch
        costs, and how a UPC differs from a Digital Link. This page is the map.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">
        What Vyntrix QR does on a pack
      </h2>
      <p className="mt-3 text-[var(--muted)]">
        Get the GTIN from GS1. Build the Digital Link URL with your resolver
        or GS1’s. Paste that URL in the{" "}
        <Link href="/studio" className="text-[var(--brand-2)] underline">
          Studio
        </Link>{" "}
        and export SVG for the printer. If the code is only a manual or a reorder
        page, a normal URL is enough and it is not a checkout identifier.
      </p>

      <h2 className="mt-10 text-2xl font-semibold">Print rules that still apply</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-[var(--muted)]">
        <li>
          Keep the linear UPC until your retailers confirm 2D at the lane.
        </li>
        <li>
          Size it with the{" "}
          <Link
            href="/guides/qr-code-size-for-print"
            className="text-[var(--brand-2)] underline"
          >
            print size calculator
          </Link>
          . Curved bottles need a larger code and a real proof.
        </li>
        <li>
          Leave a quiet zone. Metallic ink needs a white underlay.
        </li>
        <li>
          One sentence on the pack saying what the scan does.
        </li>
        <li>
          A logo is optional and eats error correction. Read{" "}
          <Link
            href="/guides/qr-code-with-logo"
            className="text-[var(--brand-2)] underline"
          >
            logo rules
          </Link>{" "}
          before it goes on a 50,000-unit run.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold">FAQ</h2>
      <div className="mt-4 space-y-3">
        {FAQS.map((f) => (
          <details key={f.q} className="glass rounded-xl p-4">
            <summary className="cursor-pointer font-medium">{f.q}</summary>
            <p className="mt-2 text-sm text-[var(--muted)]">{f.a}</p>
          </details>
        ))}
      </div>
    </GuideLayout>
  );
}
