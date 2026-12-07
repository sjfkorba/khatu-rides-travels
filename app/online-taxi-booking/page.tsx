// app/fare-calculator/page.tsx

import type { Metadata } from "next";
import FareCalculator from "@/components/FareCalculator";
import ImageCarousel from "@/components/ImageCarousel";
import Reviews from "@/components/Reviews";
import Fleet from "@/components/landing/Fleet";
import Navbar from "@/components/landing/Navbar";
import PopularRoutes from "@/components/landing/PopularRoutes";
import QuickServices from "@/components/landing/QuickServices";
import TourPackages from "@/components/landing/TourPackages";
import { PHONE_DISPLAY } from "@/components/landing/data";
import {
  MapPin,
  ShieldCheck,
  CarFront,
  PhoneCall,
  Calculator,
  CheckCircle2,
} from "lucide-react";

/* =========================================================
   SITE CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const CANONICAL_URL = `${SITE_URL}/fare-calculator`;
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

/* =========================================================
   SEO, AEO & GEO METADATA (FIXES DUPLICATE / MISSING CANONICAL)
========================================================= */

export const metadata: Metadata = {
  title:
    "Taxi Fare Calculator Chhattisgarh | Korba, Raipur & Bilaspur Cab Rate Estimator",
  description:
    "Calculate instant one-way & round-trip taxi fare in Chhattisgarh with Khatu Rides Travels Co. Check exact per-km cab rates for Korba, Raipur Airport, Bilaspur, Ambikapur, Raigarh, Mainpat & interstate routes in Dzire, Ertiga & Innova Crysta.",
  keywords: [
    "taxi fare calculator chhattisgarh",
    "korba to raipur taxi fare calculator",
    "raipur to bilaspur cab fare estimator",
    "one way taxi rate per km chhattisgarh",
    "korba taxi fare list",
    "raipur airport cab fare calculator",
    "outstation cab fare estimator korba raipur",
    "swift dzire per km rate chhattisgarh",
    "ertiga taxi rate per km korba raipur",
    "innova crysta cab fare chhattisgarh",
    BUSINESS_NAME,
  ],
  alternates: {
    canonical: CANONICAL_URL,
    languages: {
      "en-IN": CANONICAL_URL,
    },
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
    url: CANONICAL_URL,
    siteName: BUSINESS_NAME,
    title:
      "Taxi Fare Calculator Chhattisgarh | Instant Cab Fare Estimator - Khatu Rides",
    description:
      "Check instant one-way & round-trip cab fares across Korba, Raipur, Bilaspur, Ambikapur, Raigarh, Jharsuguda & Jagdalpur with zero hidden charges.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Taxi Fare Calculator Chhattisgarh - ${BUSINESS_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Taxi Fare Calculator Chhattisgarh | Korba & Raipur Cab Rate Estimator",
    description:
      "Estimate instant one-way and round-trip taxi fares for Swift Dzire, Maruti Ertiga, and Toyota Innova Crysta across Chhattisgarh.",
    images: [OG_IMAGE],
  },
};

const serviceAreas = [
  "Korba (Bus Stand Road, BALCO, NTPC)",
  "Raipur (Mana Airport & Station)",
  "Bilaspur & Uslapur",
  "Raigarh",
  "Ambikapur",
  "Durg Bhilai",
  "Jharsuguda",
  "Jagdalpur",
];

const faqs = [
  {
    question:
      "How does the Khatu Rides Taxi Fare Calculator estimate cab fares in Chhattisgarh?",
    answer:
      "Select your pickup city (such as Korba, Raipur Airport, Bilaspur, Ambikapur, or Raigarh), drop destination, trip type (One-Way or Round-Trip), and preferred vehicle (Swift Dzire, Maruti Ertiga, or Toyota Innova Crysta) to get an instant distance and fare estimate with transparent per-km pricing.",
  },
  {
    question:
      "Do I have to pay return fare for one-way cabs from Korba or Raipur?",
    answer:
      "No. For dedicated one-way routes like Korba to Raipur, Raipur Airport to Bilaspur, or Korba to Bilaspur, you pay strictly for a single-side drop with zero return fare charges.",
  },
  {
    question:
      "Are toll taxes, parking, and state permits included in the calculated fare?",
    answer:
      "Your fare estimate clearly displays base distance charges, while applicable highway tolls, airport parking (such as Swami Vivekananda Airport Mana), and interstate border taxes (Odisha, Jharkhand, UP, MP) are shared transparently before booking confirmation.",
  },
];

