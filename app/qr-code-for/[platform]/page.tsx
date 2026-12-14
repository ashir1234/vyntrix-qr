import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { PlatformGuideContent } from "@/components/guides/PlatformGuideContent";
import {
  consolidatedDestination,
  platformIsConsolidated,
} from "@/lib/cannibalization-redirects";
import { getQrPlatform, qrPlatforms } from "@/lib/qr-platforms";

type Props = { params: Promise<{ platform: string }> };

/** Platforms without a deeper article stay as indexable use-case pages. */
export function generateStaticParams() {
  return qrPlatforms
    .filter((p) => !platformIsConsolidated(p.slug))
    .map((p) => ({ platform: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { platform: slug } = await params;
  const platform = getQrPlatform(slug);
  if (!platform || platformIsConsolidated(slug)) return {};

  const canonical = `/qr-code-for/${platform.slug}`;

  return {
    title: platform.title,
    description: platform.description,
    keywords: [...platform.keywords],
    alternates: { canonical },
    openGraph: {
      title: platform.title,
      description: platform.description,
      type: "article",
      url: canonical,
    },
  };
}

export default async function QrCodeForPlatformPage({ params }: Props) {
  const { platform: slug } = await params;
  const platform = getQrPlatform(slug);
  if (!platform) notFound();

  const destination = consolidatedDestination(slug);
  if (destination) permanentRedirect(destination);

  return <PlatformGuideContent platform={platform} />;
}
