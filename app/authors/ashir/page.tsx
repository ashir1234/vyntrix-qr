import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { author } from "@/lib/author";
import { absoluteUrl, breadcrumbJsonLd, personJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `${author.name}, ${author.jobTitle}`,
  description: author.bio,
  alternates: { canonical: author.path },
  openGraph: {
    title: `${author.name} | ${siteConfig.name}`,
    description: author.bio,
    url: absoluteUrl(author.path),
  },
};

export default function AshirAuthorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: author.name, path: author.path },
            ]),
            personJsonLd(),
          ]),
        }}
      />
      <Nav />
      <main className="mx-auto w-[min(800px,92vw)] flex-1 py-10">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--brand-2)]">
          Author
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {author.name}
        </h1>
        <p className="mt-2 text-[var(--muted)]">{author.jobTitle}</p>
        <img
          src={author.image}
          alt={author.name}
          width={768}
          height={1280}
          className="mt-6 w-full max-w-sm rounded-2xl"
        />
        <p className="mt-6 text-lg leading-relaxed text-[var(--muted)]">{author.bio}</p>
        <p className="mt-6 text-[var(--muted)]">
          <a
            href={author.linkedin}
            className="text-[var(--brand-2)] underline"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          {" · "}
          <Link href="/about" className="text-[var(--brand-2)] underline">
            About {siteConfig.name}
          </Link>
          {" · "}
          <Link href="/how-we-test" className="text-[var(--brand-2)] underline">
            How we test
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
