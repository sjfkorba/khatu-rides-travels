
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";

import { routeDatabase } from "@/lib/routeDatabase";
import RoutePageClient from "@/components/RoutePageClient";
import RouteStartingFareCard from "@/components/RouteStartingFareCard";
import { getRouteFareSummary, formatINR } from "@/lib/routeFareHelper";
import { VEHICLES } from "@/lib/fareCalculator";
import Navbar from "@/components/landing/Navbar";

import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  ShieldCheck,
  Sparkles,
  CarFront,
  Headphones,
} from "lucide-react";

const SITE_URL = "https://khaturidescg.in";
const BUSINESS_NAME = "Khatu Rides Travels Co.";

const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const KORBA_PHONE_TEL = "+919893694232";
const KORBA_WHATSAPP = "919893694232";

const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const RAIPUR_PHONE_TEL = "+919244137353";
const RAIPUR_WHATSAPP = "919244137353";

const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const SEDAN_RATE = VEHICLES.sedan.oneWayB2CRate;
const CRYSTA_RATE = VEHICLES.crysta.oneWayB2CRate;

type RouteData = {
  from?: string;
  to?: string;
  h1?: string;
  title?: string;
  desc?: string;
};

export async function generateStaticParams() {
  return Object.keys(routeDatabase).map((slug) => ({ slug }));
}

function cleanPageTitle(rawTitle: string) {
  return rawTitle
    .replace(/\s*\|\s*Khatu Rides Travels(\s*Co\.)?\s*$/i, "")
    .trim();
}

