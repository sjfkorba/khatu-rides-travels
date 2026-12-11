// app/about-us/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Car,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Code2,
  FileCheck2,
  Headset,
  IndianRupee,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plane,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";

/* =========================================================
   SITE & BRANCH CONFIGURATION (NON-WWW CANONICAL SYNCED)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/about-us`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const KORBA_PHONE_TEL = "+919893694232";
const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const RAIPUR_PHONE_TEL = "+919244137353";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const WHATSAPP = "919244137353";
const EMAIL = "khaturides@gmail.com";

/* =========================================================
   METADATA (SEO, AEO & GEO)
========================================================= */

export const metadata: Metadata = {
  title:
    "About Khatu Rides Travels Co. | 10+ Years Trusted Taxi Service in Korba, Raipur & Chhattisgarh",

  description:
    "Discover Khatu Rides Travels Co. (khaturidescg.in), founded by Shatrughan Sharma with 10+ years of trusted taxi service experience in Chhattisgarh. Book 24/7 one-way cabs, round trips, Raipur & Jharsuguda airport transfers, and GST corporate rentals across Korba, Raipur, Bilaspur, Raigarh, Ambikapur & Jagdalpur.",

  keywords: [
    "Khatu Rides Travels Co.",
    "Khatu Rides Travels Korba",
    "Khatu Rides One-Way Taxi Raipur",
    "Shatrughan Sharma Khatu Rides",
    "best taxi service in Chhattisgarh",
    "trusted cab service in Korba",
    "best cab booking in Raipur",
    "taxi service in Bilaspur",
    "taxi service in Raigarh",
    "taxi service in Ambikapur",
    "taxi service in Jagdalpur",
    "taxi service in Durg Bhilai",
    "Swami Vivekananda Airport Raipur taxi",
    "Jharsuguda Airport to Korba cab",
    "one way taxi Chhattisgarh zero return fare",
    "corporate cab rental NTPC BALCO SECL JSPL",
    "Raipur to Korba taxi",
    "Korba to Raipur taxi",
    "Raipur to Bilaspur taxi",
    "Bilaspur to Raipur taxi",
  ],

  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-IN": PAGE_URL,
    },
  },

  other: {
    "geo.region": "IN-CT",
    "geo.placename":
      "Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, Durg, Bhilai, Jharsuguda",
    "geo.position": "22.3595;82.7501",
    ICBM: "22.3595, 82.7501",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    title:
      "About Khatu Rides Travels Co. | 10+ Years of Trusted Taxi Service in Chhattisgarh",
    description:
      "10+ years of offline taxi trust in Korba & Raipur, now engineered into a fast online cab booking platform. Transparent fares, 4.9★ customer rating & zero hidden charges.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. - Trusted Taxi Service in Chhattisgarh",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "About Khatu Rides Travels Co. | Trusted Cab Service in Chhattisgarh",
    description:
      "10+ years of offline transport experience in Korba & Raipur, built into a modern 24/7 one-way & airport taxi platform.",
    images: [OG_IMAGE],
  },
};

const whatsappMessage = encodeURIComponent(
  "Hello Khatu Rides Travels Co., I visited your About page and want to enquire about a cab booking."
);

const trustCards = [
  {
    icon: Award,
    title: "10+ Years Experience",
    text: "Over a decade of hands-on offline taxi, fleet, and highway logistics experience across Chhattisgarh.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Fares",
    text: "Clear upfront pricing with zero return fare on one-way drops and no surprise driver charges.",
  },
  {
    icon: Car,
    title: "Verified AC Fleet",
    text: "Sanitized Swift Dzire, Maruti Ertiga, Toyota Innova Crysta & Scorpio with commercial permits.",
  },
  {
    icon: Users,
    title: "4.9★ Customer Trust",
    text: "Direct human dispatch from Korba HQ & Raipur Airport Hub with 24/7 trip coordination.",
  },
];

const serviceCards = [
  {
    icon: Navigation,
    title: "One Way Taxi",
    text: "Book a single-side one-way cab across Korba, Raipur, Bilaspur, Raigarh, Ambikapur & Durg-Bhilai without paying return fare.",
    href: "/cab-service/korba-to-raipur",
    label: "Explore One Way Taxi",
  },
  {
    icon: Route,
    title: "Round Trip & Tours",
    text: "Comfortable multi-day round-trip cabs for family holidays, weddings, Mainpat, Amarkantak, Bastar, Varanasi & Ayodhya.",
    href: "/cab-service/raipur-to-bilaspur",
    label: "Explore Round Trip",
  },
  {
    icon: Plane,
    title: "Airport Taxi",
    text: "Flight-tracked 24/7 pickups and drops for Swami Vivekananda Airport Raipur (RPR), Jharsuguda (JRG) & Bilaspur (PAB).",
    href: "/airport-taxi/raipur-airport-to-korba",
    label: "Explore Airport Taxi",
  },
  {
    icon: Car,
    title: "Fleet & Corporate",
    text: "Compare Swift Dzire, Maruti Ertiga, Toyota Innova Crysta & Scorpio for daily, outstation, and GST-billed corporate travel.",
    href: "/fleet",
    label: "Explore Cab Fleet",
  },
];

