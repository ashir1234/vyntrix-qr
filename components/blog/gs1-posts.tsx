import Link from "next/link";

export function Gs1RequirementsPost() {
  return (
    <article className="space-y-6 text-[var(--muted)] leading-relaxed">
      <p>
        <strong className="text-[var(--foreground)]">
          GS1 Sunrise 2027 requirements
        </strong>{" "}
        are an industry target, not a single law that flips on 1 January 2027.
        GS1&apos;s published goal, described on{" "}
        <a
          href="https://www.gs1us.org/industries-and-insights/by-topic/sunrise-2027"
          className="text-[var(--brand-2)] underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          GS1 US Sunrise 2027
        </a>
        , is that retail point-of-sale can scan a 2D barcode (QR or Data
        Matrix) that carries a GTIN by the end of 2027. The URL syntax is the{" "}
        <a
          href="https://www.gs1.org/standards/gs1-digital-link"
          className="text-[var(--brand-2)] underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          GS1 Digital Link standard
        </a>
        .
        Brands still need a licensed GTIN, a symbol that meets print rules, and
        a plan for stores whose scanners only read the old UPC stripes.
      </p>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        Brand checklist
      </h2>
      <ol className="list-decimal space-y-3 pl-5">
        <li>
          Confirm every sellable unit has a GTIN licensed from your GS1 member
          organization (GS1 US in the United States). A barcode number bought
          from a reseller is a common reason marketplaces reject a listing.
        </li>
        <li>
          Decide the URI the 2D symbol will encode. A GS1 Digital Link is a
          web URL that includes the GTIN, so a checkout scanner and a phone
          can both read it.
        </li>
        <li>
          Keep the linear UPC on pack during the transition (dual marking)
          until the retailers you actually sell through confirm they can scan
          2D at the lane.
        </li>
        <li>
          If a phone and a scanner should see different results from the same
          code, you need a resolver that understands the Digital Link. A plain
          short URL does not do that.
        </li>
        <li>
          Set print size, quiet zone, and contrast for the smallest pack and
          the farthest scan. Proof on the real material, including gloss and
          curves.
        </li>
        <li>
          Write the on-pack promise in one line (“Scan for ingredients and
          expiry”) so the code has a job besides checkout.
        </li>
      </ol>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        What is not a requirement
      </h2>
      <p>
        You do not have to throw away UPCs on 1 January 2027. You do not have
        to put a logo inside the symbol. And a QR generator does not replace
        GS1: it only draws the symbol for a URL you supply.
      </p>
      <p>
        When you already have the Digital Link URL, build the print file in
        the{" "}
        <Link href="/studio" className="text-[var(--brand-2)] underline">
          Studio
        </Link>
        . For the overview, start at the{" "}
        <Link
          href="/guides/qr-code-for-product-packaging"
          className="text-[var(--brand-2)] underline"
        >
          packaging hub
        </Link>
        .
      </p>
    </article>
  );
}

export function Scanners2dPost() {
  return (
    <article className="space-y-6 text-[var(--muted)] leading-relaxed">
      <p>
        <strong className="text-[var(--foreground)]">
          A laser scanner that only reads 1D bars cannot read a QR code.
        </strong>{" "}
        An imager (a camera scanner) can read both the linear UPC and a 2D
        symbol. That split is why GS1 Sunrise 2027 is a hardware question for
        retailers and a dual-marking question for brands. For the packaging
        workflow that sits next to this hardware check, start at the{" "}
        <Link
          href="/guides/qr-code-for-product-packaging"
          className="text-[var(--brand-2)] underline"
        >
          QR code for product packaging guide
        </Link>
        .
      </p>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        Which scanners read what
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-[var(--foreground)]">1D laser:</strong> reads
          the stripe UPC. It does not read QR or Data Matrix.
        </li>
        <li>
          <strong className="text-[var(--foreground)]">2D imager:</strong> reads
          stripes and 2D symbols, which is what a Sunrise-ready lane needs.
        </li>
        <li>
          <strong className="text-[var(--foreground)]">Phone camera:</strong>{" "}
          reads a QR for a shopper. It is not a checkout scanner, and it does
          not prove the lane can take the same code.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        What to do before you drop the UPC
      </h2>
      <p>
        Ask the retailers who scan your products whether their lanes are on
        imagers yet. Until they are, leave the UPC in place and add the 2D
        symbol beside it. A phone scan of a marketing QR does not tell you the
        checkout lane can identify the GTIN. How UPC stripes and a Digital Link
        QR share a pack is covered in{" "}
        <Link
          href="/blog/upc-vs-gs1-digital-link"
          className="text-[var(--brand-2)] underline"
        >
          UPC vs GS1 Digital Link QR codes
        </Link>
        .
      </p>
      <p>
        GS1&apos;s goal is capability at retail POS by the end of 2027. It is
        not a promise that every warehouse gun, pharmacy counter, and corner
        shop upgrades on the same day.
      </p>
      <p>
        Symbol design still matters on imagers: quiet zone, contrast, and size.
        Use the{" "}
        <Link
          href="/guides/qr-code-size-for-print"
          className="text-[var(--brand-2)] underline"
        >
          print size guide
        </Link>{" "}
        and proof the real pack. A code a phone reads in the office can fail
        under store lighting on a curved jar.
      </p>
      <p>
        When you already have the Digital Link URL,{" "}
        <Link href="/studio" className="text-[var(--brand-2)] underline">
          open the Studio
        </Link>{" "}
        to export a print-ready PNG or SVG. Vyntrix QR draws the symbol for the
        URL you supply. It does not issue GTINs and it does not host a GS1
        resolver.
      </p>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        Build the 2D symbol once the lane plan is clear
      </h2>
      <p>
        Keep dual marking until your retailers confirm imagers at checkout, then
        encode the Digital Link URL in the{" "}
        <Link href="/studio" className="text-[var(--brand-2)] underline">
          Studio
        </Link>{" "}
        and proof it on the real pack.
      </p>
    </article>
  );
}