function toDisplayCity(slugPart: string) {
  return slugPart
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function extractRouteEndpoints(slug: string, route: RouteData) {
  if (route.from && route.to) {
    return {
      fromName: route.from,
      toName: route.to,
      fromSlug: route.from.toLowerCase().trim(),
      toSlug: route.to.toLowerCase().trim(),
    };
  }

  const stripped = slug.replace(/-(taxi|cab|cabs|service)$/i, "");
  const parts = stripped.split("-to-");

  if (parts.length === 2 && parts[0] && parts[1]) {
    return {
      fromName: toDisplayCity(parts[0]),
      toName: toDisplayCity(parts[1]),
      fromSlug: parts[0],
      toSlug: parts[1],
    };
  }

  return null;
}

function getHubContext(slug: string, from?: string, to?: string) {
  const combined = `${slug} ${from || ""} ${to || ""}`.toLowerCase();

  const involvesKorba = [
    "korba",
    "balco",
    "dipka",
    "gevra",
    "kusmunda",
    "katghora",
    "champa",
  ].some((word) => combined.includes(word));

  const involvesRaipur = ["raipur", "bhilai", "durg"].some((word) =>
    combined.includes(word)
  );

  const origin = (from || slug).toLowerCase();

  const useKorbaDesk =
    origin.includes("korba") ||
    (involvesKorba && !origin.includes("raipur"));

  return {
    involvesKorba,
    involvesRaipur,
    hubLabel: useKorbaDesk ? "Korba Dispatch" : "Raipur Dispatch",
    phoneDisplay: useKorbaDesk
      ? KORBA_PHONE_DISPLAY
      : RAIPUR_PHONE_DISPLAY,
    phoneTel: useKorbaDesk ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL,
    whatsapp: useKorbaDesk ? KORBA_WHATSAPP : RAIPUR_WHATSAPP,
  };
}

function getRelatedRoutesFromDb(currentSlug: string) {
  const allSlugs = Object.keys(routeDatabase);
  const currentIdx = allSlugs.indexOf(currentSlug);
  const current = routeDatabase[currentSlug];

  const sameOrigin = allSlugs.filter(
    (slug) =>
      slug !== currentSlug &&
      current?.from &&
      routeDatabase[slug]?.from?.toLowerCase() ===
        current.from.toLowerCase()
  );

  const others = allSlugs.filter(
    (slug) => slug !== currentSlug && !sameOrigin.includes(slug)
  );

  const pool = [...sameOrigin, ...others];

  if (!pool.length) return [];

  const offset = currentIdx >= 0 ? (currentIdx * 3) % pool.length : 0;

  const picked: { slug: string; label: string }[] = [];

  for (let i = 0; picked.length < 6 && i < pool.length; i++) {
    const slug = pool[(offset + i) % pool.length];
    const item = routeDatabase[slug];

    if (item) {
      picked.push({
        slug,
        label: item.h1 || slug.replace(/-/g, " "),
      });
    }
  }

  return picked;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const cleanSlug = decodeURIComponent(rawSlug).toLowerCase().trim();
  const route = routeDatabase[cleanSlug];

  if (!route) {
    return {
      title: "Route Not Found",
      robots: { index: false, follow: false },
    };
  }

  const endpoints = extractRouteEndpoints(cleanSlug, route);

  const fareSummary = endpoints
    ? getRouteFareSummary(
        endpoints.fromSlug,
        endpoints.toSlug,
        endpoints.fromName,
        endpoints.toName
      )
    : null;

  const { involvesKorba, involvesRaipur, phoneDisplay } = getHubContext(
    cleanSlug,
    endpoints?.fromName ?? route.from,
    endpoints?.toName ?? route.to
  );

  const rawBaseTitle = cleanPageTitle(route.title || route.h1 || "");

  const baseTitle =
    fareSummary && endpoints
      ? `${endpoints.fromName} to ${endpoints.toName} Cab @ ${fareSummary.startingFareFormatted} | Zero Return Fare`
      : rawBaseTitle;

  const fullTitle = `${baseTitle} | ${BUSINESS_NAME}`;
  const canonical = `${SITE_URL}/routes/${cleanSlug}`;

  const description =
    fareSummary && endpoints
      ? `Book 24/7 ${endpoints.fromName} to ${endpoints.toName} one-way taxi from ${fareSummary.startingFareFormatted} (Dzire), ${formatINR(fareSummary.faresByVehicle.ertiga.oneWay)} (Ertiga) and ${formatINR(fareSummary.faresByVehicle.crysta.oneWay)} (Crysta). ${fareSummary.distanceLabel} • ${fareSummary.durationLabel}. Call ${phoneDisplay}.`
      : route.desc ||
        `Book ${route.h1} with ${BUSINESS_NAME} for one-way taxi, round-trip cab and outstation travel. Call ${phoneDisplay}.`;

  const keywords = [
    route.h1,
    ...(endpoints
      ? [
          `${endpoints.fromName} to ${endpoints.toName} taxi`,
          `${endpoints.fromName} to ${endpoints.toName} cab`,
          `${endpoints.fromName} to ${endpoints.toName} taxi service`,
          `${endpoints.fromName} to ${endpoints.toName} one way taxi`,
          `${endpoints.fromName} to ${endpoints.toName} cab fare`,
          `${endpoints.fromName} to ${endpoints.toName} round trip cab`,
        ]
      : []),
    ...(involvesKorba
      ? [
          "taxi service in korba chhattisgarh",
          "korba bus stand road taxi booking",
          "balco ntpc korba cab service",
        ]
      : []),
    ...(involvesRaipur
      ? [
          "raipur taxi service",
          "swami vivekananda airport taxi",
          "one way taxi chhattisgarh",
        ]
      : []),
    BUSINESS_NAME,
  ].filter(Boolean);

  return {
    title: baseTitle,
    description,
    keywords,
    alternates: {
      canonical,
      languages: { "en-IN": canonical },
    },
    other: {
      "geo.region": "IN-CT",
      "geo.placename": endpoints
        ? `${endpoints.fromName}, ${endpoints.toName}, Chhattisgarh`
        : "Korba, Raipur, Chhattisgarh",
      "geo.position": involvesKorba
        ? "22.3595;82.7501"
        : "21.2514;81.6296",
      ICBM: involvesKorba ? "22.3595, 82.7501" : "21.2514, 81.6296",
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: BUSINESS_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${baseTitle} - ${BUSINESS_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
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
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const cleanSlug = decodeURIComponent(rawSlug).toLowerCase().trim();

  if (rawSlug !== cleanSlug && routeDatabase[cleanSlug]) {
    permanentRedirect(`/routes/${cleanSlug}`);
  }

  const route = routeDatabase[cleanSlug];

  if (!route) notFound();

  const endpoints = extractRouteEndpoints(cleanSlug, route);

  const fareSummary = endpoints
    ? getRouteFareSummary(
        endpoints.fromSlug,
        endpoints.toSlug,
        endpoints.fromName,
        endpoints.toName
      )
    : null;

  const canonical = `${SITE_URL}/routes/${cleanSlug}`;

  const {
    involvesKorba,
    involvesRaipur,
    hubLabel,
    phoneDisplay,
    phoneTel,
    whatsapp,
  } = getHubContext(
    cleanSlug,
    endpoints?.fromName ?? route.from,
    endpoints?.toName ?? route.to
  );

  const relatedRoutes = getRelatedRoutesFromDb(cleanSlug);

  const dynamicH1 =
    endpoints && fareSummary
      ? `${endpoints.fromName} to ${endpoints.toName} Taxi & Cab Service`
      : cleanPageTitle(route.h1 || route.title || "");

  const routeFaqs =
    fareSummary && endpoints
      ? [
          {
            question: `What is the starting cab fare from ${endpoints.fromName} to ${endpoints.toName}?`,
            answer: `One-way cab fare starts at ${fareSummary.startingFareFormatted} for Swift Dzire, ${formatINR(fareSummary.faresByVehicle.ertiga.oneWay)} for Ertiga and ${formatINR(fareSummary.faresByVehicle.crysta.oneWay)} for Innova Crysta. The approximate distance is ${fareSummary.distanceLabel} and travel time is ${fareSummary.durationLabel}.`,
          },
          {
            question: `Are there hidden charges on this one-way route?`,
            answer:
              "Our route pricing is shared upfront. Applicable highway tolls, state permits and parking charges are communicated clearly during booking.",
          },
          {
            question: `Can I book a taxi for a round trip?`,
            answer:
              "Yes. You can request one-way, round-trip and outstation AC cab bookings, subject to vehicle availability and the applicable fare.",
          },
          {
            question: `How can I confirm my taxi booking?`,
            answer:
              "Use the fare calculator or contact our dispatch desk through phone or WhatsApp to confirm your journey details and vehicle availability.",
          },
        ]
      : [];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `${dynamicH1} | ${BUSINESS_NAME}`,
        description:
          route.desc ||
          `Book ${dynamicH1} with ${BUSINESS_NAME} for one-way and round-trip AC cab service.`,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${canonical}#service` },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Routes",
            item: `${SITE_URL}/routes`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: dynamicH1,
            item: canonical,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${canonical}#localbusiness`,
        name: BUSINESS_NAME,
        url: SITE_URL,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: phoneTel,
        email: "khaturides@gmail.com",
        priceRange: fareSummary
          ? `${fareSummary.startingFareFormatted} - ${formatINR(fareSummary.highFare)}`
          : `₹${SEDAN_RATE}/km - ₹${CRYSTA_RATE}/km`,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            involvesRaipur && !involvesKorba
              ? "Near Mana Camp, Airport Road"
              : "Bus Stand Road",
          addressLocality:
            involvesRaipur && !involvesKorba ? "Raipur" : "Korba",
          addressRegion: "Chhattisgarh",
          addressCountry: "IN",
        },
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: dynamicH1,
        serviceType: "Outstation & One-Way Taxi Service",
        url: canonical,
        provider: { "@id": `${canonical}#localbusiness` },
        areaServed: [
          ...(endpoints
            ? [
                { "@type": "Place", name: endpoints.fromName },
                { "@type": "Place", name: endpoints.toName },
              ]
            : []),
          { "@type": "State", name: "Chhattisgarh" },
        ],
        ...(fareSummary
          ? {
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "INR",
                lowPrice: String(fareSummary.startingFare),
                highPrice: String(fareSummary.highFare),
                offerCount: 3,
                url: canonical,
              },
            }
          : {}),
      },
      ...(routeFaqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${canonical}#faq`,
              mainEntity: routeFaqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  const whatsappText = encodeURIComponent(
    endpoints
      ? `Namaste Khatu Rides, I need a cab booking from ${endpoints.fromName} to ${endpoints.toName}.`
      : `Namaste Khatu Rides, I need a cab booking for ${dynamicH1}.`
  );

  const whatsappUrl = `https://wa.me/${whatsapp}?text=${whatsappText}`;

  return (
    <div className="min-h-screen overflow-hidden bg-[#F5F7FA] text-slate-900">

      {/* Animation and expandable content styles */}
      <style>{`
        @keyframes routeReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes routeFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .route-reveal {
          animation: routeReveal .7s cubic-bezier(.22,1,.36,1) both;
        }

        .route-delay-1 { animation-delay: .08s; }
        .route-delay-2 { animation-delay: .16s; }
        .route-delay-3 { animation-delay: .24s; }
        .route-delay-4 { animation-delay: .32s; }

        .route-section {
          animation: routeReveal .65s ease-out both;
        }

        .route-expand summary {
          list-style: none;
          cursor: pointer;
        }

        .route-expand summary::-webkit-details-marker {
          display: none;
        }

        .route-expand .expand-icon {
          transition: transform .3s ease;
        }

        .route-expand[open] .expand-icon {
          transform: rotate(180deg);
        }

        .route-expand .expand-content {
          animation: routeFade .3s ease-out both;
        }

        .route-faq summary {
          list-style: none;
          cursor: pointer;
        }

        .route-faq summary::-webkit-details-marker {
          display: none;
        }

        .route-faq .faq-icon {
          transition: transform .25s ease;
        }

        .route-faq[open] .faq-icon {
          transform: rotate(180deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .route-reveal,
          .route-section,
          .route-expand .expand-content {
            animation: none !important;
          }

          .route-expand .expand-icon,
          .route-faq .faq-icon {
            transition: none !important;
          }
        }
      `}</style>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      {/* ================= HERO ================= */}

      <header className="relative overflow-hidden bg-[#071326] text-white">

        <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-amber-400/[0.09] blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-blue-500/[0.10] blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-7 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-20">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="route-reveal mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-400"
          >
            <Link href="/" className="transition hover:text-amber-400">
              Home
            </Link>
            <span>/</span>
            <Link href="/routes" className="transition hover:text-amber-400">
              Taxi Routes
            </Link>
            <span>/</span>
            <span className="max-w-[220px] truncate font-medium text-amber-400">
              {dynamicH1}
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">

            {/* Left content */}
            <div className="route-reveal route-delay-1 lg:col-span-7">

              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles size={14} />
                  {hubLabel}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-2 text-[11px] font-semibold text-emerald-300">
                  <CheckCircle2 size={14} />
                  Passenger Cab Service
                </span>
              </div>

              <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.16] tracking-tight sm:text-4xl lg:text-[52px]">
                {dynamicH1}
              </h1>

              <p
                data-aeo-summary="true"
                className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base"
              >
                {fareSummary && endpoints
                  ? `Book your ${endpoints.fromName} to ${endpoints.toName} journey with Khatu Rides Travels Co. Choose from comfortable AC cabs with transparent one-way fares starting at ${fareSummary.startingFareFormatted}. Enjoy convenient doorstep pickup and direct booking assistance.`
                  : route.desc}
              </p>

              {/* Benefits */}
              <div className="mt-7 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">

                <div className="flex items-center gap-2.5 text-slate-200">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400" />
                  Verified Chauffeurs
                </div>

                <div className="flex items-center gap-2.5 text-slate-200">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  Transparent Fare
                </div>

                <div className="flex items-center gap-2.5 text-slate-200">
                  <MapPin className="h-5 w-5 shrink-0 text-amber-400" />
                  Doorstep Pickup
                </div>

                <div className="flex items-center gap-2.5 text-slate-200">
                  <Headphones className="h-5 w-5 shrink-0 text-amber-400" />
                  Booking Assistance
                </div>

              </div>

              {/* Primary actions */}
              <div className="mt-8 flex flex-wrap gap-3">

                <a
                  href={`tel:${phoneTel}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-400/10 transition hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  <Phone size={17} />
                  Call for Booking
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.07] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  <MessageCircle size={18} className="text-emerald-400" />
                  WhatsApp
                </a>

              </div>

            </div>

            {/* Right fare card */}
            <div className="route-reveal route-delay-3 lg:col-span-5">

              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-xl sm:p-7">

                <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-amber-400/10 blur-3xl" />

                <div className="relative">

                  <div className="flex items-center justify-between gap-3">

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[.18em] text-amber-300">
                        Your Journey Starts At
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        One-way cab fare
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-300">
                      <CarFront size={23} />
                    </div>

                  </div>

                  <div className="mt-5">
                    <span className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                      {fareSummary
                        ? fareSummary.startingFareFormatted
                        : `₹${SEDAN_RATE}/km`}
                    </span>
                  </div>

                  {fareSummary && (
                    <div className="mt-5 grid grid-cols-2 gap-3">

                      <div className="rounded-xl border border-white/10 bg-black/10 p-3">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Distance
                        </p>
                        <p className="mt-1 text-base font-bold text-white">
                          {fareSummary.distanceLabel}
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-black/10 p-3">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Travel Time
                        </p>
                        <p className="mt-1 text-base font-bold text-white">
                          {fareSummary.durationLabel}
                        </p>
                      </div>

                    </div>
                  )}

                  <div className="my-5 h-px bg-white/10" />

                  <div className="space-y-3 text-sm text-slate-300">

                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-400" />
                      AC vehicle options
                    </div>

                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-400" />
                      One-way and round-trip bookings
                    </div>

                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-400" />
                      Direct booking assistance
                    </div>

                  </div>

                  <a
                    href="#fare-calculator"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
                  >
                    Calculate Your Cab Fare
                    <ArrowRight size={17} />
                  </a>

                  <p className="mt-3 text-center text-[10px] text-slate-400">
                    Final fare subject to booking details and applicable charges.
                  </p>

                </div>
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        {/* Route information */}
        {fareSummary && endpoints && (
          <section className="route-section grid gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
                <RouteIcon size={17} />
                Route Corridor
              </div>

              <p className="mt-3 text-lg font-extrabold text-slate-900">
                {fareSummary.highwayCorridor}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {fareSummary.distanceLabel} approximate distance
              </p>

            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Compass size={17} />
                Fare Advantage
              </div>

              <p className="mt-3 text-lg font-extrabold text-slate-900">
                One-Way Billing
              </p>

              <p className="mt-1 text-xs text-slate-500">
                No return-distance fare for eligible single-side drops.
              </p>

            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                <Clock size={17} />
                Journey Duration
              </div>

              <p className="mt-3 text-lg font-extrabold text-slate-900">
                {fareSummary.durationLabel}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Approximate road travel time.
              </p>

            </div>

          </section>
        )}

        {/* ================= FARE CALCULATOR ================= */}

        <section
          id="fare-calculator"
          aria-label="Cab fare calculator and booking"
          className="route-section scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >

          <div className="border-b border-slate-100 px-5 py-6 sm:px-8">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.16em] text-amber-600">
                  Instant Fare Estimator
                </p>

                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  Calculate Your Taxi Fare
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Select your journey and vehicle to get your estimated fare.
                </p>
              </div>

              <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 sm:flex">
                <CarFront size={25} />
              </div>

            </div>

          </div>

          <div className="p-3 sm:p-7">
            <RoutePageClient slug={cleanSlug} route={route} />
          </div>

        </section>

        {/* ================= VEHICLE FARES ================= */}

        {fareSummary && endpoints && (
          <section className="route-section space-y-5">

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.16em] text-amber-600">
                  Transparent Pricing
                </p>

                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  {endpoints.fromName} to {endpoints.toName} Cab Fare
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Compare available vehicle categories and their one-way fares.
                </p>
              </div>

              <span className="w-fit rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
                One-Way Fare
              </span>

            </div>

            <RouteStartingFareCard
              origin={endpoints.fromName}
              destination={endpoints.toName}
              fareSummary={fareSummary}
              phoneTel={phoneTel}
              phoneDisplay={phoneDisplay}
              whatsappNumber={whatsapp}
            />

          </section>
        )}

        {/* ================= EXPANDABLE ROUTE DETAILS ================= */}

        {fareSummary && endpoints && (
          <section className="route-section">

            <details className="route-expand group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

              <summary className="flex items-center justify-between gap-4 px-5 py-5 transition hover:bg-slate-50 sm:px-7">

                <div className="flex items-center gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Compass size={22} />
                  </div>

                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
                      Complete Route Information
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Distance, duration, fare and booking details
                    </p>
                  </div>

                </div>

                <div className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition group-hover:border-amber-300 group-hover:text-amber-700">

                  <span className="hidden sm:inline">
                    View Details
                  </span>

                  <ChevronDown className="expand-icon h-4 w-4" />

                </div>

              </summary>

              <div className="expand-content border-t border-slate-100 px-5 py-6 sm:px-7">

                <div className="grid gap-5 sm:grid-cols-2">

                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Pickup Location
                    </p>
                    <p className="mt-2 text-lg font-extrabold text-slate-900">
                      {endpoints.fromName}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Drop Location
                    </p>
                    <p className="mt-2 text-lg font-extrabold text-slate-900">
                      {endpoints.toName}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Highway Corridor
                    </p>
                    <p className="mt-2 font-bold text-slate-900">
                      {fareSummary.highwayCorridor}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Approximate Journey
                    </p>
                    <p className="mt-2 font-bold text-slate-900">
                      {fareSummary.distanceLabel} • {fareSummary.durationLabel}
                    </p>
                  </div>

                </div>

                <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/60 p-5">

                  <h3 className="font-bold text-slate-900">
                    Booking Information
                  </h3>

                  <ul className="mt-3 space-y-2.5 text-sm leading-6 text-slate-600">

                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                      One-way, round-trip and outstation cab booking options.
                    </li>

                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                      Vehicle availability is confirmed by the dispatch desk.
                    </li>

                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                      Applicable toll, parking and permit charges are communicated during booking.
                    </li>

                  </ul>

                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0D172A] px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
                >
                  <MessageCircle size={17} className="text-emerald-400" />
                  Enquire About This Route
                  <ArrowRight size={16} />
                </a>

              </div>

            </details>

          </section>
        )}

        {/* ================= FAQ SECTION ================= */}

        {routeFaqs.length > 0 && (
          <section className="route-section">

            <div className="mb-5">

              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-amber-600">
                Booking Assistance
              </p>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Frequently Asked Questions
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Everything you need to know about this taxi route.
              </p>

            </div>

            <div className="space-y-3">

              {routeFaqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="route-faq group rounded-2xl border border-slate-200 bg-white transition hover:border-amber-300 hover:shadow-sm"
                >

                  <summary className="flex items-center justify-between gap-4 px-5 py-5">

                    <div className="flex items-start gap-3">

                      <span className="mt-0.5 text-xs font-extrabold text-amber-600">
                        0{index + 1}
                      </span>

                      <h3 className="text-sm font-bold leading-6 text-slate-900 sm:text-base">
                        {faq.question}
                      </h3>

                    </div>

                    <ChevronDown className="faq-icon h-5 w-5 shrink-0 text-slate-400" />

                  </summary>

                  <div className="border-t border-slate-100 px-5 py-4 pl-11 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </div>

                </details>
              ))}

            </div>

          </section>
        )}

        {/* ================= LOCAL DISPATCH ================= */}

        {(involvesKorba || involvesRaipur) && (
          <section className="route-section overflow-hidden rounded-3xl bg-[#0A172B] p-6 text-white sm:p-8">

            <div className="grid gap-6 md:grid-cols-12 md:items-center">

              <div className="md:col-span-8">

                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-amber-400">
                  <Building2 size={17} />
                  Local Dispatch Centre
                </div>

                <h2 className="mt-3 text-xl font-extrabold sm:text-2xl">
                  {involvesKorba
                    ? "Khatu Rides Korba Head Office"
                    : "Khatu Rides Raipur Dispatch Hub"}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                  {involvesKorba
                    ? "Our Korba dispatch team assists with taxi bookings across Korba, BALCO, Transport Nagar, NTPC, Katghora and nearby areas."
                    : "Our Raipur dispatch team assists with taxi bookings around Mana Camp, Swami Vivekananda Airport, railway station and nearby areas."}
                </p>

              </div>

              <div className="md:col-span-4 md:text-right">

                <p className="mb-3 text-xs font-medium text-slate-400">
                  Contact our booking desk
                </p>

                <a
                  href={`tel:${phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
                >
                  <Phone size={17} />
                  {phoneDisplay}
                </a>

              </div>

            </div>

          </section>
        )}

        {/* ================= RELATED ROUTES ================= */}

        {relatedRoutes.length > 0 && (
          <section className="route-section">

            <div className="mb-5 flex items-end justify-between gap-3">

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.16em] text-amber-600">
                  Discover More
                </p>

                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  Explore More Taxi Routes
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Discover additional cab routes with Khatu Rides.
                </p>
              </div>

              <Link
                href="/routes"
                className="hidden shrink-0 items-center gap-1 text-sm font-bold text-amber-700 transition hover:text-amber-900 sm:flex"
              >
                All Routes
                <ArrowRight size={16} />
              </Link>

            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

              {relatedRoutes.map((item) => (
                <Link
                  key={item.slug}
                  href={`/routes/${item.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-md"
                >

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-amber-600 transition group-hover:bg-amber-50">
                      <CarFront size={20} />
                    </div>

                    <span className="text-sm font-bold leading-5 text-slate-800">
                      {item.label}
                    </span>

                  </div>

                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-amber-600" />

                </Link>
              ))}

            </div>

            <Link
              href="/routes"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 sm:hidden"
            >
              Explore All Routes
              <ArrowRight size={16} />
            </Link>

          </section>
        )}

        {/* ================= FINAL BOOKING CTA ================= */}

        <section className="route-section rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50 via-white to-white p-6 sm:p-9">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-amber-700">
                Ready to Travel?
              </p>

              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
                Book Your Cab with Khatu Rides
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                Get in touch with our booking desk for vehicle availability,
                journey details and fare confirmation.
              </p>

            </div>

            <div className="flex shrink-0 flex-wrap gap-3">

              <a
                href={`tel:${phoneTel}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A172B] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                <Phone size={17} />
                Call Now
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle size={17} />
                WhatsApp
              </a>

            </div>

          </div>

        </section>

      </main>

      {/* No RouteFloatingActions component.
          No extra floating call, WhatsApp or calculator buttons. */}

    </div>
  );
}