const cityLinks = [
  {
    city: "Korba",
    href: "/cab-service/korba-to-raipur",
    description:
      "Head Office at Bus Stand Road • BALCO, NTPC Jamnipali, Dipka & Gevra cabs",
  },
  {
    city: "Raipur",
    href: "/cab-service/raipur-to-korba",
    description:
      "Swami Vivekananda Airport (Mana), Station Road & Nava Raipur one-way hub",
  },
  {
    city: "Bilaspur",
    href: "/cab-service/bilaspur-to-raipur",
    description:
      "Bilaspur Junction, Uslapur, High Court Bodri & Chakarbhata Airport cabs",
  },
  {
    city: "Raigarh",
    href: "/cab-service/raigarh-to-raipur",
    description:
      "JSPL Jindal Nagar, Raigarh Station, Tamnar & Jharsuguda corridor taxis",
  },
  {
    city: "Ambikapur",
    href: "/cab-service/ambikapur-to-raipur",
    description:
      "Darima Airport, Mainpat, Surajpur, Renukoot & Varanasi interstate cabs",
  },
  {
    city: "Jagdalpur",
    href: "/cab-service/jagdalpur-to-raipur",
    description:
      "Bastar, Chitrakote Waterfall, NMDC Nagarnar & Raipur Airport transfers",
  },
  {
    city: "Durg",
    href: "/cab-service/durg-to-korba",
    description:
      "Durg Junction, NH-53 corridor & direct one-way outstation cab service",
  },
  {
    city: "Bhilai",
    href: "/cab-service/bhilai-to-korba",
    description:
      "Supela, Civic Centre, BSP Township & Raipur Airport transfer cabs",
  },
];

const routeLinks = [
  {
    label: "Korba to Raipur One-Way Taxi",
    href: "/cab-service/korba-to-raipur",
  },
  {
    label: "Raipur to Korba One-Way Taxi",
    href: "/cab-service/raipur-to-korba",
  },
  {
    label: "Raipur to Bilaspur Cab Service",
    href: "/cab-service/raipur-to-bilaspur",
  },
  {
    label: "Bilaspur to Korba Outstation Cab",
    href: "/cab-service/bilaspur-to-korba",
  },
  {
    label: "Ambikapur to Raipur One-Way Cab",
    href: "/cab-service/ambikapur-to-raipur",
  },
  {
    label: "Raipur Airport to Korba Taxi",
    href: "/airport-taxi/raipur-airport-to-korba",
  },
];

const comparisonRows = [
  {
    feature: "One-Way Pricing",
    khatu: "Single-side fare only (zero return charge)",
    others: "Often adds hidden return allowance or surge fees",
  },
  {
    feature: "Dispatch & Accountability",
    khatu: "Direct Korba HQ (+91 98936 94232) & Raipur Hub (+91 92441 37353)",
    others: "Automated call centers with last-minute driver cancellations",
  },
  {
    feature: "Toll & Interstate Tax Clarity",
    khatu: "100% itemized upfront before trip confirmation",
    others: "Surprise add-ons demanded mid-journey",
  },
  {
    feature: "Corporate & PSU Billing",
    khatu: "GST invoices & duty slips for NTPC, BALCO, SECL, JSPL & NMDC",
    others: "Limited support for local industrial gate compliance",
  },
];

const faqs = [
  {
    question: "How long has Khatu Rides Travels Co. been providing taxi services?",
    answer:
      "Khatu Rides Travels Co. has more than 10 years of practical experience in offline taxi, commercial fleet, and highway travel services in Korba and across Chhattisgarh. That established offline operation is now integrated into our online booking platform at khaturidescg.in.",
  },
  {
    question: "Who is the founder of Khatu Rides Travels Co.?",
    answer:
      "Khatu Rides Travels Co. was founded by Shatrughan Sharma, an experienced Korba-based transport entrepreneur who began learning software development in 2019 to build a transparent, customer-first digital cab booking platform for Chhattisgarh travellers.",
  },
  {
    question: "Where are Khatu Rides Travels Co. offices and dispatch hubs located?",
    answer:
      "Our Head Office is located at Bus Stand Road, Korba, Chhattisgarh (495684) reachable at +91 98936 94232, and our Raipur Airport & One-Way Hub operates near Swami Vivekananda Airport (Mana) & Station Road, Raipur (492001) reachable at +91 92441 37353.",
  },
  {
    question: "Does Khatu Rides Travels Co. charge return fare on one-way trips?",
    answer:
      "No. On dedicated one-way intercity routes—such as Korba to Raipur, Raipur to Bilaspur, Ambikapur to Raipur, Raigarh to Raipur, and Raipur Airport transfers—you pay strictly for the single-side drop with zero return fare.",
  },
  {
    question: "Do you provide GST invoices for corporate, hospital, and PSU travel?",
    answer:
      "Yes. We supply verified commercial sedans and SUVs (Swift Dzire, Maruti Ertiga, Toyota Innova Crysta, Mahindra Scorpio) with GST-compliant invoices for corporate houses, hotels, hospitals, and PSU units including NTPC, BALCO, SECL, JSPL, and NMDC.",
  },
  {
    question: "Which cities and airports are covered 24/7?",
    answer:
      "We operate 24/7 across Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, Durg, Bhilai, Champa, Dipka, Gevra, Katghora, Jharsuguda, Sambalpur, Ranchi, Varanasi, and Ayodhya, including pickups/drops at Raipur Airport (RPR), Jharsuguda Airport (JRG), Bilaspur (PAB), and Darima Ambikapur.",
  },
];