export function Gs1SwitchCostPost() {
  return (
    <article className="space-y-6 text-[var(--muted)] leading-relaxed">
      <p>
        There is no single public price for{" "}
        <strong className="text-[var(--foreground)]">
          switching one product to a GS1 Digital Link QR code
        </strong>
        . The bill is a stack of different costs, and the GTIN fee is often
        the small one next to plate changes and leftover packaging.
      </p>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        What you actually pay for
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-[var(--foreground)]">GTIN license:</strong>{" "}
          set by your GS1 member organization. A company prefix and a single
          GTIN are priced differently, and the fee changes. Read the current
          schedule on{" "}
          <a
            href="https://www.gs1us.org/"
            className="text-[var(--brand-2)] underline"
          >
            GS1 US
          </a>{" "}
          (or your local GS1 body). Do not budget from a blog that quotes a
          dollar figure.
        </li>
        <li>
          <strong className="text-[var(--foreground)]">Reseller barcodes:</strong>{" "}
          cheap up front and often rejected by retailers that check the GS1
          prefix. Replacing them later costs more than starting at GS1.
        </li>
        <li>
          <strong className="text-[var(--foreground)]">Artwork and plates:</strong>{" "}
          a new symbol on an existing die can mean a label revision, a plate,
          and scrap of printed stock you cannot relabel.
        </li>
        <li>
          <strong className="text-[var(--foreground)]">Resolver:</strong> only
          if one symbol must send a scanner and a phone to different places.
          Hosting a normal product page is a separate, smaller job.
        </li>
        <li>
          <strong className="text-[var(--foreground)]">Print proofing:</strong>{" "}
          one press test on the real substrate. This is cheap compared with a
          run that does not scan.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        What a QR generator adds
      </h2>
      <p>
        Once the Digital Link URL exists, drawing the QR is the inexpensive
        step. Vyntrix QR exports PNG and SVG of that URL, including a logo if
        you want one. Per-product cost is dominated by GS1 and by print, not by the symbol
        file.
      </p>
      <p>
        <Link href="/studio" className="text-[var(--brand-2)] underline">
          Open the Studio
        </Link>{" "}
        when the URL is ready. Compare that with keeping a static code baked
        into a long print run in{" "}
        <Link
          href="/blog/static-vs-dynamic-qr-cost"
          className="text-[var(--brand-2)] underline"
        >
          when free QR codes become expensive
        </Link>
        .
      </p>
    </article>
  );
}

export function UpcVsDigitalLinkPost() {
  return (
    <article className="space-y-6 text-[var(--muted)] leading-relaxed">
      <p>
        A <strong className="text-[var(--foreground)]">UPC</strong> is the
        linear barcode shoppers already recognize. A{" "}
        <strong className="text-[var(--foreground)]">GS1 Digital Link</strong>{" "}
        is a URL that carries the same GTIN inside a 2D symbol. They identify
        the same product. They are not interchangeable at every scanner.
      </p>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        Side by side
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong className="text-[var(--foreground)]">UPC:</strong> 1D bars.
          Laser and imager scanners read it. It does not open a webpage.
        </li>
        <li>
          <strong className="text-[var(--foreground)]">
            GS1 Digital Link QR:
          </strong>{" "}
          2D. Imagers and phones can read it. Laser scanners cannot. The URL
          can identify the GTIN at checkout and open product information on a
          phone when a resolver is set up.
        </li>
        <li>
          <strong className="text-[var(--foreground)]">
            A normal marketing QR:
          </strong>{" "}
          any URL, no GTIN required. Fine for a manual or a reorder page. It
          is not a retail POS identifier.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold text-[var(--foreground)]">
        What to print in 2026
      </h2>
      <p>
        Print both while your retailers still have 1D lasers: keep the UPC,
        add the Digital Link. Dropping the stripes before those lanes move is
        how a product fails at checkout. A branded QR that only opens your
        homepage does not replace the UPC.
      </p>
      <p>
        Who licenses the number, and who does not design the logo, is covered
        in{" "}
        <Link
          href="/blog/which-agency-issues-upc-codes-and-branded-qr-codes"
          className="text-[var(--brand-2)] underline"
        >
          who issues UPC codes and branded QR codes
        </Link>
        . The number comes from GS1. The symbol file can be made in the{" "}
        <Link href="/studio" className="text-[var(--brand-2)] underline">
          Studio
        </Link>{" "}
        after you have the URL.
      </p>
    </article>
  );
}
