// app/services/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Gem,
  MapPin,
  Navigation,
  Phone,
  Plane,
  Plus,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  TrainFront,
  Users,
  WalletCards,
} from "lucide-react";

import Navbar from "@/components/landing/Navbar";
import FareCalculator from "@/components/FareCalculator";
import TrackedCallButton from "@/components/TrackedCallButton";
import TrackedWhatsAppButton from "@/components/TrackedWhatsAppButton";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import Footer from "@/components/Footer";

/* =========================================================
   SITE & DUAL-HUB CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/services`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";

const RAIPUR_PHONE = "9244137353";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const KORBA_PHONE = "9893694232";
const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const WHATSAPP = "919893694232";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

/* =========================================================
   8 CORE TAXI & CAB SERVICES (LINKED TO DEDICATED PAGES)
========================================================= */

const SERVICES = [
  {
    icon: Route,
    title: "One-Way Drop Cab",
    subtitle: "Pay strictly for one side • ₹0 return fare",
    href: "/one-way-taxi/korba",
    ctaLabel: "Explore One-Way Cabs",
    description:
      "Point-to-point intercity AC cabs across Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, Durg-Bhilai & Jharsuguda without paying return fare.",
    points: [
      "Zero return-trip charges",
      "Doorstep pickup & drop",
      "Dzire, Ertiga & Innova Crysta",
      "24/7 instant dispatch",
    ],
  },
  {
    icon: Plane,
    title: "Airport Transfer Taxi",
    subtitle: "Flight-tracked pickups & on-time drops",
    href: "/airport-taxi/korba-to-raipur-airport",
    ctaLabel: "Explore Airport Cabs",
    description:
      "24/7 airport cabs for Swami Vivekananda Airport (Raipur), Veer Surendra Sai Airport (Jharsuguda), Bilaspur (Chakarbhata), Darima & Ranchi.",
    points: [
      "Raipur & Jharsuguda Airport",
      "Early-morning & late-night flights",
      "Terminal arrival name-board pickup",
      "All-inclusive toll & parking options",
    ],
  },
  {
    icon: Navigation,
    title: "Outstation Round-Trip",
    subtitle: "Multi-day family & business tours",
    href: "/outstation-cabs/korba-to-varanasi",
    ctaLabel: "Explore Outstation Cabs",
    description:
      "Flexible same-day and multi-day outstation cabs across Chhattisgarh, Odisha, Jharkhand, Madhya Pradesh, Uttar Pradesh & Bihar.",
    points: [
      "All-India commercial permit fleet",
      "Experienced highway & ghat drivers",
      "Transparent per-km & driver allowance",
      "Custom stops along your route",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate & PSU Fleet",
    subtitle: "100% GST billing & monthly attachments",
    href: "/corporate-taxi/korba",
    ctaLabel: "Corporate Fleet Details",
    description:
      "Dedicated daily and monthly commercial cabs for NTPC Jamnipali, Vedanta BALCO, SECL, JSPL Raigarh, NMDC Nagarnar, Siltara & banks.",
    points: [
      "GST-compliant corporate invoices",
      "Monthly & daily contract vehicles",
      "Uniformed, background-verified drivers",
      "Priority VIP & auditor logistics",
    ],
  },
  {
    icon: Clock3,
    title: "Local Hourly Car Rental",
    subtitle: "4hr/40km • 8hr/80km • 12hr/120km",
    href: "/car-rental/korba",
    ctaLabel: "View Hourly Packages",
    description:
      "Keep a sanitized AC sedan or SUV with chauffeur for local city meetings, hospital visits, High Court hearings, shopping & errands.",
    points: [
      "Flexible hourly & full-day slabs",
      "Available in Korba, Raipur & Bilaspur",
      "Multiple local stops included",
      "Quick extension support",
    ],
  },
  {
    icon: Sparkles,
    title: "Tour & Pilgrimage Packages",
    subtitle: "Mainpat • Bastar • Amarkantak • Kashi",
    href: "/tour-packages",
    ctaLabel: "View Tour Packages",
    description:
      "Curated weekend & family tour cabs for Mainpat, Chitrakote Waterfall, Amarkantak, Bhoramdeo, Varanasi, Ayodhya, Prayagraj & Ujjain.",
    points: [
      "Hill & ghat experienced drivers",
      "Customized 1 to 7-day itineraries",
      "Spacious 7-seater Ertiga & Crysta",
      "Hotel & sightseeing coordination",
    ],
  },
  {
    icon: TrainFront,
    title: "Railway Station Transfer",
    subtitle: "24/7 train-arrival & departure cabs",
    href: "/cabs/bilaspur",
    ctaLabel: "Book Station Transfer",
    description:
      "Punctual pickups & drops at Bilaspur Junction, Uslapur, Raipur Station, Korba, Champa, Raigarh, Durg, Jharsuguda & Jagdalpur.",
    points: [
      "Platform-side timely arrival",
      "Direct drop to colonies & PSU townships",
      "Ample luggage space",
      "Zero late-night surge surprises",
    ],
  },
  {
    icon: Gem,
    title: "Wedding & Event Fleet",
    subtitle: "Bridal cars & bulk guest logistics",
    href: "/wedding-taxi/korba",
    ctaLabel: "Explore Wedding Cars",
    description:
      "Luxury Innova Crysta, Ertiga & sedans for dulha/bridal entry, baarat transport, pre-wedding shoots, and bulk guest station/airport shuttles.",
    points: [
      "5 to 20+ cars bulk fleet support",
      "Floral decoration coordination",
      "Dedicated on-site coordinator",
      "Special wedding package discounts",
    ],
  },
];

/* =========================================================
   POPULAR INTERCITY ROUTES (CLICKABLE INTERNAL LINKS)
========================================================= */

const POPULAR_ROUTES = [
  { from: "Korba", to: "Raipur", href: "/cab-service/korba-to-raipur", tag: "200 km • One-Way" },
  { from: "Raipur", to: "Korba", href: "/cab-service/raipur-to-korba", tag: "200 km • Airport/City" },
  { from: "Korba", to: "Bilaspur", href: "/cab-service/korba-to-bilaspur", tag: "95 km • ~2 hrs" },
  { from: "Bilaspur", to: "Raipur Airport", href: "/airport-taxi/bilaspur-to-raipur-airport", tag: "135 km • 24/7" },
  { from: "Korba", to: "Mainpat", href: "/tour-packages/korba-to-mainpat-tour", tag: "165 km • Tour Cab" },
  { from: "Raigarh", to: "Jharsuguda Airport", href: "/airport-taxi/raigarh-to-jharsuguda-airport", tag: "75 km • ~1.5 hrs" },
  { from: "Korba", to: "Jharsuguda Airport", href: "/airport-taxi/korba-to-jharsuguda-airport", tag: "180 km • ~4 hrs" },
  { from: "Raipur", to: "Jagdalpur", href: "/cab-service/raipur-to-jagdalpur", tag: "300 km • Bastar" },
  { from: "Ambikapur", to: "Korba", href: "/cab-service/ambikapur-to-korba", tag: "185 km • ~4 hrs" },
  { from: "Bhilai", to: "Raipur Airport", href: "/airport-taxi/bhilai-to-raipur-airport", tag: "50 km • ~55 mins" },
  { from: "Korba", to: "Amarkantak", href: "/tour-packages/korba-to-amarkantak-tour", tag: "145 km • Darshan" },
  { from: "Ambikapur", to: "Varanasi", href: "/outstation-cabs/ambikapur-to-varanasi", tag: "335 km • Interstate" },
];

/* =========================================================
   ACTIVE SERVICE HUBS (LINKED TO HUB / CITY PAGES)
========================================================= */

const SERVICE_HUBS = [
  { name: "Korba (Head Office)", href: "/cabs/korba" },
  { name: "Raipur & Mana Airport", href: "/cabs/raipur" },
  { name: "Bilaspur & Uslapur", href: "/cabs/bilaspur" },
  { name: "Raigarh & JSPL", href: "/cabs/raigarh" },
  { name: "Ambikapur & Mainpat", href: "/cabs/ambikapur" },
  { name: "Jagdalpur & Bastar", href: "/cabs/jagdalpur" },
  { name: "Durg & Bhilai", href: "/cabs/durg-bhilai" },
  { name: "Jharsuguda Airport (JRG)", href: "/cabs/jharsuguda" },
  { name: "Sambalpur (Odisha)", href: "/taxi-service-in-sambalpur" },
  { name: "Champa & Janjgir", href: "/taxi-service-in-champa" },
  { name: "Dipka, Gevra & BALCO", href: "/taxi-service-in-dipka" },
  { name: "Ranchi & Garhwa", href: "/taxi-service-in-ranchi" },
  { name: "Varanasi & Ayodhya", href: "/taxi-service-in-varanasi" },
  { name: "Puri to Raipur Corridor", href: "/puri-to-raipur-cab" },
];

const WHY_CHOOSE_US = [
  {
    icon: Phone,
    title: "24/7 Dual Hub Dispatch",
    text: "Dedicated Korba Head Office (+91 98936 94232) & Raipur Airport Hub (+91 92441 37353) desks for instant booking.",
  },
  {
    icon: WalletCards,
    title: "Transparent Zero-Surprise Fares",
    text: "Pay only for one-way drops on eligible routes with upfront clarity on tolls, state permits & driver allowance.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Chauffeurs & AC Fleet",
    text: "Sanitized Swift Dzire, 7-seater Maruti Ertiga & Toyota Innova Crysta driven by experienced highway professionals.",
  },
  {
    icon: Users,
    title: "GST Billing & Corporate Ready",
    text: "100% GST-compliant invoices for PSU officials, corporate visitors, weddings & multi-day family tours.",
  },
];

const FAQS = [
  {
    q: "What taxi and cab services does Khatu Rides Travels Co. provide?",
    a: "Khatu Rides Travels Co. provides 24/7 one-way drop cabs (zero return fare), round-trip outstation taxis, airport transfers (Raipur, Jharsuguda, Bilaspur, Darima, Ranchi), railway station pickups, local hourly rentals (4hr/8hr/12hr), corporate monthly fleets with GST billing, wedding cars, and Mainpat/Bastar/Amarkantak/Varanasi tour packages.",
  },
  {
    q: "How much is the one-way taxi fare between Korba, Bilaspur, and Raipur?",
    a: "On one-way routes like Korba to Bilaspur (95–105 km), Bilaspur to Raipur (120 km), and Korba to Raipur / Mana Airport (200–210 km), you pay strictly for a single-side trip with zero return fare. Use our live Fare Calculator above or call +91 98936 94232 / +91 92441 37353 for instant quotes.",
  },
  {
    q: "Do you provide 24/7 airport pickup and drop services?",
    a: "Yes! We operate 24/7 flight-tracked pickups and on-time drops at Swami Vivekananda Airport (Raipur), Veer Surendra Sai Airport (Jharsuguda), Bilasa Devi Kevat Airport (Bilaspur), and Maa Mahamaya Airport (Ambikapur).",
  },
  {
    q: "Which vehicles can I choose for family, corporate, or group travel?",
    a: "We offer 4-seater AC Sedans (Maruti Swift Dzire) for solo/couple & corporate trips, 7-seater MUVs (Maruti Ertiga) for families with luggage, and premium Toyota Innova Crysta SUVs for VIP, wedding, and long interstate journeys.",
  },
  {
    q: "Do you offer corporate & monthly cab attachments with GST billing?",
    a: "Yes. We provide 100% GST-compliant invoicing and monthly commercial cab contracts for NTPC Jamnipali, Vedanta BALCO, SECL, JSPL Raigarh, NMDC Nagarnar, Siltara–Urla industries, and banks.",
  },
  {
    q: "Can I book interstate cabs from Chhattisgarh to Odisha, Jharkhand, UP, MP & Bihar?",
    a: "Yes! All our commercial vehicles hold valid interstate permits for Jharsuguda, Sambalpur, Puri, Ranchi, Garhwa, Amarkantak, Jabalpur, Ujjain, Varanasi, Prayagraj, Ayodhya, and Patna.",
  },
];

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 3.2C8.93 3.2 3.2 8.93 3.2 16c0 2.26.59 4.38 1.63 6.22L3 29l6.98-1.78A12.73 12.73 0 0 0 16 28.8c7.07 0 12.8-5.73 12.8-12.8S23.07 3.2 16 3.2Z"
        fill="currentColor"
      />
      <path
        d="M12.1 9.6c-.27-.6-.56-.61-.82-.62h-.7c-.24 0-.63.09-.96.45-.33.36-1.26 1.23-1.26 3s1.29 3.48 1.47 3.72c.18.24 2.49 3.99 6.14 5.43 3.04 1.2 3.66.96 4.32.9.66-.06 2.14-.87 2.44-1.71.3-.84.3-1.56.21-1.71-.09-.15-.33-.24-.69-.42-.36-.18-2.14-1.05-2.47-1.17-.33-.12-.57-.18-.81.18-.24.36-.93 1.17-1.14 1.41-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.9-1.78-1.07-.95-1.79-2.13-2-2.49-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.78-1.95-1.08-2.67Z"
        fill="white"
      />
    </svg>
  );
}

