import Link from "next/link";

export const GS1_CLUSTER = [
  {
    href: "/guides/qr-code-for-product-packaging",
    label: "GS1 Digital Link QR codes on packaging",
  },
  {
    href: "/blog/gs1-sunrise-2027-qr-codes-packaging",
    label: "What is GS1 Sunrise 2027",
  },
  {
    href: "/blog/gs1-sunrise-2027-requirements",
    label: "Sunrise 2027 requirements and brand checklist",
  },
  {
    href: "/blog/will-existing-scanners-read-2d-barcodes",
    label: "Will existing scanners read 2D barcodes?",
  },
  {
    href: "/blog/cost-to-switch-to-gs1-digital-link",
    label: "Cost per product to switch",
  },
  {
    href: "/blog/upc-vs-gs1-digital-link",
    label: "UPC vs GS1 Digital Link",
  },
  {
    href: "/blog/which-agency-issues-upc-codes-and-branded-qr-codes",
    label: "Who issues UPC codes and branded QR codes",
  },
] as const;

export function isGs1ClusterPath(path: string) {
  return GS1_CLUSTER.some((item) => item.href === path);
}

export function Gs1ClusterNav({ current }: { current: string }) {
  return (
    <nav
      aria-label="GS1 Sunrise 2027"
      className="mt-8 rounded-xl border border-[var(--border)] p-4 text-sm"
    >
      <p className="font-medium text-[var(--foreground)]">GS1 Sunrise 2027</p>
      <ul className="mt-2 space-y-1">
        {GS1_CLUSTER.filter((item) => item.href !== current).map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-[var(--brand-2)] underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[var(--muted)]">
        Vyntrix QR can encode a GS1 Digital Link URL you already have into a
        print-ready QR (logo, PNG, SVG). It does not issue GTINs and it does
        not host a GS1 resolver.
      </p>
    </nav>
  );
}
