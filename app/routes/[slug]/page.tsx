// app/routes/[slug]/page.tsx

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";

import { routeDatabase } from "@/lib/routeDatabase";
import RoutePageClient from "@/components/RoutePageClient";
import { ArrowRight, Building2, PhoneCall } from "lucide-react";

const SITE_URL = "https://khaturidescg.in";
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const KORBA_PHONE_TEL = "+919893694232";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const RAIPUR_PHONE_TEL = "+919244137353";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

/* =========================================================
   STATIC PARAMS
========================================================= */

export async function generateStaticParams() {
  return Object.keys(routeDatabase).map((slug) => ({
    slug,
  }));
}

/* =========================================================
   HELPER: DETECT KORBA / RAIPUR DESK & CLEAN TITLE
========================================================= */

function cleanPageTitle(rawTitle: string) {
  return rawTitle
    .replace(/\s*\|\s*Khatu Rides Travels(\s*Co\.)?\s*$/i, "")
    .trim();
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
  const offset = currentIdx >= 0 ? (currentIdx * 3) % Math.max(pool.length, 1) : 0;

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
   METADATA (SEO, AEO & GEO)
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

  const { involvesKorba, involvesRaipur, phoneDisplay } = getHubContext(
    cleanSlug,
    route.from,
    route.to
  );

  const baseTitle = cleanPageTitle(route.title || route.h1);
  const fullTitle = `${baseTitle} | ${BUSINESS_NAME}`;
  const canonical = `${SITE_URL}/routes/${cleanSlug}`;

  const description =
    route.desc ||
    `Book 24/7 ${route.h1} with ${BUSINESS_NAME} for one-way taxi, round-trip cab & outstation travel in Swift Dzire, Ertiga & Innova Crysta. Call ${phoneDisplay}.`;

  const keywords = [
    route.h1,
    ...(route.from && route.to
      ? [
          `${route.from} to ${route.to} taxi`,
          `${route.from} to ${route.to} cab`,
          `${route.from} to ${route.to} taxi service`,
          `${route.from} to ${route.to} cab service`,
          `${route.from} to ${route.to} one way taxi`,
          `${route.from} to ${route.to} one way cab`,
          `${route.from} to ${route.to} cab fare`,
          `${route.from} to ${route.to} round trip cab`,
          `${route.from} to ${route.to} outstation taxi`,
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
   MAIN PAGE COMPONENT (SSR JSON-LD + INTERNAL LINKS + CLIENT UI)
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

  const canonical = `${SITE_URL}/routes/${cleanSlug}`;
  const { involvesKorba, involvesRaipur, phoneDisplay, phoneTel } =
    getHubContext(cleanSlug, route.from, route.to);
  const relatedRoutes = getRelatedRoutesFromDb(cleanSlug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `${cleanPageTitle(route.title || route.h1)} | ${BUSINESS_NAME}`,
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
        breadcrumb: {
          "@id": `${canonical}#breadcrumb`,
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
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: route.h1,
        serviceType: "Outstation & One-Way Taxi Service",
        url: canonical,
        description:
          route.desc ||
          `24/7 one-way and round-trip AC taxi service for ${route.h1} with verified drivers.`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: [
          ...(route.from ? [{ "@type": "Place", name: route.from }] : []),
          ...(route.to ? [{ "@type": "Place", name: route.to }] : []),
          { "@type": "State", name: "Chhattisgarh" },
        ],
      },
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