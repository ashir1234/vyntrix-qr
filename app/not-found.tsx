import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-[min(800px,92vw)] flex-1 py-20 text-center">
        <h1 className="text-6xl font-bold tracking-tight text-[var(--foreground)]">
          404
        </h1>
        <p className="mt-4 text-xl text-[var(--muted)]">Page not found</p>
        <p className="mt-2 text-[var(--muted)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-lg bg-[var(--brand)] px-6 py-3 font-medium text-white transition-colors hover:bg-[var(--brand-2)]"
          >
            Go home
          </Link>
          <Link
            href="/studio"
            className="rounded-lg border border-[var(--border)] px-6 py-3 font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
          >
            Create a QR code
          </Link>
        </div>
        <p className="mt-10 text-sm text-[var(--muted)]">
          Need help?{" "}
          <Link href="/contact" className="text-[var(--brand-2)] underline">
            Contact us
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
