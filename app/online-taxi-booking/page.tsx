// app/fare-calculator/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import FareCalculator from "@/components/FareCalculator";
import ImageCarousel from "@/components/ImageCarousel";
import Reviews from "@/components/Reviews";
import Fleet from "@/components/landing/Fleet";
import Navbar from "@/components/landing/Navbar";
import PopularRoutes from "@/components/landing/PopularRoutes";
import QuickServices from "@/components/landing/QuickServices";
import TourPackages from "@/components/landing/TourPackages";
import { PHONE_DISPLAY, WHATSAPP } from "@/components/landing/data";
import { VEHICLES, calculateLocalFare } from "@/lib/fareCalculator"; // <-- Yahan apni central fare engine file ka exact path rakhein
import { getRouteFareSummary, formatINR } from "@/lib/routeFareHelper";
import {
  MapPin,
  ShieldCheck,
  CarFront,
  PhoneCall,
  Calculator,
  CheckCircle2,
  ArrowRight,
  IndianRupee,
  MessageCircle,
  Route,
} from "lucide-react";

/* =========================================================
   SITE CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const CANONICAL_URL = `${SITE_URL}/fare-calculator`;
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const SEDAN_OW_RATE = VEHICLES.sedan.oneWayB2CRate;
const SEDAN_RT_RATE = VEHICLES.sedan.roundTripRate;
const ERTIGA_OW_RATE = VEHICLES.ertiga.oneWayB2CRate;
const ERTIGA_RT_RATE = VEHICLES.ertiga.roundTripRate;
const CRYSTA_OW_RATE = VEHICLES.crysta.oneWayB2CRate;
const CRYSTA_RT_RATE = VEHICLES.crysta.roundTripRate;

const LOCAL_4HR_STARTING = calculateLocalFare({
  vehicleType: "sedan",
  packageType: "4hr40km",
  actualHours: 4,
  actualKilometers: 40,
}).finalFare;

const SAMPLE_CORRIDORS = [
  {
    fromSlug: "korba",
    toSlug: "raipur",
    fromName: "Korba",
    toName: "Raipur",
    href: "/cab-service/korba-to-raipur",
  },
  {
    fromSlug: "raipur-airport",
    toSlug: "korba",
    fromName: "Raipur Airport",
    toName: "Korba",
    href: "/airport-taxi/raipur-airport-to-korba",
  },
  {
    fromSlug: "korba",
    toSlug: "bilaspur",
    fromName: "Korba",
    toName: "Bilaspur",
    href: "/cab-service/korba-to-bilaspur",
  },
  {
    fromSlug: "raipur",
    toSlug: "bilaspur",
    fromName: "Raipur",
    toName: "Bilaspur",
    href: "/cab-service/raipur-to-bilaspur",
  },
  {
    fromSlug: "ambikapur",
    toSlug: "raipur",
    fromName: "Ambikapur",
    toName: "Raipur",
    href: "/cab-service/ambikapur-to-raipur",
  },
  {
    fromSlug: "korba",
    toSlug: "raigarh",
    fromName: "Korba",
    toName: "Raigarh",
    href: "/cab-service/korba-to-raigarh",
  },
  {
    fromSlug: "jharsuguda-airport",
    toSlug: "korba",
    fromName: "Jharsuguda Airport",
    toName: "Korba",
    href: "/airport-taxi/jharsuguda-airport-to-korba",
  },
  {
    fromSlug: "jagdalpur",
    toSlug: "raipur",
    fromName: "Jagdalpur",
    toName: "Raipur",
    href: "/cab-service/jagdalpur-to-raipur",
  },
];

/* =========================================================
   SEO, AEO & GEO METADATA (SYNCED WITH CENTRAL FARE ENGINE)
========================================================= */

export const metadata: Metadata = {
  title: `Taxi Fare Calculator Chhattisgarh | Dzire @ ₹${SEDAN_OW_RATE}/km, Ertiga @ ₹${ERTIGA_OW_RATE}/km & Crysta @ ₹${CRYSTA_OW_RATE}/km`,
  description: `Calculate instant one-way & round-trip taxi fare in Chhattisgarh with ${BUSINESS_NAME}. Check exact cab rates starting @ ₹${SEDAN_OW_RATE}/km (Dzire), ₹${ERTIGA_OW_RATE}/km (Ertiga) & ₹${CRYSTA_OW_RATE}/km (Innova Crysta) with 10% B2C discount for Korba, Raipur Airport, Bilaspur, Ambikapur, Raigarh & interstate routes.`,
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
  other: {
    "geo.region": "IN-CT",
    "geo.placename":
      "Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, Durg, Bhilai",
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
    url: CANONICAL_URL,
    siteName: BUSINESS_NAME,
    title: `Taxi Fare Calculator Chhattisgarh | Dzire @ ₹${SEDAN_OW_RATE}/km - Khatu Rides`,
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
    description: `Estimate instant one-way and round-trip taxi fares starting @ ₹${SEDAN_OW_RATE}/km for Swift Dzire, Maruti Ertiga & Toyota Innova Crysta across Chhattisgarh.`,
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
      "What are the per-km taxi rates in Chhattisgarh on the Khatu Rides Fare Calculator?",
    answer: `Our central fare engine calculates live rates with a 10% B2C online discount on eligible routes (70 km+): Maruti Swift Dzire starts @ ₹${SEDAN_OW_RATE}/km one-way (₹${SEDAN_RT_RATE}/km round-trip), Maruti Ertiga @ ₹${ERTIGA_OW_RATE}/km one-way (₹${ERTIGA_RT_RATE}/km round-trip), and Toyota Innova Crysta @ ₹${CRYSTA_OW_RATE}/km one-way (₹${CRYSTA_RT_RATE}/km round-trip). Local 4hr/40km rentals start @ ${formatINR(LOCAL_4HR_STARTING)}.`,
  },
  {
    question:
      "Do I have to pay return fare for one-way cabs from Korba or Raipur?",
    answer:
      "No. For dedicated one-way routes like Korba to Raipur, Raipur Airport to Bilaspur, or Ambikapur to Raipur, you pay strictly for a single-side drop with zero return fare charges.",
  },
  {
    question:
      "Are toll taxes, parking, and state permits included in the calculated fare?",
    answer:
      "Your fare estimate clearly displays base distance charges, while applicable highway tolls, airport parking (such as Swami Vivekananda Airport Mana), and interstate border taxes (Odisha, Jharkhand, UP, MP) are shared transparently before booking confirmation with zero hidden charges.",
  },
];

