import { siteConfig } from "./site";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  /** ISO date YYYY-MM-DD */
  date: string;
  readingMinutes: number;
  keywords: string[];
  /** Short eyebrow label for cards */
  topic: string;
  /** Matching /guides/[slug] when the post topic has a dedicated guide */
  relatedGuideSlug?: string;
};

/** Original editorial posts - keep these substantial and unique. */
export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-make-qr-code-for-facebook-page",
    title: "How to Create a Facebook Page QR Code",
    description:
      "Generate a free Facebook QR code for your Page or profile. Print it on flyers, storefronts, and business cards so people can follow you in one scan.",
    date: "2026-12-16",
    readingMinutes: 8,
    topic: "How-to",
    keywords: [
      "Facebook QR code",
      "QR code for Facebook page",
      "Facebook page QR code",
      "how to generate a qr code for facebook",
      "facebook business page qr code",
      "facebook page vanity url",
      "scan to follow on facebook",
      "facebook reviews qr code",
    ],
  },
  {
    slug: "how-to-make-qr-code-for-pdf",
    title: "How to Create a QR Code for a PDF",
    description:
      "Turn any PDF into a scannable QR code. Host the file, link it, and update the document later with a dynamic QR code - no reprinting required.",
    date: "2026-12-16",
    readingMinutes: 8,
    topic: "How-to",
    keywords: [
      "QR code for PDF",
      "PDF QR code",
      "QR code to PDF file",
      "link PDF QR code",
      "how to make a qr code for a pdf",
      "free pdf qr code generator",
      "google drive pdf qr code",
      "qr code to pdf",
    ],
  },
  {
    slug: "gs1-sunrise-2027-requirements",
    title: "GS1 Sunrise 2027 Requirements: A Brand Checklist",
    description:
      "What GS1 Sunrise 2027 actually requires: a licensed GTIN, a Digital Link URI, dual marking while 1D scanners remain, and a print proof. Not a logo, and not a date that deletes UPCs.",
    date: "2026-12-14",
    readingMinutes: 7,
    topic: "Packaging",
    relatedGuideSlug: "qr-code-for-product-packaging",
    keywords: [
      "gs1 sunrise 2027 requirements",
      "gs1 sunrise 2027",
      "gs1 digital link requirements",
      "2d barcode packaging checklist",
    ],
  },
  {
    slug: "will-existing-scanners-read-2d-barcodes",
    title: "Will Existing Scanners Read GS1 Sunrise 2027 2D Barcodes?",
    description:
      "Laser scanners that only read 1D bars cannot read a QR code. Imagers can. What that means for dual marking before you drop the UPC.",
    date: "2026-12-14",
    readingMinutes: 6,
    topic: "Packaging",
    relatedGuideSlug: "qr-code-for-product-packaging",
    keywords: [
      "will existing scanners read 2d barcodes",
      "gs1 sunrise 2027 scanners",
      "1d vs 2d barcode scanner",
      "qr code checkout scanner",
    ],
  },
  {
    slug: "cost-to-switch-to-gs1-digital-link",
    title: "What It Costs Per Product to Switch to a GS1 Digital Link QR Code",
    description:
      "GTIN fees, artwork, leftover packaging, and a resolver are separate costs. The QR file is the cheap part. How to budget a Sunrise 2027 switch without a made-up price.",
    date: "2026-12-14",
    readingMinutes: 7,
    topic: "Packaging",
    relatedGuideSlug: "qr-code-for-product-packaging",
    keywords: [
      "gs1 digital link cost",
      "cost per product gs1 sunrise 2027",
      "how much does a upc cost",
      "gs1 qr code packaging cost",
    ],
  },
  {
    slug: "upc-vs-gs1-digital-link",
    title: "UPC vs GS1 Digital Link QR Codes",
    description:
      "A UPC is the linear barcode. A GS1 Digital Link is a URL that carries the same GTIN in a 2D symbol. When to print both, and why a marketing QR does not replace the UPC.",
    date: "2026-12-14",
    readingMinutes: 6,
    topic: "Packaging",
    relatedGuideSlug: "qr-code-for-product-packaging",
    keywords: [
      "upc vs gs1 digital link",
      "upc vs qr code",
      "gs1 digital link qr code",
      "2d barcode vs upc",
    ],
  },
  {
    slug: "festival-qr-code",
    title: "Festival QR Codes: Set Times, Maps & Wristbands (How-To)",
    description:
      "How to use QR codes at music festivals, food festivals, and arts events - for lineup schedules, stage maps, vendor lists, lost and found, and more. Create one shared dynamic code for wristbands and posters that you can update after print.",
    date: "2026-11-30",
    readingMinutes: 9,
    topic: "Events",
    relatedGuideSlug: "qr-code-for-event-tickets",
    keywords: [
      "festival qr code",
      "qr codes for music festivals",
      "festival wristband qr code",
      "festival lineup qr code",
      "set times qr code",
      "festival map qr code",
      "qr code for festival schedule",
      "dynamic qr code for events",
      "event signage qr code",
      "vendor list qr code",
      "weatherproof qr code printing",
    ],
  },
  {
    slug: "static-qr-privacy-in-the-browser",
    title: "How Static QR Generation Stays Private in Your Browser",
    description:
      "What “client-side QR generation” actually means, what we store for dynamic codes, and how to choose a privacy-friendly workflow.",
    date: "2026-07-20",
    readingMinutes: 8,
    topic: "Privacy",
    keywords: [
      "QR code privacy",
      "client-side QR generator",
      "static QR code privacy",
    ],
  },
  {
    slug: "print-qr-codes-that-scan",
    title: "Print QR Codes That Actually Scan: A Field Checklist",
    description:
      "A practical pre-press checklist for size, contrast, quiet zone, proofs, and when to use SVG vs PNG - based on how phones fail in the real world.",
    date: "2026-07-22",
    readingMinutes: 9,
    topic: "Print",
    relatedGuideSlug: "qr-code-size-for-print",
    keywords: [
      "QR code print checklist",
      "QR code not scanning",
      "print-ready QR code",
    ],
  },
  {
    slug: "static-vs-dynamic-qr-cost",
    title: "When Free QR Codes Become Expensive",
    description:
      "Why reprinting static codes costs more than a Pro plan, and a simple decision framework for marketing, menus, and packaging.",
    date: "2026-07-25",
    readingMinutes: 7,
    topic: "Strategy",
    relatedGuideSlug: "static-vs-dynamic-qr-code",
    keywords: [
      "static vs dynamic QR cost",
      "QR code reprinting",
      "dynamic QR worth it",
    ],
  },
  {
    slug: "error-correction-logos-pretty-qr-fail",
    title: "Error Correction, Logos, and Why Pretty QR Codes Fail",
    description:
      "How QR error correction works, why logos and low contrast burn that budget, and a simple decision tree for branded print.",
    date: "2026-08-05",
    readingMinutes: 8,
    topic: "Design",
    relatedGuideSlug: "qr-code-with-logo",
    keywords: [
      "QR code error correction",
      "QR code with logo scanning",
      "branded QR code fails",
    ],
  },
  {
    slug: "small-business-qr-playbook",
    title: "A Small-Business QR Playbook: Five Codes That Matter",
    description:
      "Reviews, menus, WiFi, WhatsApp, and one social profile - where to place them, when to use dynamic, and a one-afternoon rollout.",
    date: "2026-08-07",
    readingMinutes: 9,
    topic: "Playbook",
    keywords: [
      "QR code for small business",
      "restaurant QR code setup",
      "Google review QR code",
    ],
  },
  {
    slug: "finish-the-qr-workflow",
    title: "Building a QR Workflow People Actually Finish",
    description:
      "Where generators lose users between design and print - and how we designed Vyntrix QR around watermarks, SVG, and editable dynamics.",
    date: "2026-08-10",
    readingMinutes: 7,
    topic: "Product",
    keywords: [
      "QR code generator workflow",
      "print ready QR SVG",
      "no watermark QR code",
    ],
  },
  {
    slug: "qr-code-logo-design-best-practices",
    title: "QR Code Logo Design: Size, Placement, Contrast & Error Correction Best Practices",
    description:
      "Concrete design rules for putting a logo in a QR code - logo size vs error correction, center placement, padding, color contrast, module styling limits, file formats, and a pre-launch testing checklist.",
    date: "2026-10-20",
    readingMinutes: 10,
    topic: "Design",
    relatedGuideSlug: "qr-code-with-logo",
    keywords: [
      "qr code logo design",
      "logo in qr code",
      "qr code with logo inside",
      "qr codes with logo",
      "qr code logo placement",
      "qr code logo size",
      "branded qr code design",
    ],
  },
  {
    slug: "qr-codes-with-logo-more-scans",
    title: "Do QR Codes with a Logo Get More Scans? What 46.9 Million Scans Reveal",
    description:
      "New research from Scanova's 2026 QR Code Benchmarks shows customized QR codes get 2.4× more scans than plain black-and-white ones. Here's what the data says about logo QR codes - and what else drives scans.",
    date: "2026-10-27",
    readingMinutes: 8,
    topic: "Research",
    relatedGuideSlug: "qr-code-with-logo",
    keywords: [
      "qr codes with logo",
      "qr code with logo",
      "logo in qr code",
      "qr code with logo inside",
      "qr code scan rate",
      "branded qr code performance",
    ],
  },
  {
    slug: "gs1-sunrise-2027-qr-codes-packaging",
    title:
      "GS1 Sunrise 2027: What the Switch to QR Codes on Packaging Means for Your Brand",
    description:
      "Retailers are adopting 2D barcodes by end of 2027. Learn what GS1 Digital Link is, how to dual-code packaging, and why the QR on your product needs to deliver value - not just scan at checkout.",
    date: "2026-10-30",
    readingMinutes: 11,
    topic: "Packaging",
    relatedGuideSlug: "qr-code-for-product-packaging",
    keywords: [
      "gs1 sunrise 2027",
      "qr code on packaging",
      "2d barcode packaging",
      "gs1 digital link qr code",
      "upc to qr code",
      "product packaging qr code",
    ],
  },
  {
    slug: "quishing-fake-qr-code-scams",
    title:
      "Quishing Season: How to Spot a Fake QR Code (and Protect the Codes Your Business Prints)",
    description:
      "QR code phishing (quishing) surges every holiday season. Learn how to spot tampered QR codes, avoid fake payment scams, and make your business's printed codes harder to spoof.",
    date: "2026-11-03",
    readingMinutes: 9,
    topic: "Security",
    keywords: [
      "quishing",
      "fake qr code scam",
      "how to tell if a qr code is safe",
      "qr code sticker scam",
      "qr code phishing",
      "qr code security",
    ],
  },
  {
    slug: "how-to-create-qr-code-for-website",
    title: "How to Create a QR Code for a Website URL (Free, Step-by-Step)",
    description:
      "A practical guide to creating a free QR code for a website URL - clean https links, optional UTM tags, static vs dynamic, size and contrast, testing on iPhone and Android, print tips, and common mistakes.",
    date: "2026-11-18",
    readingMinutes: 10,
    topic: "Guide",
    keywords: [
      "how to create a qr code for a website",
      "qr code for website url",
      "make a qr code for a link",
      "free qr code for website",
      "create qr code for url",
      "website qr code generator",
      "qr code for a website link",
      "how to make a qr code for a website",
      "free website qr code",
      "generate qr code from url",
    ],
  },
  {
    slug: "how-to-make-qr-code-for-google-maps-location",
    title:
      "How to Make a QR Code for a Google Maps Location (Free, Step-by-Step)",
    description:
      "How to make a QR code for a Google Maps location - copy the share link on desktop, Android, or iPhone (maps.app.goo.gl), choose a Business Profile listing or dropped pin, use GPS coordinates for trailheads and venues, then create a free location QR code in Vyntrix QR Studio.",
    date: "2026-11-20",
    readingMinutes: 10,
    topic: "Guide",
    keywords: [
      "google maps qr code",
      "location qr code",
      "qr code for address",
      "qr code for directions",
      "google maps qr code generator free",
      "how to create a qr code for a location",
      "qr code for business location",
      "share location qr code",
      "gps coordinates qr code",
      "google maps share link",
      "qr code for google business profile",
      "qr code for event venue",
      "qr code to open google maps",
      "static vs dynamic location qr code",
      "scan qr code for directions",
    ],
  },
  {
    slug: "which-agency-issues-upc-codes-and-branded-qr-codes",
    title: "Who Issues UPC Codes and Branded QR Codes? GS1 vs QR Generators",
    description:
      "GS1 issues UPC barcodes and GTINs. No agency issues branded QR codes — you design those in a QR generator. How the two fit together for Sunrise 2027.",
    date: "2026-11-24",
    readingMinutes: 11,
    topic: "Packaging",
    relatedGuideSlug: "qr-code-for-product-packaging",
    keywords: [
      "upc codes and qr codes",
      "gs1 upc barcode",
      "gs1 us",
      "gtin",
      "branded qr code",
      "qr code with logo",
      "gs1 digital link qr code",
      "sunrise 2027",
      "2d barcode on packaging",
      "product barcode",
      "upc vs qr code",
      "how to get a upc code",
      "qr code for product packaging",
      "custom qr code generator",
    ],
  },
  {
    slug: "how-to-make-qr-code-for-waze-location",
    title: "How to Make a QR Code for a Waze Location (Free, Step-by-Step)",
    description:
      "How to make a QR code for a Waze location - copy a Waze share drive link from Live Map, or build a waze.com/ul deep link with ll=lat,lon&navigate=yes, then create a free Waze location QR code in Vyntrix QR Studio for events, storefronts, and directions.",
    date: "2026-11-25",
    readingMinutes: 10,
    topic: "Guide",
    relatedGuideSlug: "qr-code-for-real-estate",
    keywords: [
      "waze qr code",
      "qr code for waze location",
      "waze location qr code generator",
      "how to make qr code for waze location",
      "waze share drive link",
      "how to share a location on waze",
      "waze live map link",
      "waze deep link",
      "waze.com/ul",
      "qr code to open waze",
      "qr code for directions",
      "gps coordinates qr code",
      "waze vs google maps qr code",
      "location qr code for events",
    ],
  },
  {
    slug: "how-to-make-paypal-qr-code",
    title: "How to Make a PayPal QR Code for Payments (Free, Step-by-Step)",
    description:
      "How to make a QR code for PayPal payments - use PayPal's business app QR or turn your PayPal.Me link into a branded, print-ready static QR code in Vyntrix QR Studio. Covers market stalls, tip jars, invoices, testing, and anti-quishing tips.",
    date: "2026-11-26",
    readingMinutes: 10,
    topic: "Guide",
    relatedGuideSlug: "static-vs-dynamic-qr-code",
    keywords: [
      "PayPal QR code",
      "PayPal payment QR code",
      "how to make qr code payment with paypal",
      "PayPal.Me QR code",
      "QR code for PayPal payments",
      "accept payments with QR code",
      "contactless payment QR code",
      "PayPal Business app QR code",
      "QR code for tips and donations",
      "is it safe to pay with a QR code",
    ],
  },
  {
    slug: "how-to-make-email-qr-code",
    title: "How to Make an Email QR Code (Free, Step-by-Step)",
    description:
      "How to make an email QR code that opens a pre-filled email draft when scanned. Create a free mailto QR code with address, subject, and body in Vyntrix QR Studio - works on iPhone and Android for feedback forms, support requests, RSVPs, and more.",
    date: "2026-11-27",
    readingMinutes: 8,
    topic: "How-to",
    relatedGuideSlug: "qr-code-for-email-signature",
    keywords: [
      "email QR code",
      "email QR code generator",
      "how to make an email QR code",
      "mailto QR code",
      "QR code for email address",
      "pre-filled email QR code",
      "scan QR code to send email",
      "free email QR code generator",
      "QR code with email subject and body",
      "static vs dynamic email QR code",
    ],
  },
  {
    slug: "how-to-make-sms-qr-code",
    title: "How to Make an SMS QR Code (Free, Step-by-Step)",
    description:
      "How to make a QR code that sends a text: create a free SMS QR code (SMSTO format) with a pre-filled text message in Vyntrix QR Studio. Covers text to join, support, feedback, iPhone and Android scanning, and static vs dynamic SMS QR codes.",
    date: "2026-12-03",
    readingMinutes: 9,
    topic: "How-to",
    relatedGuideSlug: "vcard-qr-code",
    keywords: [
      "sms qr code",
      "sms qr code generator",
      "text message qr code",
      "how to make a qr code that sends a text",
      "qr code to send a text message",
      "pre-filled text message qr code",
      "SMSTO qr code format",
      "free sms qr code generator",
      "scan qr code to text",
      "text to join qr code",
      "sms qr code on iphone",
      "static vs dynamic sms qr code",
    ],
  },
  {
    slug: "how-to-make-phone-number-qr-code",
    title: "How to Make a Phone Number QR Code (Free, Step-by-Step)",
    description:
      "How to make a phone number QR code that dials when scanned: create a free call QR code (tel: format) in Vyntrix QR Studio. Covers international phone number format, click to call use cases, phone vs SMS vs vCard, and static vs dynamic phone QR codes.",
    date: "2026-12-04",
    readingMinutes: 9,
    topic: "How-to",
    relatedGuideSlug: "vcard-qr-code",
    keywords: [
      "phone number qr code",
      "qr code for phone number",
      "call qr code",
      "qr code to call a phone number",
      "how to make a qr code for a phone number",
      "tel qr code",
      "click to call qr code",
      "scan qr code to call",
      "free phone qr code generator",
      "qr code for business phone number",
      "international phone number format for qr code",
      "phone qr code vs vcard qr code",
      "static vs dynamic phone qr code",
    ],
  },
  {
    slug: "how-to-make-zoom-meeting-qr-code",
    title: "How to Make a Zoom Meeting QR Code (Free, Step-by-Step)",
    description:
      "How to make a QR code for a Zoom meeting: copy the Zoom invite join link (meeting ID and passcode embedded), then create a free zoom meeting link QR code in Vyntrix QR Studio. Covers webinars, registration links, recurring meetings, static vs dynamic, and scan to join on phone.",
    date: "2026-12-07",
    readingMinutes: 9,
    topic: "How-to",
    relatedGuideSlug: "qr-code-for-event-tickets",
    keywords: [
      "zoom qr code",
      "qr code for zoom meeting",
      "how to make a qr code for a zoom meeting",
      "zoom meeting link qr code",
      "zoom invite qr code",
      "scan qr code to join zoom meeting",
      "join zoom meeting with qr code on phone",
      "zoom webinar qr code",
      "zoom registration link qr code",
      "zoom meeting id and passcode",
      "recurring zoom meeting qr code",
      "dynamic qr code for zoom link",
      "qr code for virtual event or online class",
    ],
  },
  {
    slug: "how-to-make-venmo-qr-code",
    title: "How to Make a Venmo QR Code (Free, Step-by-Step)",
    description:
      "How to make a Venmo QR code: copy your venmo.com/u username link, then create a free Venmo payment link QR code in Vyntrix QR Studio. Covers Venmo QR code for business, print Venmo QR code signs, logos, testing, and Venmo vs PayPal QR codes.",
    date: "2026-12-09",
    readingMinutes: 9,
    topic: "How-to",
    relatedGuideSlug: "static-vs-dynamic-qr-code",
    keywords: [
      "venmo qr code",
      "how to make a venmo qr code",
      "venmo qr code generator",
      "how to get my venmo qr code",
      "venmo qr code for business",
      "print venmo qr code",
      "venmo payment link qr code",
      "venmo.com/u username link",
      "scan venmo qr code to pay",
      "venmo qr code sign",
      "venmo business profile qr code",
      "accept venmo payments with a qr code",
      "venmo qr code not working",
      "venmo vs paypal qr code",
      "custom venmo qr code with logo",
    ],
  },
  {
    slug: "how-to-make-telegram-qr-code",
    title: "How to Make a Telegram QR Code (Profile, Group, Channel)",
    description:
      "How to make a QR code for Telegram: copy a t.me link for a profile, group, channel, or bot, then create a free telegram QR code in Vyntrix QR Studio. Covers invite links, Telegram's own QR, logos, and print.",
    date: "2026-12-11",
    readingMinutes: 9,
    topic: "How-to",
    relatedGuideSlug: "qr-code-for-whatsapp",
    keywords: [
      "telegram qr code",
      "how to make a qr code for telegram",
      "telegram qr code generator",
      "telegram group qr code",
      "telegram channel qr code",
      "qr code for telegram channel",
      "telegram invite link qr code",
      "t.me link qr code",
      "share telegram profile with qr code",
      "telegram username link",
      "scan telegram qr code",
      "telegram bot qr code",
      "add contact by qr code on telegram",
      "free qr code with logo",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogPostsForGuide(guideSlug: string) {
  return blogPosts.filter((p) => p.relatedGuideSlug === guideSlug);
}

export function blogPostUrl(slug: string) {
  return `${siteConfig.url}/blog/${slug}`;
}