/* =========================================================
   SEO, AEO & GEO METADATA (NON-WWW CANONICAL SYNCED)
========================================================= */

export const metadata: Metadata = {
  title:
    "Taxi & Cab Services in Chhattisgarh | One-Way, Airport, Corporate & Tour Cabs",
  description:
    "Explore 24/7 taxi & car rental services by Khatu Rides Travels Co. across Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur & Jharsuguda. One-way cabs, airport transfers, hourly rentals, corporate GST fleet, wedding cars & Mainpat/Bastar tours. Call +91 98936 94232.",
  keywords: [
    "taxi services in Chhattisgarh",
    "cab service in Korba Raipur Bilaspur",
    "one way taxi Chhattisgarh",
    "Raipur Jharsuguda airport taxi service",
    "corporate monthly cab rental GST Chhattisgarh",
    "local hourly car rental Korba Raipur",
    "Mainpat Bastar Amarkantak tour cab package",
    "wedding car rental Chhattisgarh",
    BUSINESS_NAME,
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-IN": PAGE_URL,
    },
  },
  openGraph: {
    title:
      "Taxi & Cab Services in Chhattisgarh | One-Way, Airport & Corporate Cabs - Khatu Rides",
    description:
      "24/7 one-way drop cabs, airport transfers, hourly rentals, corporate GST fleets & tour packages across Korba, Raipur, Bilaspur, Raigarh & Ambikapur.",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. - Taxi & Cab Services in Chhattisgarh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taxi & Cab Services in Chhattisgarh | Khatu Rides Travels Co.",
    description:
      "One-way cabs, airport pickups, corporate fleets & tour packages across Chhattisgarh.",
    images: [OG_IMAGE],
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
};