export default function FareCalculatorPage() {
  const computedRoutes = SAMPLE_CORRIDORS.map((item) => ({
    ...item,
    summary: getRouteFareSummary(
      item.fromSlug,
      item.toSlug,
      item.fromName,
      item.toName
    ),
  })).filter((r) => r.summary !== null);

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
        mainEntity: {
          "@id": `${CANONICAL_URL}#localbusiness`,
        },
        breadcrumb: {
          "@id": `${CANONICAL_URL}#breadcrumb`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "main p"],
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
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${CANONICAL_URL}#localbusiness`,
        name: `${BUSINESS_NAME} - Taxi Fare Calculator Chhattisgarh`,
        url: CANONICAL_URL,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: "+91-9893694232",
        email: "khaturides@gmail.com",
        priceRange: `₹${SEDAN_OW_RATE}/km - ₹${CRYSTA_OW_RATE}/km`,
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
      },
      {
        "@type": "WebApplication",
        "@id": `${CANONICAL_URL}#calculator`,
        name: "Khatu Rides Chhattisgarh Taxi Fare Calculator",
        url: CANONICAL_URL,
        applicationCategory: "TravelApplication",
        operatingSystem: "All",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: String(SEDAN_OW_RATE),
          highPrice: String(CRYSTA_OW_RATE),
          offerCount: "3",
        },
        provider: {
          "@id": `${CANONICAL_URL}#localbusiness`,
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
              Check live distance and transparent cab fares starting @ ₹
              {SEDAN_OW_RATE}/km (Dzire), ₹{ERTIGA_OW_RATE}/km (Ertiga) &amp; ₹
              {CRYSTA_OW_RATE}/km (Crysta) across Korba, Raipur Airport,
              Bilaspur, Ambikapur &amp; Raigarh.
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
          Starts @ ₹{SEDAN_OW_RATE}/km • Zero Hidden Charges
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

      {/* LIVE CENTRAL FARE ENGINE RATE CHART (AEO & SEO TABLE) */}
      {computedRoutes.length > 0 && (
        <section className="mx-auto max-w-[1240px] px-4 pb-10 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-orange-200/80 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-orange-100 bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-5 text-white sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-amber-400">
                  <IndianRupee className="h-3.5 w-3.5" /> Live Formula-Synced Tariff
                </span>
                <h2 className="mt-1 text-xl font-black sm:text-2xl">
                  Popular Chhattisgarh One-Way Cab Fare Chart
                </h2>
              </div>
              <p className="text-xs text-slate-300">
                Includes 10% B2C online discount • Zero return fare
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-200 bg-orange-50/60 text-[11px] font-black uppercase tracking-wider text-slate-700">
                  <tr>
                    <th className="px-5 py-3.5">Route</th>
                    <th className="px-5 py-3.5">Distance &amp; Time</th>
                    <th className="px-5 py-3.5">Dzire (4+1)</th>
                    <th className="px-5 py-3.5">Ertiga (6+1)</th>
                    <th className="px-5 py-3.5">Crysta (6+1)</th>
                    <th className="px-5 py-3.5 text-right">Details &amp; Book</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {computedRoutes.map(({ fromName, toName, href, summary }) => {
                    if (!summary) return null;
                    const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                      `Hello ${BUSINESS_NAME}, I want to book ${fromName} to ${toName} one-way cab (Starting @ ${summary.startingFareFormatted}).`
                    )}`;

                    return (
                      <tr
                        key={href}
                        className="transition-colors hover:bg-orange-50/40"
                      >
                        <td className="px-5 py-4 font-black text-slate-900">
                          <Link
                            href={href}
                            className="inline-flex items-center gap-1.5 hover:text-orange-600"
                          >
                            <Route className="h-3.5 w-3.5 text-orange-500" />
                            {fromName} to {toName}
                          </Link>
                        </td>
                        <td className="px-5 py-4 text-xs font-medium text-slate-600">
                          {summary.distanceLabel} • {summary.durationLabel}
                        </td>
                        <td className="px-5 py-4 font-black text-emerald-700">
                          {formatINR(summary.faresByVehicle.sedan.oneWay)}
                        </td>
                        <td className="px-5 py-4 font-bold text-slate-800">
                          {formatINR(summary.faresByVehicle.ertiga.oneWay)}
                        </td>
                        <td className="px-5 py-4 font-bold text-slate-800">
                          {formatINR(summary.faresByVehicle.crysta.oneWay)}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-black text-white transition hover:bg-emerald-700"
                            >
                              <MessageCircle className="h-3 w-3" />
                              Book
                            </a>
                            <Link
                              href={href}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-orange-300 hover:text-orange-700"
                            >
                              Route <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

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