export default function AboutUsPage() {
  // Unified SEO + AEO + GEO Schema (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "About Khatu Rides Travels Co. | 10+ Years Trusted Taxi Service in Chhattisgarh",
        description:
          "Learn about Khatu Rides Travels Co., founded by Shatrughan Sharma in Korba, Chhattisgarh. Over 10 years of trusted taxi, one-way cab, airport transfer, and corporate fleet service.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        mainEntity: {
          "@id": `${PAGE_URL}#localbusiness`,
        },
        breadcrumb: {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "main p"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${PAGE_URL}#localbusiness`,
        name: BUSINESS_NAME,
        alternateName: [
          "Khatu Rides Travels",
          "Khatu Rides Taxi Service Korba",
          "Khatu Rides One-Way Taxi Raipur",
        ],
        image: OG_IMAGE,
        logo: `${SITE_URL}/new_logo.png`,
        url: PAGE_URL,
        telephone: "+91-9893694232",
        email: EMAIL,
        priceRange: "₹₹",
        founder: {
          "@type": "Person",
          name: "Shatrughan Sharma",
          jobTitle: "Founder",
          worksFor: {
            "@id": `${PAGE_URL}#localbusiness`,
          },
        },
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "72",
          bestRating: "5",
          worstRating: "1",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Bus Stand Road",
          addressLocality: "Korba",
          addressRegion: "Chhattisgarh",
          postalCode: "495684",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 22.3595,
          longitude: 82.7501,
        },
        description:
          "Khatu Rides Travels Co. provides 24/7 one-way taxi, round trip cab, airport transfer, and GST corporate cab services across Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, and neighbouring states.",
        areaServed: [
          { "@type": "State", name: "Chhattisgarh" },
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Raipur" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Raigarh" },
          { "@type": "City", name: "Ambikapur" },
          { "@type": "City", name: "Jagdalpur" },
          { "@type": "City", name: "Durg" },
          { "@type": "City", name: "Bhilai" },
          { "@type": "City", name: "Jharsuguda" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="about-page-animated min-h-screen overflow-hidden bg-[#F8FAFC] text-slate-950">
      {/* ============================================================
          UNIFIED SEO + AEO + GEO STRUCTURED DATA
      ============================================================ */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="relative overflow-hidden bg-[#071A3A] text-white">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-amber-400/15 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full bg-blue-500/15 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(245,196,0,0.14),transparent_35%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-300"
          >
            <Link href="/" className="transition hover:text-amber-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-300">About Khatu Rides Travels Co.</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr]">
            {/* Hero Copy */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-[#071A3A]">
                    <Award size={13} />
                  </span>

                  <span className="text-[9px] font-black uppercase tracking-[.18em] text-amber-300">
                    10+ Years of Taxi Service Experience
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-bold text-white">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  4.9★ Rated (72+ Reviews)
                </span>
              </div>

              <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.05] tracking-[-.03em] sm:text-5xl lg:text-7xl">
                More Than A Cab.
                <span className="block bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
                  A Journey Built On Trust.
                </span>
              </h1>

              <p className="mt-6 max-w-3xl text-sm font-medium leading-7 text-slate-200 sm:text-base sm:leading-8 lg:text-lg">
                <strong>{BUSINESS_NAME}</strong> is a customer-focused taxi and
                commercial fleet operator built on more than a decade of
                real-world offline transport experience across Korba, Raipur,
                Bilaspur, Raigarh, Ambikapur, Jagdalpur, and neighbouring
                states. From one-way intercity drops to flight-tracked airport
                transfers and GST corporate rentals, our promise is simple —
                make every journey punctual, transparent, and dependable.
              </p>

              <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-slate-400 sm:text-base">
                Today, that decade of ground-level fleet expertise powers our
                modern online cab booking platform at{" "}
                <strong className="text-amber-300">khaturidescg.in</strong>.
              </p>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-7 text-xs font-black uppercase tracking-[.12em] text-white shadow-[0_14px_35px_rgba(37,211,102,.24)] transition-all hover:-translate-y-1 hover:bg-[#20bd5b] active:scale-[.98]"
                >
                  <MessageCircle size={19} />
                  Book On WhatsApp
                  <ArrowRight size={15} />
                </a>

                <a
                  href={`tel:${KORBA_PHONE_TEL}`}
                  className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-amber-400 px-7 text-xs font-black uppercase tracking-[.12em] text-[#071A3A] shadow-[0_14px_35px_rgba(245,196,0,.20)] transition-all hover:-translate-y-1 hover:bg-amber-300 active:scale-[.98]"
                >
                  <Phone size={18} />
                  Korba HQ: {KORBA_PHONE_DISPLAY}
                </a>
              </div>

              {/* Hero Trust */}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400" />
                  <span className="text-[10px] font-bold text-slate-300">
                    10+ Years Offline Trust
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400" />
                  <span className="text-[10px] font-bold text-slate-300">
                    Zero Return Fare on One-Way
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400" />
                  <span className="text-[10px] font-bold text-slate-300">
                    GST Billing &amp; Verified Chauffeurs
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Brand Card */}
            <div className="relative">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-[34px] border border-white/15 bg-white/[.07] p-5 shadow-[0_30px_100px_rgba(0,0,0,.30)] backdrop-blur-xl sm:p-7">
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-amber-400/15 blur-3xl" />

                {/* Logo */}
                <div className="relative flex items-center justify-center rounded-[26px] bg-white p-5 shadow-xl">
                  <img
                    src="/new_logo.png"
                    alt="Khatu Rides Travels Co. Logo"
                    className="h-auto max-h-[120px] w-full object-contain"
                  />
                </div>

                {/* Experience */}
                <div className="relative mt-5 rounded-[24px] border border-white/10 bg-[#0B234B] p-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-[.2em] text-amber-400">
                        Verified Track Record
                      </p>

                      <p className="mt-1 text-5xl font-black tracking-tight text-white">
                        10+
                      </p>

                      <p className="text-xs font-bold text-slate-300">
                        Years in Taxi &amp; Commercial Fleet Services
                      </p>
                    </div>

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400 text-[#071A3A] shadow-lg">
                      <Award size={30} />
                    </div>
                  </div>
                </div>

                {/* Verified Rating & Dual Dispatch Card */}
                <div className="about-hover-card relative mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.06] p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                    <ShieldCheck size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-black text-white">
                      4.9★ Rated Customer-First Service
                    </p>

                    <p className="mt-0.5 text-[10px] font-bold text-slate-300">
                      24/7 Dispatch: Korba HQ &amp; Raipur Airport Hub
                    </p>
                  </div>
                </div>

                {/* Philosophy */}
                <div className="relative mt-3 rounded-2xl border border-amber-400/25 bg-amber-400/10 p-4">
                  <p className="text-[10px] font-black uppercase tracking-[.15em] text-amber-300">
                    Our Core Promise
                  </p>

                  <p className="mt-1 text-sm font-bold leading-6 text-white">
                    Fair Fare. Punctual Pickup. Zero Hidden Surprises.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          EXPERIENCE STRIP
      ============================================================ */}

      <section className="relative -mt-1 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,.08)] sm:grid-cols-2 lg:grid-cols-4">
            {trustCards.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`group p-5 sm:p-6 ${
                    index < trustCards.length - 1
                      ? "border-b border-slate-100 lg:border-b-0 lg:border-r"
                      : ""
                  } ${
                    index === 1
                      ? "sm:border-r sm:border-slate-100 lg:border-r"
                      : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition-all group-hover:bg-amber-400 group-hover:text-[#071A3A]">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h2 className="text-sm font-black text-slate-950">
                        {item.title}
                      </h2>

                      <p className="mt-1.5 text-[11px] font-medium leading-5 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          DUAL DISPATCH HUBS BANNER (GEO LOCAL AUTHORITY)
      ============================================================ */}

      <section className="border-b border-slate-200 bg-white pb-12 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {/* Korba Head Office */}
            <div className="flex flex-col justify-between rounded-[26px] border border-slate-200 bg-slate-50 p-6 sm:p-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-amber-800">
                  <Building2 size={13} /> Head Office • North Chhattisgarh Hub
                </div>
                <h2 className="mt-3 text-xl font-black text-slate-950 sm:text-2xl">
                  Khatu Rides Taxi Service — Korba
                </h2>
                <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                  <strong>Address:</strong> Bus Stand Road, Korba, Chhattisgarh
                  – 495684. Covering Transport Nagar, Kosabadi, MP Nagar,
                  Niharika, BALCO Township, NTPC Jamnipali, SECL Dipka, Gevra,
                  Kusmunda, Katghora &amp; Champa.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`tel:${KORBA_PHONE_TEL}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071A3A] px-4 py-2.5 text-xs font-black text-amber-400 transition hover:bg-[#063B8F] hover:text-white"
                >
                  <Phone size={14} />
                  Call {KORBA_PHONE_DISPLAY}
                </a>
                <Link
                  href="/cab-service/korba-to-raipur"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-amber-400"
                >
                  Korba Cabs <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Raipur Airport Hub */}
            <div className="flex flex-col justify-between rounded-[26px] border border-slate-200 bg-slate-50 p-6 sm:p-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#063B8F]">
                  <Plane size={13} /> Airport &amp; Central Chhattisgarh Hub
                </div>
                <h2 className="mt-3 text-xl font-black text-slate-950 sm:text-2xl">
                  Khatu Rides One-Way Taxi — Raipur
                </h2>
                <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                  <strong>Hub Location:</strong> Swami Vivekananda Airport
                  (Mana) &amp; Station Road, Raipur – 492001. Covering Mana
                  Airport, Raipur Junction, Telibandha, Tatibandh, Nava Raipur
                  Atal Nagar, AIIMS, Durg-Bhilai &amp; Bilaspur routes.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`tel:${RAIPUR_PHONE_TEL}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#063B8F] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#071A3A]"
                >
                  <Phone size={14} />
                  Call {RAIPUR_PHONE_DISPLAY}
                </a>
                <Link
                  href="/airport-taxi/raipur-airport-to-korba"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-amber-400"
                >
                  Airport Transfers <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          OUR STORY
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-[.75fr_1.25fr]">
            {/* Section Intro */}
            <div className="lg:sticky lg:top-24">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-2 text-[9px] font-black uppercase tracking-[.18em] text-amber-700">
                <Sparkles size={13} />
                Our Story
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Built Offline.
                <span className="block text-amber-500">
                  Built With Experience.
                </span>
              </h2>

              <p className="mt-5 text-sm font-medium leading-7 text-slate-500">
                Khatu Rides Travels Co. did not begin as a website. It began
                with real customers, real roads, and real travel requirements.
              </p>
            </div>

            {/* Story */}
            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,.06)] sm:p-8 lg:p-10">
              <div className="space-y-7 text-sm font-medium leading-8 text-slate-600">
                <p>
                  For more than{" "}
                  <strong className="font-black text-slate-950">10 years</strong>,
                  Khatu Rides Travels Co. has been serving customers through
                  offline taxi, commercial vehicle, and logistics operations.
                  Over the years, we have understood that a taxi service is not
                  simply about sending a car from one city to another — it is
                  about being dependable when a customer has somewhere important
                  to reach.
                </p>

                <p>
                  A family travelling between cities, a passenger catching a
                  flight from Swami Vivekananda Airport Raipur or Veer Surendra
                  Sai Airport Jharsuguda, an executive visiting NTPC, BALCO,
                  SECL, or JSPL, or a customer booking a one-way taxi from Korba
                  to Bilaspur or Raipur — every journey has a specific
                  requirement. Our expertise comes from solving these exact
                  requirements on the ground every day.
                </p>

                <p>
                  That experience is now transformed into a modern{" "}
                  <strong className="font-black text-slate-950">
                    online cab booking platform
                  </strong>
                  , making it effortless for travellers to explore routes,
                  compare vehicles, verify transparent fares, and connect with
                  our dispatch team directly.
                </p>

                <p>
                  Our objective is not to compete on fake discount gimmicks. Our
                  objective is to bring the accountability of an established
                  Chhattisgarh travel operator into a fast, transparent digital
                  booking experience.
                </p>
              </div>

              {/* Story Highlight */}
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#071A3A] p-5 text-white">
                  <p className="text-3xl font-black">10+</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-slate-300">
                    Years Experience
                  </p>
                </div>

                <div className="rounded-2xl bg-amber-400 p-5 text-[#071A3A]">
                  <p className="text-3xl font-black">2019</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-[#071A3A]/75">
                    Coding Journey Started
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-100 p-5 text-slate-950">
                  <p className="text-3xl font-black">24/7</p>
                  <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                    Korba &amp; Raipur Dispatch
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FOUNDER STORY
      ============================================================ */}

      <section className="relative overflow-hidden bg-white">
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-amber-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
            {/* Founder Visual */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-[34px] bg-[#071A3A] p-7 shadow-[0_25px_80px_rgba(7,26,58,.18)] sm:p-10">
                <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-amber-400/10 blur-3xl" />

                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-[26px] bg-amber-400 text-[#071A3A] shadow-xl">
                    <Code2 size={42} />
                  </div>

                  <p className="mt-8 text-[9px] font-black uppercase tracking-[.22em] text-amber-400">
                    Founder &amp; Builder
                  </p>

                  <h2 className="mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl">
                    Shatrughan
                    <span className="block text-amber-400">Sharma</span>
                  </h2>

                  <p className="mt-5 text-sm font-medium leading-7 text-slate-300">
                    Founder, Khatu Rides Travels Co. (Korba, Chhattisgarh)
                  </p>

                  <div className="mt-8 space-y-3">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-amber-400">
                        <Award size={17} />
                      </div>

                      <div>
                        <p className="text-[10px] font-black text-white">
                          Travel &amp; Fleet Operations
                        </p>
                        <p className="text-[9px] text-slate-400">
                          10+ years of offline service in Korba &amp; CG
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-amber-400">
                        <Code2 size={17} />
                      </div>

                      <div>
                        <p className="text-[10px] font-black text-white">
                          Self-Taught Full-Stack Builder
                        </p>
                        <p className="text-[9px] text-slate-400">
                          Started coding in 2019 to digitize local travel
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Story */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-2 text-[9px] font-black uppercase tracking-[.18em] text-[#063B8F]">
                <Code2 size={13} />
                The Person Behind The Platform
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                A Travel Business Owner
                <span className="block text-[#063B8F]">
                  Who Learned To Build His Own Technology.
                </span>
              </h2>

              <div className="mt-6 space-y-5 text-sm font-medium leading-8 text-slate-600">
                <p>
                  Khatu Rides Travels Co. is founded by{" "}
                  <strong className="font-black text-slate-950">
                    Shatrughan Sharma
                  </strong>
                  , whose journey represents the practical and entrepreneurial
                  spirit behind the company.
                </p>

                <p>
                  Shatrughan completed his education through a{" "}
                  <strong className="font-black text-slate-950">
                    Hindi-medium school
                  </strong>{" "}
                  and did not come from a traditional software-development
                  background. Instead of seeing that as a limitation, he decided
                  to learn a completely new skill from scratch.
                </p>

                <p>
                  In{" "}
                  <strong className="font-black text-slate-950">2019</strong>,
                  he began learning coding and gradually mastered how modern web
                  applications, live fare calculators, and digital dispatch
                  systems could elevate a traditional regional taxi business.
                </p>

                <p>
                  Rather than buying a generic template, he engineered{" "}
                  <strong className="font-black text-slate-950">
                    khaturidescg.in
                  </strong>{" "}
                  around the real routes, industrial corridors, and transparent
                  one-way fare needs of Chhattisgarh passengers.
                </p>
              </div>

              {/* Founder Quote */}
              <div className="mt-8 rounded-[26px] border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-6 sm:p-7">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-[#071A3A]">
                    <Target size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-black leading-6 text-slate-950 sm:text-base">
                      &ldquo;Technology should make the travel experience
                      simpler and more transparent — never confuse the
                      passenger with hidden conditions.&rdquo;
                    </p>

                    <p className="mt-2 text-[9px] font-black uppercase tracking-[.15em] text-amber-700">
                      Shatrughan Sharma • Founder
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          OFFLINE TO ONLINE
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[9px] font-black uppercase tracking-[.18em] text-slate-600 shadow-sm">
              <Sparkles size={13} className="text-amber-500" />
              From Offline Service To Online Booking
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Experience That Became A Platform
            </h2>

            <p className="mt-5 text-sm font-medium leading-7 text-slate-500 sm:text-base">
              The digital platform does not replace our personal accountability
              — it makes booking faster and clearer for every traveller.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm">
              <div className="absolute right-5 top-5 text-5xl font-black text-slate-100">
                01
              </div>

              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-[#071A3A]">
                <Car size={25} />
              </div>

              <p className="mt-6 text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                The Foundation
              </p>

              <h3 className="mt-2 text-xl font-black text-slate-950">
                10+ Years Offline Trust
              </h3>

              <p className="mt-3 text-xs font-medium leading-6 text-slate-500">
                Over a decade of serving families, airport travellers, and
                industrial townships across Korba, Bilaspur, and Raipur.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm">
              <div className="absolute right-5 top-5 text-5xl font-black text-slate-100">
                02
              </div>

              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#063B8F] text-white">
                <Code2 size={25} />
              </div>

              <p className="mt-6 text-[9px] font-black uppercase tracking-[.2em] text-[#063B8F]">
                2019 Onwards
              </p>

              <h3 className="mt-2 text-xl font-black text-slate-950">
                In-House Tech Engineering
              </h3>

              <p className="mt-3 text-xs font-medium leading-6 text-slate-500">
                Built from the ground up with route calculators, instant
                WhatsApp booking, and transparent billing workflows.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative overflow-hidden rounded-[30px] border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-7 shadow-sm">
              <div className="absolute right-5 top-5 text-5xl font-black text-amber-100">
                03
              </div>

              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-[#071A3A]">
                <Navigation size={25} />
              </div>

              <p className="mt-6 text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                Today
              </p>

              <h3 className="mt-2 text-xl font-black text-slate-950">
                24/7 Multi-Hub Cab Network
              </h3>

              <p className="mt-3 text-xs font-medium leading-6 text-slate-500">
                Instant one-way drops, airport transfers, and GST corporate
                rentals across 85+ cities and industrial hubs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          AEO COMPARISON TABLE: WHY TRAVELLERS CHOOSE KHATU RIDES
      ============================================================ */}

      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              The Khatu Rides Advantage
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Why Passengers &amp; Corporates Prefer Khatu Rides Travels Co.
            </h2>
            <p className="mt-3 text-sm font-medium leading-7 text-slate-500">
              How our direct regional fleet model compares against generic
              aggregator apps for Chhattisgarh highway and airport travel.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[24px] border border-slate-200 shadow-sm">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="bg-[#071A3A] text-xs font-black uppercase tracking-wider text-white">
                <tr>
                  <th className="px-6 py-4">Travel Factor</th>
                  <th className="px-6 py-4 text-amber-300">
                    Khatu Rides Travels Co.
                  </th>
                  <th className="px-6 py-4 text-slate-300">
                    Generic Cab Aggregators
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.feature}
                    className="transition-colors hover:bg-amber-50/40"
                  >
                    <td className="px-6 py-4 font-black text-slate-950">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 font-bold text-emerald-700">
                      ✓ {row.khatu}
                    </td>
                    <td className="px-6 py-4 text-slate-500">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================
          OUR SERVICE PHILOSOPHY
      ============================================================ */}

      <section className="bg-[#071A3A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-[9px] font-black uppercase tracking-[.18em] text-amber-300">
                <ShieldCheck size={13} />
                Our Service Philosophy
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Affordable Does Not Have To Mean
                <span className="block text-amber-400">Compromised.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm font-medium leading-7 text-slate-300">
                We do not want to win a booking simply by displaying a fake
                discount banner. We earn long-term customer trust by offering a
                fair one-way fare, clean AC cars, and reliable human support.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/[.05] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-[#071A3A]">
                  <IndianRupee size={23} />
                </div>

                <h3 className="mt-5 text-lg font-black">
                  Fair &amp; Affordable Pricing
                </h3>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                  Practical per-km and point-to-point one-way fares without
                  inflated return-trip penalties.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[.05] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                  <BadgeCheck size={23} />
                </div>

                <h3 className="mt-5 text-lg font-black">
                  No Misleading Discounts
                </h3>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                  Honest upfront quotes so you never face surprise driver or
                  toll demands after boarding.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[.05] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500 text-white">
                  <FileCheck2 size={23} />
                </div>

                <h3 className="mt-5 text-lg font-black">
                  GST &amp; Corporate Ready
                </h3>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                  Commercial-permit vehicles and GST invoicing for NTPC, BALCO,
                  SECL, JSPL, NMDC &amp; corporate clients.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[.05] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white">
                  <Headset size={23} />
                </div>

                <h3 className="mt-5 text-lg font-black">
                  24/7 Direct Dispatch
                </h3>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                  Direct phone and WhatsApp coordination from Korba &amp; Raipur
                  for early-morning flights and late-night arrivals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SERVICES
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                Taxi &amp; Travel Services
              </span>

              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                One Travel Partner.
                <span className="block text-amber-500">
                  Multiple Ways To Travel.
                </span>
              </h2>

              <p className="mt-4 text-sm font-medium leading-7 text-slate-500 sm:text-base">
                From a one-way taxi in Chhattisgarh to an airport transfer or a
                multi-day outstation tour, Khatu Rides Travels Co. is built
                around real passenger needs.
              </p>
            </div>

            <Link
              href="/fleet"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#071A3A] px-6 py-3.5 text-[9px] font-black uppercase tracking-[.12em] text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-[#063B8F]"
            >
              <Car size={14} />
              View Cab Fleet
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="about-stagger-grid mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceCards.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,.05)] transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_20px_50px_rgba(15,23,42,.10)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition-all group-hover:bg-amber-400 group-hover:text-[#071A3A]">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 text-lg font-black text-slate-950">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-xs font-medium leading-6 text-slate-500">
                    {service.text}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase tracking-[.14em] text-[#063B8F]">
                    {service.label}
                    <ArrowRight
                      size={12}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          CITY / LOCAL SEO
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[9px] font-black uppercase tracking-[.18em] text-slate-600">
              <MapPin size={13} className="text-amber-500" />
              Service Areas
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Taxi Service Across Chhattisgarh
            </h2>

            <p className="mt-4 text-sm font-medium leading-7 text-slate-500 sm:text-base">
              Khatu Rides Travels Co. operates 24/7 across all major cities,
              airports, and industrial corridors in Chhattisgarh — including
              Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, Durg, and
              Bhilai.
            </p>
          </div>

          <div className="about-stagger-grid mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cityLinks.map((city) => (
              <Link
                key={city.city}
                href={city.href}
                className="group rounded-[24px] border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_15px_40px_rgba(15,23,42,.07)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-400 group-hover:text-[#071A3A]">
                    <MapPin size={19} />
                  </div>

                  <ArrowRight
                    size={15}
                    className="mt-2 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-amber-500"
                  />
                </div>

                <h3 className="mt-5 text-base font-black text-slate-950">
                  Taxi Service in {city.city}
                </h3>

                <p className="mt-2 text-[11px] font-medium leading-5 text-slate-500">
                  {city.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          ROUTES SEO
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="rounded-[34px] border border-slate-200 bg-gradient-to-br from-[#FFF9E8] via-white to-[#F8FAFC] p-6 shadow-[0_20px_70px_rgba(15,23,42,.06)] sm:p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
              <div>
                <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                  Intercity Cab Booking
                </span>

                <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
                  Popular Taxi Routes
                  <span className="block text-[#063B8F]">
                    We Help Customers Travel Better.
                  </span>
                </h2>

                <p className="mt-5 text-sm font-medium leading-7 text-slate-500">
                  Explore our highest-demand one-way and airport taxi corridors
                  with upfront distance, travel time, and instant WhatsApp or
                  call booking.
                </p>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-500">
                  Popular routes include{" "}
                  <strong className="font-black text-slate-900">
                    Korba to Raipur taxi
                  </strong>
                  ,{" "}
                  <strong className="font-black text-slate-900">
                    Raipur to Korba taxi
                  </strong>
                  ,{" "}
                  <strong className="font-black text-slate-900">
                    Raipur to Bilaspur taxi
                  </strong>
                  ,{" "}
                  <strong className="font-black text-slate-900">
                    Ambikapur to Raipur taxi
                  </strong>
                  , and Raipur Airport transfers.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {routeLinks.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3A] text-amber-400">
                        <Route size={16} />
                      </span>

                      <span className="text-[11px] font-black text-slate-800">
                        {route.label}
                      </span>
                    </div>

                    <ArrowRight
                      size={14}
                      className="shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-amber-500"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          VALUES
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              What We Stand For
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              The Standards Behind Our Service
            </h2>
          </div>

          <div className="about-stagger-grid mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[28px] border border-slate-200 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-emerald-50 text-emerald-600">
                <ShieldCheck size={28} />
              </div>

              <h3 className="mt-5 text-lg font-black">Safe Travel</h3>

              <p className="mt-2 text-[11px] font-medium leading-5 text-slate-500">
                Verified highway drivers and regularly serviced AC vehicles.
              </p>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-blue-50 text-[#063B8F]">
                <Clock3 size={28} />
              </div>

              <h3 className="mt-5 text-lg font-black">Punctual Dispatch</h3>

              <p className="mt-2 text-[11px] font-medium leading-5 text-slate-500">
                On-time doorstep pickups for flights, trains, and meetings.
              </p>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-amber-50 text-amber-600">
                <IndianRupee size={28} />
              </div>

              <h3 className="mt-5 text-lg font-black">Fair Pricing</h3>

              <p className="mt-2 text-[11px] font-medium leading-5 text-slate-500">
                Zero return fare on one-way routes and transparent tolls.
              </p>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-orange-50 text-orange-600">
                <Star size={28} />
              </div>

              <h3 className="mt-5 text-lg font-black">4.9★ Trust</h3>

              <p className="mt-2 text-[11px] font-medium leading-5 text-slate-500">
                Long-term relationships with families and corporate clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          DETAILED SEO CONTENT
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="prose prose-slate max-w-none">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              About Our Taxi Service
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              A Trusted Taxi Service For Chhattisgarh Travel
            </h2>

            <div className="mt-7 space-y-6 text-sm font-medium leading-8 text-slate-600 sm:text-base">
              <p>
                <strong>{BUSINESS_NAME}</strong> is a premier taxi and
                commercial fleet service provider serving passengers across
                Chhattisgarh, Odisha, Jharkhand, Madhya Pradesh, Uttar Pradesh,
                Bihar, and Maharashtra. With more than 10 years of offline
                transport experience in Korba, we understand every practical
                detail involved in local, intercity, airport, and corporate
                travel.
              </p>

              <p>
                Our core services include{" "}
                <strong className="font-black text-slate-950">
                  one-way taxi, round-trip cab, airport pickup &amp; drop,
                  outstation tour packages, wedding car rental, and monthly
                  corporate fleet attachment
                </strong>
                . Travellers searching for a reliable{" "}
                <strong className="font-black text-slate-950">
                  taxi service in Korba, Raipur, Bilaspur, Raigarh, Ambikapur,
                  Jagdalpur, Durg, or Bhilai
                </strong>{" "}
                can book directly with our 24/7 dispatch desks.
              </p>

              <p>
                For air travellers, we specialize in flight-tracked transfers
                at{" "}
                <strong className="font-black text-slate-950">
                  Swami Vivekananda Airport Raipur (RPR), Veer Surendra Sai
                  Airport Jharsuguda (JRG), Bilasa Devi Kevat Airport Bilaspur
                  (PAB), and Maa Mahamaya Airport Ambikapur
                </strong>
                . For corporate and PSU clients—including NTPC Jamnipali/Sipat,
                BALCO, SECL Dipka/Gevra/Kusmunda, JSPL Raigarh, and NMDC
                Nagarnar—we provide GST-billed commercial sedans and SUVs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              Frequently Asked Questions
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              About Khatu Rides Travels Co.
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm transition open:border-amber-300 open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 sm:px-6">
                  <span className="text-sm font-black text-slate-950">
                    {faq.question}
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition-transform group-open:rotate-90">
                    <ChevronRight size={15} />
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 pb-5 pt-4 sm:px-6">
                  <p className="text-xs font-medium leading-6 text-slate-600 sm:text-sm">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FINAL CTA
      ============================================================ */}

      <section className="relative overflow-hidden bg-[#071A3A] text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-amber-400 text-[#071A3A] shadow-[0_15px_40px_rgba(245,196,0,.20)]">
            <Car size={28} />
          </div>

          <p className="mt-6 text-[9px] font-black uppercase tracking-[.22em] text-amber-400">
            Ready When You Are
          </p>

          <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-6xl">
            Book Your Next Journey With
            <span className="block text-amber-400">
              Khatu Rides Travels Co.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-7 text-slate-300 sm:text-base">
            One-Way Taxi • Round Trip Cab • Airport Transfer • Outstation Cab •
            GST Corporate Rentals
          </p>

          <p className="mx-auto mt-2 max-w-xl text-xs font-medium leading-6 text-slate-400">
            Korba HQ: {KORBA_PHONE_DISPLAY} | Raipur Airport Hub:{" "}
            {RAIPUR_PHONE_DISPLAY}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-8 text-xs font-black uppercase tracking-[.12em] text-white shadow-[0_15px_40px_rgba(37,211,102,.20)] transition-all hover:-translate-y-1 hover:bg-[#20bd5b] active:scale-[.98]"
            >
              <MessageCircle size={19} />
              WhatsApp Booking
              <ArrowRight size={15} />
            </a>

            <a
              href={`tel:${KORBA_PHONE_TEL}`}
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-amber-400 px-8 text-xs font-black uppercase tracking-[.12em] text-[#071A3A] shadow-[0_15px_40px_rgba(245,196,0,.18)] transition-all hover:-translate-y-1 hover:bg-amber-300 active:scale-[.98]"
            >
              <Phone size={18} />
              Call Korba HQ
            </a>

            <a
              href={`tel:${RAIPUR_PHONE_TEL}`}
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-8 text-xs font-black uppercase tracking-[.12em] text-white backdrop-blur transition-all hover:-translate-y-1 hover:bg-white/15 active:scale-[.98]"
            >
              <Phone size={18} />
              Call Raipur Hub
            </a>
          </div>

          {/* Bottom Trust */}
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-7">
            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
              <ShieldCheck size={14} className="text-emerald-400" />
              10+ Years Experience
            </span>

            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
              <IndianRupee size={14} className="text-amber-400" />
              Transparent Pricing
            </span>

            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
              <Navigation size={14} className="text-blue-400" />
              Chhattisgarh &amp; Interstate Routes
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}