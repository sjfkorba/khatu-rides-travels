// app/routes/[slug]/page.tsx

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";

import { routeDatabase } from "@/lib/routeDatabase";
import RoutePageClient from "@/components/RoutePageClient";
import RouteStartingFareCard from "@/components/RouteStartingFareCard";
import { getRouteFareSummary, formatINR } from "@/lib/routeFareHelper";
import { VEHICLES } from "@/lib/fareCalculator"; // <-- Yahan apni central fare engine file ka exact path rakhein
import { ArrowRight, Building2, PhoneCall } from "lucide-react";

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

/* =========================================================
   STATIC PARAMS
========================================================= */

export async function generateStaticParams() {
  return Object.keys(routeDatabase).map((slug) => ({
    slug,
  }));
}

/* =========================================================
   HELPERS: ENDPOINT EXTRACTION, DESK ROUTING & CLEAN TITLE
========================================================= */

function cleanPageTitle(rawTitle: string) {
  return rawTitle
    .replace(/\s*\|\s*Khatu Rides Travels(\s*Co\.)?\s*$/i, "")
    .trim();
}

function toDisplayCity(slugPart: string) {
  return slugPart
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function extractRouteEndpoints(
  slug: string,
  route: { from?: string; to?: string; h1?: string }
) {
  if (route.from && route.to) {
    return {
      fromName: route.from,
      toName: route.to,
      fromSlug: route.from.toLowerCase().trim(),
      toSlug: route.to.toLowerCase().trim(),
    };
  }

  // Handle slugs like "raipur-to-korba-taxi" or "korba-to-raipur-cab"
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
  const involvesKorba =
    combined.includes("korba") ||
    combined.includes("balco") ||
    combined.includes("dipka") ||
    combined.includes("gevra") ||
    combined.includes("kusmunda") ||
    combined.includes("katghora") ||
    combined.includes("champa");

  const involvesRaipur =
    combined.includes("raipur") ||
    combined.includes("bhilai") ||
    combined.includes("durg");

  const useKorbaDesk =
    (from || slug).toLowerCase().includes("korba") ||
    (involvesKorba && !(from || slug).toLowerCase().includes("raipur"));

  return {
    involvesKorba,
    involvesRaipur,
    phoneDisplay: useKorbaDesk ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY,
    phoneTel: useKorbaDesk ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL,
    whatsapp: useKorbaDesk ? KORBA_WHATSAPP : RAIPUR_WHATSAPP,
  };
}

function getRelatedRoutesFromDb(currentSlug: string) {
  const allSlugs = Object.keys(routeDatabase);
  const currentIdx = allSlugs.indexOf(currentSlug);
  const current = routeDatabase[currentSlug];

  const sameOrigin = allSlugs.filter(
    (s) =>
      s !== currentSlug &&
      current?.from &&
      routeDatabase[s]?.from?.toLowerCase() === current.from.toLowerCase()
  );

  const others = allSlugs.filter(
    (s) => s !== currentSlug && !sameOrigin.includes(s)
  );

  const pool = [...sameOrigin, ...others];
  const offset =
    currentIdx >= 0 ? (currentIdx * 3) % Math.max(pool.length, 1) : 0;

  const picked: { slug: string; label: string }[] = [];
  for (let i = 0; picked.length < 6 && i < pool.length; i++) {
    const s = pool[(offset + i) % pool.length];
    const item = routeDatabase[s];
    if (item) {
      picked.push({
        slug: s,
        label: item.h1 || s.replace(/-/g, " "),
      });
    }
  }
  return picked;
}

/* =========================================================
   METADATA (CANONICAL-SAFE SEO, STARTING FARE, AEO & GEO)
========================================================= */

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
      robots: {
        index: false,
        follow: false,
      },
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

  const rawBaseTitle = cleanPageTitle(route.title || route.h1);
  const baseTitle =
    fareSummary && endpoints
      ? `${endpoints.fromName} to ${endpoints.toName} Cab @ ${fareSummary.startingFareFormatted} | Zero Hidden Charges`
      : rawBaseTitle;
  const fullTitle = `${baseTitle} | ${BUSINESS_NAME}`;
  const canonical = `${SITE_URL}/routes/${cleanSlug}`;

  const description =
    fareSummary && endpoints
      ? `Book 24/7 ${endpoints.fromName} to ${endpoints.toName} one-way taxi starting @ ${fareSummary.startingFareFormatted} (Dzire), ${formatINR(
          fareSummary.faresByVehicle.ertiga.oneWay
        )} (Ertiga) & ${formatINR(
          fareSummary.faresByVehicle.crysta.oneWay
        )} (Crysta). Distance: ${fareSummary.distanceLabel} (${
          fareSummary.durationLabel
        }). Zero return fare & zero hidden charges. Call ${phoneDisplay}.`
      : route.desc ||
        `Book 24/7 ${route.h1} with ${BUSINESS_NAME} for one-way taxi, round-trip cab & outstation travel in Swift Dzire, Ertiga & Innova Crysta. Call ${phoneDisplay}.`;

  const keywords = [
    route.h1,
    ...(endpoints
      ? [
          `${endpoints.fromName} to ${endpoints.toName} taxi`,
          `${endpoints.fromName} to ${endpoints.toName} cab`,
          `${endpoints.fromName} to ${endpoints.toName} taxi service`,
          `${endpoints.fromName} to ${endpoints.toName} cab service`,
          `${endpoints.fromName} to ${endpoints.toName} one way taxi`,
          `${endpoints.fromName} to ${endpoints.toName} one way cab`,
          `${endpoints.fromName} to ${endpoints.toName} cab fare`,
          `${endpoints.fromName} to ${endpoints.toName} round trip cab`,
          `${endpoints.fromName} to ${endpoints.toName} outstation taxi`,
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
          "swami vivekananda airport mana cab",
          "one way taxi chhattisgarh",
        ]
      : []),
    BUSINESS_NAME,
  ].filter(Boolean);

  return {
    // Uses layout.tsx template: "%s | Khatu Rides Travels Co."
    title: baseTitle,
    description,
    keywords,

    alternates: {
      canonical,
      languages: {
        "en-IN": canonical,
      },
    },

    other: {
      "geo.region": "IN-CT",
      "geo.placename": endpoints
        ? `${endpoints.fromName}, ${endpoints.toName}, Chhattisgarh`
        : "Korba, Raipur, Chhattisgarh",
      "geo.position": involvesKorba ? "22.3595;82.7501" : "21.2514;81.6296",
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

/* =========================================================
   MAIN PAGE COMPONENT (SSR JSON-LD + FARE CARD + CLIENT UI)
========================================================= */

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

  if (!route) {
    notFound();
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

  const canonical = `${SITE_URL}/routes/${cleanSlug}`;
  const { involvesKorba, involvesRaipur, phoneDisplay, phoneTel, whatsapp } =
    getHubContext(
      cleanSlug,
      endpoints?.fromName ?? route.from,
      endpoints?.toName ?? route.to
    );
  const relatedRoutes = getRelatedRoutesFromDb(cleanSlug);

  const routeFaqs =
    fareSummary && endpoints
      ? [
          {
            question: `What is the starting cab fare, distance, and travel time for ${endpoints.fromName} to ${endpoints.toName}?`,
            answer: `One-way cab fare from ${endpoints.fromName} to ${endpoints.toName} starts at ${fareSummary.startingFareFormatted} for Maruti Swift Dzire, ${formatINR(
              fareSummary.faresByVehicle.ertiga.oneWay
            )} for Maruti Ertiga, and ${formatINR(
              fareSummary.faresByVehicle.crysta.oneWay
            )} for Toyota Innova Crysta (including 10% B2C online discount). The road distance is ${fareSummary.distanceLabel} (${fareSummary.highwayCorridor}), taking ${fareSummary.durationLabel} with zero return fare and zero hidden charges.`,
          },
          {
            question: `Are there any hidden charges or return fares on ${endpoints.fromName} to ${endpoints.toName} one-way bookings?`,
            answer: `No. With ${BUSINESS_NAME}, you pay strictly for a single-side drop from ${endpoints.fromName} to ${endpoints.toName} with zero return fare and complete upfront clarity on highway tolls and parking.`,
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
        name:
          fareSummary && endpoints
            ? `${endpoints.fromName} to ${endpoints.toName} Cab @ ${fareSummary.startingFareFormatted} | ${BUSINESS_NAME}`
            : `${cleanPageTitle(route.title || route.h1)} | ${BUSINESS_NAME}`,
        description:
          route.desc ||
          `Book ${route.h1} with ${BUSINESS_NAME} for 24/7 one-way and round-trip AC cab service.`,
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${canonical}#service`,
        },
        mainEntity: {
          "@id": `${canonical}#localbusiness`,
        },
        breadcrumb: {
          "@id": `${canonical}#breadcrumb`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "main p"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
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
            name: "Routes",
            item: `${SITE_URL}/routes`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: route.h1,
            item: canonical,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${canonical}#localbusiness`,
        name: `${BUSINESS_NAME} - ${route.h1}`,
        url: canonical,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: phoneTel,
        email: "khaturides@gmail.com",
        priceRange: fareSummary
          ? `${fareSummary.startingFareFormatted} - ${formatINR(fareSummary.highFare)}`
          : `₹${SEDAN_RATE}/km - ₹${CRYSTA_RATE}/km`,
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
          streetAddress:
            involvesRaipur && !involvesKorba
              ? "Mana Airport & Station Road Hub"
              : "Bus Stand Road",
          addressLocality:
            involvesRaipur && !involvesKorba ? "Raipur" : "Korba",
          addressRegion: "Chhattisgarh",
          postalCode:
            involvesRaipur && !involvesKorba ? "492001" : "495684",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: involvesKorba ? 22.3595 : 21.2514,
          longitude: involvesKorba ? 82.7501 : 81.6296,
        },
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: route.h1,
        serviceType: "Outstation & One-Way Taxi Service",
        url: canonical,
        description:
          route.desc ||
          `24/7 one-way and round-trip AC taxi service for ${route.h1}${
            fareSummary
              ? ` starting @ ${fareSummary.startingFareFormatted} (${fareSummary.distanceLabel}, ${fareSummary.durationLabel})`
              : ""
          } with verified drivers and zero hidden charges.`,
        provider: {
          "@id": `${canonical}#localbusiness`,
        },
        areaServed: [
          ...(endpoints
            ? [
                { "@type": "Place", name: endpoints.fromName },
                { "@type": "Place", name: endpoints.toName },
              ]
            : []),
          { "@type": "State", name: "Chhattisgarh" },
        ],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          ...(fareSummary
            ? {
                lowPrice: String(fareSummary.startingFare),
                highPrice: String(fareSummary.highFare),
              }
            : {
                lowPrice: String(SEDAN_RATE),
                highPrice: String(CRYSTA_RATE),
              }),
          availability: "https://schema.org/InStock",
          offerCount: "3",
          url: canonical,
        },
      },
      ...(routeFaqs.length > 0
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

  return (
    <>
      {/* Server-Rendered SEO + AEO + GEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <RoutePageClient slug={cleanSlug} route={route} />

      {/* Live Starting Fare & Vehicle Breakdown Table */}
      {fareSummary && endpoints && (
        <div className="bg-slate-50 pb-8">
          <RouteStartingFareCard
            origin={endpoints.fromName}
            destination={endpoints.toName}
            fareSummary={fareSummary}
            phoneTel={phoneTel}
            phoneDisplay={phoneDisplay}
            whatsappNumber={whatsapp}
          />
        </div>
      )}

      {/* Server-Rendered Hyperlocal Hub Bar & Internal Links for Google Crawl Depth */}
      <section className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {(involvesKorba || involvesRaipur) && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700">
                  <Building2 className="h-4 w-4" /> Local Chhattisgarh Dispatch
                </div>
                <h2 className="text-lg font-black text-slate-900">
                  {involvesKorba
                    ? "Korba Head Office (Bus Stand Road, Transport Nagar, BALCO & NTPC)"
                    : "Raipur Hub (Swami Vivekananda Airport Mana, Station Road & Nava Raipur)"}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  24/7 doorstep pickup &amp; drop across all colonies, railway
                  stations, and industrial townships with zero hidden charges.
                </p>
              </div>
              <a
                href={`tel:${phoneTel}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-black text-white hover:bg-slate-800 transition"
              >
                <PhoneCall className="h-4 w-4 text-amber-400" />
                Call {phoneDisplay}
              </a>
            </div>
          )}

          {relatedRoutes.length > 0 && (
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Explore More Taxi Routes in Chhattisgarh
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {relatedRoutes.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/routes/${item.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 transition hover:border-amber-400 hover:bg-amber-50"
                  >
                    <span className="text-sm font-bold text-slate-800">
                      {item.label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-amber-600 transition group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}