/* =========================================================
   PAGE COMPONENT
========================================================= */

export default function ServicesPage() {
  const defaultWaUrl = waLink(
    "Namaste Khatu Rides Travels Co., I want to enquire about your taxi and cab services. Please share vehicle options and fare details."
  );

  // Unified SEO + AEO + GEO Knowledge Graph (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Taxi & Cab Services in Chhattisgarh | One-Way, Airport, Corporate & Tour Cabs",
        description:
          "Complete taxi and cab services by Khatu Rides Travels Co. for one-way drops, round trips, airport transfers, railway pickups, corporate fleets, weddings & tours.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${PAGE_URL}#service`,
        },
        breadcrumb: {
          "@id": `${PAGE_URL}#breadcrumb`,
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
            name: "Taxi & Cab Services",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "24/7 Taxi & Car Rental Services in Chhattisgarh",
        serviceType: "Taxi & Car Rental Service",
        url: PAGE_URL,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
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
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Khatu Rides Cab & Fleet Services",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.description,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-x-hidden bg-[#fffaf5] text-slate-900">
        {/* Unified SEO + AEO + GEO JSON-LD (@graph) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* ======================================================
            ANIMATED HERO + LIVE FARE CALCULATOR
        ====================================================== */}
        <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#061735] via-[#0a2351] to-[#0f2f6b] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-28 top-6 h-80 w-80 animate-pulse rounded-full bg-amber-400/20 blur-[110px]" />
            <div className="absolute -right-24 top-20 h-96 w-96 animate-pulse rounded-full bg-sky-500/20 blur-[130px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-[1440px] px-3 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold text-slate-300"
            >
              <Link href="/" className="hover:text-amber-300 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-amber-300">Taxi &amp; Cab Services</span>
            </nav>

            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin text-amber-300"
                  style={{ animationDuration: "8s" }}
                />
                24/7 Complete Mobility Solutions • Chhattisgarh &amp; Interstate
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                One Cab Service{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  For Every Journey
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                One-way drops, round trips, airport transfers, railway pickups,
                hourly city rentals, corporate GST fleets, wedding cars &amp;
                Mainpat–Bastar tours across Chhattisgarh.
              </p>

              {/* Quick Dual-Hub Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <TrackedCallButton
                  href={`tel:+91${KORBA_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-xs font-black text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Korba Desk: {KORBA_PHONE_DISPLAY}
                </TrackedCallButton>

                <TrackedCallButton
                  href={`tel:+91${RAIPUR_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-xs font-black text-white backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <Phone size={15} className="text-amber-300" />
                  Raipur Desk: {RAIPUR_PHONE_DISPLAY}
                </TrackedCallButton>

                <TrackedWhatsAppButton
                  href={defaultWaUrl}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-black text-white shadow-lg shadow-emerald-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  <WhatsAppIcon size={17} />
                  WhatsApp Enquiry
                </TrackedWhatsAppButton>
              </div>
            </div>

            {/* LIVE FARE CALCULATOR IN HERO */}
            <div className="mx-auto mt-7 max-w-[1240px] rounded-2xl border border-white/60 bg-white p-3 text-slate-900 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:rounded-[28px] sm:p-5 lg:p-6">
              <FareCalculator />
            </div>
          </div>
        </section>

        {/* ======================================================
            QUICK TRUST & NAVIGATION BAR
        ====================================================== */}
        <section className="border-b border-orange-100 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            <a
              href={`tel:+91${KORBA_PHONE}`}
              className="flex items-center gap-3 px-3 py-4 transition hover:bg-orange-50/50 sm:px-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Phone size={17} fill="currentColor" />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">
                  24/7 Booking Desk
                </p>
                <p className="text-xs font-black text-slate-950">
                  {KORBA_PHONE_DISPLAY}
                </p>
              </div>
            </a>

            <Link
              href="/fare-calculator"
              className="flex items-center gap-3 px-3 py-4 transition hover:bg-orange-50/50 sm:px-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <WalletCards size={17} />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">
                  Instant Estimate
                </p>
                <p className="text-xs font-black text-slate-950">
                  Fare Calculator
                </p>
              </div>
            </Link>

            <div className="hidden items-center gap-3 px-5 py-4 lg:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Clock3 size={17} />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">
                  Round-the-Clock
                </p>
                <p className="text-xs font-black text-slate-950">
                  24×7 Dispatch
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-3 px-5 py-4 lg:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShieldCheck size={17} />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-400">
                  Verified Fleet
                </p>
                <p className="text-xs font-black text-slate-950">
                  4.9★ Rated Service
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            8 CORE SERVICES GRID (CLICKABLE TO DEDICATED PAGES)
        ====================================================== */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-orange-800">
              Our Cab Categories
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Choose the Service You Need
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              Select your travel category below to view dedicated packages,
              vehicles, and instant booking options.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group flex flex-col justify-between rounded-[26px] border border-slate-200 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1.5 hover:border-orange-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.10)]"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                        <Icon size={21} />
                      </div>

                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-slate-500">
                        24/7 AC
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-black text-slate-950">
                      <Link
                        href={service.href}
                        className="hover:text-orange-600 transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h3>

                    <p className="mt-1 text-[11px] font-bold text-orange-600">
                      {service.subtitle}
                    </p>

                    <p className="mt-3 text-xs leading-5 text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
                      {service.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-center gap-2 text-[11px] font-semibold text-slate-700"
                        >
                          <CheckCircle2
                            size={14}
                            className="shrink-0 text-emerald-500"
                          />
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 space-y-2 pt-2">
                    <Link
                      href={service.href}
                      className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 text-[11px] font-black text-white transition hover:bg-orange-600"
                    >
                      {service.ctaLabel}
                      <ChevronRight size={14} />
                    </Link>
                    <TrackedCallButton
                      href={`tel:+91${KORBA_PHONE}`}
                      className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-[10px] font-extrabold text-slate-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
                    >
                      <Phone size={12} className="text-orange-600" />
                      Call Travel Desk
                    </TrackedCallButton>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ======================================================
            MID CONVERSION BANNER
        ====================================================== */}
        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-r from-[#061735] via-[#0a2554] to-[#061735] px-5 py-8 shadow-2xl sm:px-8 lg:px-12">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-amber-400/20 blur-3xl" />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-300">
                  Need Custom Route Assistance?
                </p>

                <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Tell us your route.{" "}
                  <span className="text-amber-300">
                    We&apos;ll assign the right AC cab.
                  </span>
                </h2>

                <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-300 sm:text-sm">
                  Share your pickup colony, destination, travel date, and
                  passenger count for instant one-way or round-trip confirmation.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <TrackedCallButton
                  href={`tel:+91${KORBA_PHONE}`}
                  className="flex h-13 shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-orange-500 px-6 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-orange-600"
                >
                  <Phone size={17} fill="currentColor" />
                  Call {KORBA_PHONE_DISPLAY}
                </TrackedCallButton>
                <TrackedWhatsAppButton
                  href={defaultWaUrl}
                  className="flex h-13 shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-emerald-600"
                >
                  <WhatsAppIcon size={18} />
                  WhatsApp
                </TrackedWhatsAppButton>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            POPULAR INTERCITY ROUTES (DIRECT INTERNAL LINKS)
        ====================================================== */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  High-Demand Corridors
                </p>

                <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Popular Intercity &amp; Airport Routes
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Direct one-way and round-trip AC cab routes across
                  Chhattisgarh, Odisha, Jharkhand &amp; Uttar Pradesh.
                </p>
              </div>

              <Link
                href="/routes"
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-orange-600 hover:text-orange-700"
              >
                Explore All Routes
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {POPULAR_ROUTES.map((route) => (
                <Link
                  key={`${route.from}-${route.to}`}
                  href={route.href}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:-translate-y-0.5 hover:border-orange-300 hover:bg-white hover:shadow-md"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-wider text-orange-600">
                      {route.tag}
                    </p>

                    <p className="mt-1 text-sm font-black text-slate-950">
                      {route.from}
                      <span className="mx-1.5 text-orange-500">→</span>
                      {route.to}
                    </p>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition group-hover:bg-orange-500">
                    <ArrowRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            CORPORATE & SERVICE HUB NETWORK
        ====================================================== */}
        <section className="bg-[#fffaf5]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
            <div className="rounded-[28px] bg-[#061735] p-7 shadow-xl sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-slate-950">
                <Building2 size={22} />
              </div>

              <p className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-amber-300">
                Corporate &amp; Industrial Travel
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-white">
                Business &amp; PSU Mobility{" "}
                <span className="block text-amber-300">
                  With 100% GST Billing
                </span>
              </h2>

              <p className="mt-4 text-sm leading-6 text-slate-300">
                Daily and monthly commercial cab deployments for NTPC Jamnipali,
                Vedanta BALCO, SECL Korba/Gevra/Dipka, JSPL Raigarh, NMDC
                Nagarnar, and Siltara–Urla Raipur.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2">
                {[
                  "Plant & Site Visits",
                  "Airport VIP Pickups",
                  "Monthly Car Contracts",
                  "GST Corporate Invoices",
                  "Employee Commute",
                  "Intercity Official Tours",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-3 text-[11px] font-bold text-slate-200"
                  >
                    <CheckCircle2
                      size={13}
                      className="mr-1.5 inline text-amber-300"
                    />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href="/corporate-taxi/korba"
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                >
                  Corporate Fleet Page
                  <ArrowRight size={15} />
                </Link>
                <TrackedCallButton
                  href={`tel:+91${KORBA_PHONE}`}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 text-xs font-black text-white transition hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Call Corporate Desk
                </TrackedCallButton>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <MapPin size={22} />
              </div>

              <p className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Active Dispatch Hubs
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                Explore Our City &amp; Airport Taxi Hubs
              </h2>

              <p className="mt-4 text-sm leading-6 text-slate-600">
                Click any city hub below to check local pickup zones, route
                distances, and direct cab booking options.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {SERVICE_HUBS.map((hub) => (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:border-orange-400 hover:bg-orange-50 hover:text-orange-700"
                  >
                    {hub.name}
                  </Link>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <TrackedCallButton
                  href={`tel:+91${KORBA_PHONE}`}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-xs font-black text-white transition hover:bg-slate-800"
                >
                  <Phone size={15} className="text-amber-400" />
                  Korba: {KORBA_PHONE_DISPLAY}
                </TrackedCallButton>
                <TrackedCallButton
                  href={`tel:+91${RAIPUR_PHONE}`}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 text-xs font-black text-slate-900 transition hover:border-orange-400 hover:bg-orange-50"
                >
                  <Phone size={15} className="text-orange-600" />
                  Raipur: {RAIPUR_PHONE_DISPLAY}
                </TrackedCallButton>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            WHY CHOOSE KHATU RIDES
        ====================================================== */}
        <section className="border-t border-slate-200 bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Why Khatu Rides
              </p>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Trusted by 10,000+ Travellers Across Chhattisgarh
              </h2>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-5 shadow-2xs"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                      <Icon size={20} />
                    </div>

                    <h3 className="mt-4 text-base font-black text-slate-950">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ======================================================
            GOOGLE REVIEWS
        ====================================================== */}
        <section className="border-t border-slate-200 bg-[#fffaf5] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  4.9★ Rated Cab Service
                </span>
                <h2 className="mt-2 text-3xl font-black text-slate-950">
                  What Our Customers Say
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  <Star size={17} fill="currentColor" />
                  <Star size={17} fill="currentColor" />
                  <Star size={17} fill="currentColor" />
                  <Star size={17} fill="currentColor" />
                  <Star size={17} fill="currentColor" />
                </div>
                <span className="text-xs font-black text-slate-700">
                  4.9 / 5 Google Reviews
                </span>
              </div>
            </div>
            <ReviewsCarousel />
          </div>
        </section>

        {/* ======================================================
            FAQs
        ====================================================== */}
        <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                FAQs
              </p>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Taxi &amp; Cab Service Questions
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => (
                <details
                  key={faq.q}
                  open={idx === 0}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 open:border-orange-300 open:bg-white open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-black text-slate-950 sm:text-base [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700 transition group-open:rotate-45">
                      <Plus size={16} />
                    </span>
                  </summary>

                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            FINAL CALL CTA
        ====================================================== */}
        <section className="bg-gradient-to-r from-[#061735] via-[#0a2554] to-[#061735] py-16">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 shadow-xl">
              <Phone size={25} fill="currentColor" />
            </div>

            <p className="mt-5 text-[10px] font-black uppercase tracking-[0.2em] text-amber-300">
              24/7 Instant Booking
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Have a travel plan?{" "}
              <span className="text-amber-300">Let&apos;s book your cab.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              Share your route, date, passengers, and preferred car (Swift
              Dzire, Ertiga, or Innova Crysta) with our Korba or Raipur dispatch
              desk now.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <TrackedCallButton
                href={`tel:+91${KORBA_PHONE}`}
                className="flex h-13 w-full items-center justify-center gap-2.5 rounded-2xl bg-orange-500 px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-orange-600 sm:w-auto"
              >
                <Phone size={18} fill="currentColor" />
                Korba: {KORBA_PHONE_DISPLAY}
              </TrackedCallButton>

              <TrackedCallButton
                href={`tel:+91${RAIPUR_PHONE}`}
                className="flex h-13 w-full items-center justify-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-black text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
              >
                <Phone size={18} className="text-amber-300" />
                Raipur: {RAIPUR_PHONE_DISPLAY}
              </TrackedCallButton>

              <TrackedWhatsAppButton
                href={defaultWaUrl}
                className="flex h-13 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-emerald-600 sm:w-auto"
              >
                <WhatsAppIcon size={20} />
                WhatsApp Us
              </TrackedWhatsAppButton>
            </div>
          </div>
        </section>

        {/* ======================================================
            FOOTER
        ====================================================== */}
        <Footer />

        {/* ======================================================
            MOBILE EXPANDABLE FLOATING CALL + WHATSAPP BUTTON
        ====================================================== */}
        <div className="fixed bottom-5 right-4 z-[60] md:hidden">
          <details className="group relative">
            <summary
              aria-label="Quick Call and WhatsApp Options"
              className="flex h-14 w-14 cursor-pointer list-none items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-[0_12px_30px_rgba(234,88,12,0.45)] transition-transform duration-300 active:scale-95 [&::-webkit-details-marker]:hidden"
            >
              <div className="relative flex items-center justify-center">
                <Phone
                  size={22}
                  strokeWidth={2.6}
                  className="transition-all duration-300 group-open:scale-0 group-open:opacity-0"
                />
                <Plus
                  size={26}
                  strokeWidth={2.8}
                  className="absolute scale-0 opacity-0 transition-all duration-300 group-open:rotate-45 group-open:scale-100 group-open:opacity-100"
                />
              </div>
            </summary>

            <div className="absolute bottom-16 right-0 flex w-56 flex-col gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-2xl backdrop-blur-xl">
              <TrackedCallButton
                href={`tel:+91${KORBA_PHONE}`}
                className="flex h-11 items-center gap-2.5 rounded-xl bg-orange-500 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
                  <Phone size={15} fill="currentColor" />
                </span>
                <div className="text-left leading-tight">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-100">
                    Korba Desk
                  </span>
                  <span>{KORBA_PHONE}</span>
                </div>
              </TrackedCallButton>

              <TrackedCallButton
                href={`tel:+91${RAIPUR_PHONE}`}
                className="flex h-11 items-center gap-2.5 rounded-xl bg-slate-900 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <Phone size={15} className="text-amber-400" />
                </span>
                <div className="text-left leading-tight">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-300">
                    Raipur Desk
                  </span>
                  <span>{RAIPUR_PHONE}</span>
                </div>
              </TrackedCallButton>

              <TrackedWhatsAppButton
                href={defaultWaUrl}
                className="flex h-11 items-center gap-2.5 rounded-xl bg-[#25D366] px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
                  <WhatsAppIcon size={17} />
                </span>
                <div className="text-left leading-tight">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-100">
                    Instant Quote
                  </span>
                  <span>WhatsApp</span>
                </div>
              </TrackedWhatsAppButton>
            </div>
          </details>
        </div>
      </main>
    </>
  );
}