export default function FareCalculatorPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${CANONICAL_URL}#webpage`,
        url: CANONICAL_URL,
        name: `Taxi Fare Calculator Chhattisgarh | ${BUSINESS_NAME}`,
        description:
          "Instant one-way and round-trip taxi fare calculator for Korba, Raipur, Bilaspur, Ambikapur, Raigarh, and Pan-India outstation routes.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        breadcrumb: {
          "@id": `${CANONICAL_URL}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CANONICAL_URL}#breadcrumb`,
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
            name: "Taxi Fare Calculator",
            item: CANONICAL_URL,
          },
        ],
      },
      {
        "@type": "WebApplication",
        "@id": `${CANONICAL_URL}#calculator`,
        name: "Khatu Rides Chhattisgarh Taxi Fare Calculator",
        url: CANONICAL_URL,
        applicationCategory: "TravelApplication",
        operatingSystem: "All",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${CANONICAL_URL}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fffaf5] text-slate-900">
      {/* Unified SEO + AEO + GEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      {/* Hero with the fare calculator layered over the background image */}
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/splash-bg.png')" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 bg-slate-950/60"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-3 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-9 lg:px-10 lg:pt-10">
          <div className="mx-auto mb-5 max-w-5xl text-center sm:mb-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-slate-900/80 px-4 py-1.5 text-[11px] font-black uppercase tracking-wider text-amber-300">
              <Calculator className="h-3.5 w-3.5" />
              Instant One-Way &amp; Round-Trip Cab Rate Estimator
            </div>
            <h1 className="text-2xl font-black uppercase leading-tight tracking-tight text-white drop-shadow sm:text-4xl lg:text-[50px]">
              CHHATTISGARH TO PAN-INDIA TAXI FARE CALCULATOR
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-xs font-medium text-slate-200 sm:text-sm">
              Check live distance and transparent cab fares for Korba, Raipur
              Airport, Bilaspur, Ambikapur, Raigarh &amp; interstate routes.
            </p>
          </div>

          <div className="relative z-10 mx-auto max-w-[1240px] rounded-2xl bg-white p-3 shadow-[0_20px_60px_rgba(0,0,0,0.28)] ring-1 ring-white/70 sm:rounded-[24px] sm:p-5 lg:p-6">
            <FareCalculator />
          </div>

          <div className="mx-auto mt-6 max-w-[1240px] rounded-2xl border border-white/25 bg-white/95 px-3 py-3 shadow-[0_12px_35px_rgba(0,0,0,0.16)] backdrop-blur sm:mt-7 sm:px-5 sm:py-4">
            <div className="mb-2 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-800 sm:text-xs">
              <MapPin className="h-4 w-4 text-orange-600" />
              Primary Dispatch Hubs &amp; Service Areas
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-slate-800 sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-5 text-[10px] font-semibold text-slate-600 sm:py-6 sm:text-xs">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          Transparent Per-Km Pricing
        </span>
        <span className="flex items-center gap-1.5">
          <CarFront className="h-4 w-4 text-orange-600" />
          Swift Dzire, Ertiga &amp; Innova Crysta
        </span>
        <a
          href="tel:+919893694232"
          className="flex items-center gap-1.5 hover:text-orange-700"
        >
          <PhoneCall className="h-4 w-4 text-orange-600" />
          Korba Desk · +91 98936 94232
        </a>
        <a
          href="tel:+919244137353"
          className="flex items-center gap-1.5 hover:text-orange-700"
        >
          <PhoneCall className="h-4 w-4 text-orange-600" />
          Raipur Desk · {PHONE_DISPLAY}
        </a>
      </section>

      {/* UNIQUE FARE CALCULATOR GUIDE & FAQS (PREVENTS DUPLICATE CONTENT WITH HOME) */}
      <section className="mx-auto max-w-[1240px] px-4 pb-10 sm:px-6">
        <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
              How Our Outstation &amp; One-Way Cab Billing Works
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
              >
                <h3 className="text-sm font-black text-slate-900 sm:text-base">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuickServices />
      <ImageCarousel />
      <PopularRoutes />
      <TourPackages />
      <Fleet />
      <Reviews />
    </main>
  );
}