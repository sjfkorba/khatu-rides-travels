// app/taxi-service-in-[city]/page.tsx

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";

import RouteHero from "@/components/RouteHero";
import { VEHICLES } from "@/lib/fareCalculator"; // <-- Yahan apni central fare engine file ka exact path rakhein
import { getRouteFareSummary, formatINR } from "@/lib/routeFareHelper";
import { PHONE } from "@/components/data";
import Navbar from "@/components/landing/Navbar";
import FloatingContact from "@/components/FloatingContact";

import {
  MapPin,
  ShieldCheck,
  Clock,
  CreditCard,
  CheckCircle2,
  CarFront,
  Search,
  Navigation,
  ChevronRight,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  Building2,
} from "lucide-react";

/* =========================================================
   SITE CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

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
const ERTIGA_RATE = VEHICLES.ertiga.oneWayB2CRate;
const CRYSTA_RATE = VEHICLES.crysta.oneWayB2CRate;

/* =========================================================
   SLUG UTILITIES & LEGACY ALIASES (301 REDIRECTS)
========================================================= */

const SLUG_ALIASES: Record<string, string> = {
  aourangabad: "aurangabad",
  "nava-raipur": "naya-raipur",
  "atal-nagar": "naya-raipur",
  "korba-city": "korba",
  "korba-chhattisgarh": "korba",
  "raipur-city": "raipur",
  "raipur-chhattisgarh": "raipur",
  "bilaspur-city": "bilaspur",
  medininagar: "daltonganj",
};

function slugify(value: string) {
  const normalized = value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return SLUG_ALIASES[normalized] ?? normalized;
}

/* =========================================================
   HUB MASTER DATA (85 VERIFIED HUBS WITH ACCURATE STATES & LOCALITIES)
========================================================= */

type HubCategory =
  | "major-city"
  | "industrial"
  | "district"
  | "tourism"
  | "interstate";

type CityHub = {
  name: string;
  slug: string;
  state: string;
  category: HubCategory;
  localities: string[];
};

const HUB_LOCALITIES: Record<string, string[]> = {
  korba: [
    "Bus Stand Road Korba",
    "Transport Nagar",
    "Kosabadi",
    "MP Nagar",
    "Niharika Chowk",
    "Ghantaghar",
    "Power House Road",
    "Rampur",
    "Korba Railway Station",
    "BALCO Township",
    "NTPC Jamnipali",
    "Darri & CSEB Colony",
    "Urga & Sarvamangala",
    "Satrenga & Bukka",
  ],
  raipur: [
    "Swami Vivekananda Airport (Mana)",
    "Raipur Railway Station",
    "Telibandha Marine Drive",
    "Tatibandh Chowk",
    "Shankar Nagar",
    "VIP Road",
    "Pandri Bus Stand",
    "Bhatagaon ISBT",
    "AIIMS Raipur",
    "Nava Raipur Atal Nagar",
    "Saddu & Mowa",
  ],
  "naya-raipur": [
    "Atal Nagar",
    "Mahanadi Bhawan (Mantralaya)",
    "Indravati Bhawan",
    "Mana Airport Road",
    "Sector 15 to 29",
  ],
  bilaspur: [
    "Bilaspur Junction",
    "Uslapur Railway Station",
    "Chakarbhata Airport",
    "Vyapar Vihar",
    "Nehru Chowk & Sarkanda",
    "High Court Bodri",
  ],
  bhilai: [
    "Supela",
    "Civic Centre",
    "Power House Station",
    "Nehru Nagar",
    "Smriti Nagar",
    "BSP Township Sectors",
  ],
  durg: [
    "Durg Junction",
    "Pulgaon Chowk",
    "Padmanabhpur",
    "Malviya Nagar",
    "Borsi",
  ],
  raigarh: [
    "Raigarh Railway Station",
    "JSPL Jindal Nagar",
    "Kotra Road",
    "Chakradhar Nagar",
    "Boirdadar",
  ],
  ambikapur: [
    "Ambikapur Bus Stand",
    "Darima Airport",
    "Gandhi Chowk",
    "Manendragarh Road",
    "Banaras Road",
  ],
  balco: [
    "BALCO Plant Main Gate",
    "BALCO Township Sector 1 to 5",
    "Parsabhatha",
    "Risdi Chowk Korba",
  ],
  jamnipali: [
    "NTPC Korba Main Gate",
    "Jamnipali Township",
    "Sada Colony",
    "Darri Barrage Road",
  ],
  dipka: [
    "SECL Dipka Colony",
    "Pragati Nagar",
    "Gevra Road",
    "Katghora Road",
  ],
  gevra: [
    "SECL Gevra Mines",
    "Urja Nagar",
    "Gevra Road Station",
    "Dipka Chowk",
  ],
  kusmunda: [
    "SECL Kusmunda Colony",
    "Vikas Nagar",
    "Korba Bypass",
  ],
};

const enrichCity = (
  name: string,
  state: string,
  category: HubCategory
): CityHub => {
  const slug = slugify(name);
  return {
    name,
    slug,
    state,
    category,
    localities: HUB_LOCALITIES[slug] ?? [
      `${name} City Centre`,
      `${name} Railway Station`,
      `${name} Bus Stand`,
    ],
  };
};

const HUBS: CityHub[] = [
  // 1. Major Cities & Commercial Hubs (Chhattisgarh)
  ...[
    "Raipur",
    "Naya Raipur",
    "Bilaspur",
    "Durg",
    "Bhilai",
    "Korba",
    "Raigarh",
    "Ambikapur",
    "Jagdalpur",
    "Rajnandgaon",
  ].map((name) => enrichCity(name, "Chhattisgarh", "major-city")),

  // 2. Industrial, Mining & Transit Belts (Chhattisgarh)
  ...[
    "Champa",
    "Kharsia",
    "Katghora",
    "Dipka",
    "Gevra",
    "Kusmunda",
    "Balco",
    "Jamnipali",
    "NTPC Sipat",
    "Akaltara",
    "Janjgir",
    "Sakti",
    "Bhatapara",
    "Tilda",
    "Baloda Bazar",
    "Uslapur",
    "Bishrampur",
    "Tamnar",
    "Gharghoda",
  ].map((name) => enrichCity(name, "Chhattisgarh", "industrial")),

  // 3. District Headquarters & Regional Towns (Chhattisgarh)
  ...[
    "Mahasamund",
    "Dhamtari",
    "Gariaband",
    "Kawardha",
    "Bemetara",
    "Balod",
    "Kanker",
    "Kondagaon",
    "Dantewada",
    "Sukma",
    "Bijapur",
    "Narayanpur",
    "Mungeli",
    "Pendra",
    "Gaurela",
    "Baikunthpur",
    "Surajpur",
    "Balrampur",
    "Jashpur",
    "Pathalgaon",
    "Manendragarh",
    "Lakhanpur",
    "Ramanujganj",
    "Wadrafnagar",
  ].map((name) => enrichCity(name, "Chhattisgarh", "district")),

  // 4. Tourist & Pilgrimage Spots
  ...[
    { name: "Dongargarh", state: "Chhattisgarh" },
    { name: "Mainpat", state: "Chhattisgarh" },
    { name: "Chitrakote", state: "Chhattisgarh" },
    { name: "Tirathgarh", state: "Chhattisgarh" },
    { name: "Sirpur", state: "Chhattisgarh" },
    { name: "Ratanpur", state: "Chhattisgarh" },
    { name: "Bhoramdeo", state: "Chhattisgarh" },
    { name: "Gangrel Dam", state: "Chhattisgarh" },
    { name: "Amarkantak", state: "Madhya Pradesh" },
    { name: "Bastar", state: "Chhattisgarh" },
  ].map(({ name, state }) => enrichCity(name, state, "tourism")),

  // 5. Inter-State Border & Outstation Hubs
  ...[
    { name: "Jharsuguda", state: "Odisha" },
    { name: "Sambalpur", state: "Odisha" },
    { name: "Bargarh", state: "Odisha" },
    { name: "Rourkela", state: "Odisha" },
    { name: "Nagpur", state: "Maharashtra" },
    { name: "Gondia", state: "Maharashtra" },
    { name: "Jabalpur", state: "Madhya Pradesh" },
    { name: "Ujjain", state: "Madhya Pradesh" },
    { name: "Ranchi", state: "Jharkhand" },
    { name: "Garhwa", state: "Jharkhand" },
    { name: "Daltonganj", state: "Jharkhand" },
    { name: "Deoghar", state: "Jharkhand" },
    { name: "Patna", state: "Bihar" },
    { name: "Gaya", state: "Bihar" },
    { name: "Sasaram", state: "Bihar" },
    { name: "Aurangabad", state: "Bihar" },
    { name: "Varanasi", state: "Uttar Pradesh" },
    { name: "Renukoot", state: "Uttar Pradesh" },
    { name: "Shaktinagar", state: "Uttar Pradesh" },
    { name: "Sonbhadra", state: "Uttar Pradesh" },
    { name: "Prayagraj", state: "Uttar Pradesh" },
    { name: "Ayodhya", state: "Uttar Pradesh" },
  ].map(({ name, state }) => enrichCity(name, state, "interstate")),
];

/* =========================================================
   DESK ROUTING & CITY RESOLUTION
========================================================= */

const KORBA_BELT_SLUGS = new Set([
  "korba",
  "balco",
  "jamnipali",
  "dipka",
  "gevra",
  "kusmunda",
  "katghora",
  "champa",
  "bilaspur",
  "ambikapur",
  "raigarh",
  "jharsuguda",
  "ranchi",
  "garhwa",
  "varanasi",
]);

function getCityDesk(slug: string) {
  const useKorbaDesk = KORBA_BELT_SLUGS.has(slug);
  return {
    isKorbaHub: slug === "korba" || KORBA_BELT_SLUGS.has(slug),
    isRaipurHub:
      slug === "raipur" ||
      slug === "naya-raipur" ||
      slug === "durg" ||
      slug === "bhilai",
    activePhoneDisplay: useKorbaDesk
      ? KORBA_PHONE_DISPLAY
      : RAIPUR_PHONE_DISPLAY,
    activePhoneTel: useKorbaDesk ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL,
    activeWhatsapp: useKorbaDesk ? KORBA_WHATSAPP : RAIPUR_WHATSAPP,
  };
}

function resolveCity(rawCity: string): CityHub | null {
  const cleanSlug = slugify(decodeURIComponent(rawCity));
  return HUBS.find((h) => h.slug === cleanSlug) ?? null;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return HUBS.map((hub) => ({
    city: hub.slug,
  }));
}

/* =========================================================
   DYNAMIC INTERNAL LINKS (OUTSTATION ROUTES + NEARBY CITIES)
========================================================= */

const TOP_DESTINATIONS = [
  "raipur",
  "korba",
  "bilaspur",
  "ambikapur",
  "raigarh",
  "ranchi",
  "jharsuguda",
  "varanasi",
];

function getPopularRoutesFromCity(current: CityHub) {
  return TOP_DESTINATIONS.filter((destSlug) => destSlug !== current.slug)
    .slice(0, 6)
    .map((destSlug) => {
      const destHub = HUBS.find((h) => h.slug === destSlug);
      const destName = destHub?.name ?? destSlug;
      const fareInfo = getRouteFareSummary(
        current.slug,
        destSlug,
        current.name,
        destName
      );
      return {
        name: `${current.name} to ${destName} Taxi`,
        href: `/cab-service/${current.slug}-to-${destSlug}`,
        startingFare: fareInfo?.startingFareFormatted ?? null,
        distanceLabel: fareInfo?.distanceLabel ?? null,
      };
    });
}

function getNearbyCityPages(current: CityHub) {
  const sameState = HUBS.filter(
    (h) => h.slug !== current.slug && h.state === current.state
  );
  const otherState = HUBS.filter(
    (h) => h.slug !== current.slug && h.state !== current.state
  );
  const pool = [...sameState, ...otherState];
  const idx = HUBS.findIndex((h) => h.slug === current.slug);
  const offset = idx >= 0 ? (idx * 3) % pool.length : 0;

  const links: { name: string; href: string }[] = [];
  for (let i = 0; i < 6 && i < pool.length; i++) {
    const target = pool[(offset + i) % pool.length];
    links.push({
      name: `Taxi Service in ${target.name}`,
      href: `/taxi-service-in-${target.slug}`,
    });
  }
  return links;
}

/* =========================================================
   SEO, AEO & GEO METADATA (SYNCED WITH CENTRAL FARE ENGINE)
========================================================= */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: rawCity } = await params;
  const cityInfo = resolveCity(rawCity);

  if (!cityInfo) {
    return {
      title: "24/7 Taxi & Outstation Cab Service",
      robots: { index: false, follow: true },
    };
  }

  const cityName = cityInfo.name;
  const { isKorbaHub, isRaipurHub, activePhoneDisplay } = getCityDesk(
    cityInfo.slug
  );

  // Uses layout.tsx template: "%s | Khatu Rides Travels Co."
  const title = `Taxi Service in ${cityName} @ ₹${SEDAN_RATE}/km | 24/7 Local & Outstation Cabs`;
  const fullTitle = `${title} | ${BUSINESS_NAME}`;

  const localSnippet =
    cityInfo.slug === "korba"
      ? " Doorstep pickup across Bus Stand Road, Transport Nagar, Kosabadi, MP Nagar, Niharika, BALCO & NTPC Jamnipali."
      : cityInfo.slug === "raipur"
      ? " Instant pickup from Swami Vivekananda Airport (Mana), Raipur Station, Telibandha, VIP Road & Nava Raipur."
      : "";

  const description = `Book 24/7 taxi service in ${cityName}, ${cityInfo.state} starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with ${BUSINESS_NAME}.${localSnippet} Zero hidden charges & zero return fare on one-way drops. Call ${activePhoneDisplay}.`;
  const canonical = `${SITE_URL}/taxi-service-in-${cityInfo.slug}`;

  const keywords = [
    `taxi service in ${cityName}`,
    `taxi service in ${cityName} ${cityInfo.state}`,
    `cab service in ${cityName}`,
    `best taxi service in ${cityName}`,
    `book taxi ${cityName}`,
    `cab booking ${cityName}`,
    `outstation cab ${cityName}`,
    `one way taxi ${cityName}`,
    `airport drop from ${cityName}`,
    `${cityName} taxi contact number`,
    ...(isKorbaHub
      ? [
          "taxi service in korba chhattisgarh",
          "korba bus stand road taxi contact number",
          "balco ntpc korba cab service",
        ]
      : []),
    ...(isRaipurHub
      ? [
          "raipur taxi service",
          "swami vivekananda airport mana taxi",
          "one way cab raipur chhattisgarh",
        ]
      : []),
    `Swift Dzire taxi ${cityName}`,
    `Ertiga 7 seater cab ${cityName}`,
    `Innova Crysta hire ${cityName}`,
    `24x7 taxi in ${cityName}`,
    BUSINESS_NAME,
  ];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        "en-IN": canonical,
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
      url: canonical,
      siteName: BUSINESS_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `Best Taxi Service in ${cityName} - ${BUSINESS_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}

/* =========================================================
   MAIN PAGE COMPONENT
========================================================= */

export default async function CityTaxiPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: rawCity } = await params;
  const cityInfo = resolveCity(rawCity);

  if (!cityInfo) {
    notFound();
  }

  // 301 Permanent Redirect for legacy uppercase, alias, or typo URLs cleanly
  if (rawCity !== cityInfo.slug) {
    permanentRedirect(`/taxi-service-in-${cityInfo.slug}`);
  }

  const cityName = cityInfo.name;
  const canonical = `${SITE_URL}/taxi-service-in-${cityInfo.slug}`;
  const popularRoutes = getPopularRoutesFromCity(cityInfo);
  const nearbyCities = getNearbyCityPages(cityInfo);
  const { activePhoneDisplay, activePhoneTel, activeWhatsapp } = getCityDesk(
    cityInfo.slug
  );

  const primaryRouteFare = getRouteFareSummary(
    cityInfo.slug,
    cityInfo.slug === "raipur" ? "bilaspur" : "raipur",
    cityName,
    cityInfo.slug === "raipur" ? "Bilaspur" : "Raipur"
  );

  const faqs = [
    {
      question: `How can I book a 24/7 taxi in ${cityName}, ${cityInfo.state} with ${BUSINESS_NAME} and what are starting rates?`,
      answer: `You can book a cab in ${cityName} anytime by calling or WhatsApping ${activePhoneDisplay}. One-way rates start @ ₹${SEDAN_RATE}/km for Swift Dzire, ₹${ERTIGA_RATE}/km for Maruti Ertiga, and ₹${CRYSTA_RATE}/km for Toyota Innova Crysta (with 10% B2C online discount on eligible routes 70 km+ and zero hidden charges).${
        primaryRouteFare
          ? ` For example, ${cityName} to ${
              cityInfo.slug === "raipur" ? "Bilaspur" : "Raipur"
            } (${primaryRouteFare.distanceLabel}) starts @ ${
              primaryRouteFare.startingFareFormatted
            }.`
          : ""
      }`,
    },
    {
      question: `Which areas and localities in ${cityName} are covered for doorstep pickup?`,
      answer: `We provide 24/7 doorstep pickup and drop across ${cityInfo.localities.join(
        ", "
      )} and all surrounding areas in ${cityName}.`,
    },
    {
      question: `Do you provide one-way and round-trip outstation cabs from ${cityName}?`,
      answer: `Yes! We operate dedicated one-way drop cabs (pay only for one side with zero return fare) as well as multi-day round-trip outstation taxis from ${cityName} across ${cityInfo.state} and neighboring states.`,
    },
    {
      question: `Which vehicles are available for taxi booking in ${cityName}?`,
      answer: `Our clean AC fleet in ${cityName} includes 4-seater Sedans (Maruti Swift Dzire @ ₹${SEDAN_RATE}/km), 7-seater SUVs (Maruti Ertiga @ ₹${ERTIGA_RATE}/km), and premium Toyota Innova Crysta cabs (@ ₹${CRYSTA_RATE}/km) with verified local and highway drivers.`,
    },
    {
      question: `Are early morning railway station and airport drops available from ${cityName}?`,
      answer: `Yes, we operate 24/7 for early morning and late-night airport transfers (Raipur, Bilaspur, Jharsuguda, Ambikapur & Ranchi Airports) and railway station pickups from ${cityName}.`,
    },
  ];

  // Unified SEO + AEO + GEO Knowledge Graph (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `Taxi Service in ${cityName} @ ₹${SEDAN_RATE}/km | ${BUSINESS_NAME}`,
        description: `24/7 local, one-way, airport, and outstation taxi service in ${cityName}, ${cityInfo.state}.`,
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
            name: `Taxi Service in ${cityName}`,
            item: canonical,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${canonical}#localbusiness`,
        name: `${BUSINESS_NAME} - ${cityName} Taxi Hub`,
        url: canonical,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: activePhoneTel,
        email: "khaturides@gmail.com",
        priceRange: `₹${SEDAN_RATE}/km - ₹${CRYSTA_RATE}/km`,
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
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        serviceType: "Taxi & Outstation Cab Service",
        name: `24/7 Taxi & Cab Service in ${cityName}`,
        url: canonical,
        description: `Reliable 24/7 taxi service in ${cityName}, ${cityInfo.state} starting @ ₹${SEDAN_RATE}/km for local hourly rentals, one-way drops, airport transfers, corporate travel, and outstation cabs with zero hidden charges.`,
        provider: {
          "@id": `${canonical}#localbusiness`,
        },
        areaServed: [
          { "@type": "City", name: cityName },
          { "@type": "State", name: cityInfo.state },
          ...cityInfo.localities.map((loc) => ({
            "@type": "Place",
            name: `${loc}, ${cityName}`,
          })),
        ],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: primaryRouteFare
            ? String(primaryRouteFare.startingFare)
            : String(SEDAN_RATE),
          highPrice: primaryRouteFare
            ? String(primaryRouteFare.highFare)
            : String(CRYSTA_RATE),
          availability: "https://schema.org/InStock",
          offerCount: "3",
          url: canonical,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${cityName} Taxi & Cab Services`,
          itemListElement: [
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(SEDAN_RATE),
              unitText: "KM",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `One-Way Outstation Cab from ${cityName} (Dzire @ ₹${SEDAN_RATE}/km)`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(ERTIGA_RATE),
              unitText: "KM",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `7-Seater Ertiga Cab in ${cityName} (@ ₹${ERTIGA_RATE}/km)`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(CRYSTA_RATE),
              unitText: "KM",
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Toyota Innova Crysta Hire in ${cityName} (@ ₹${CRYSTA_RATE}/km)`,
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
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

  const seoKeywords = [
    `Taxi service in ${cityName}`,
    `Cab booking ${cityName}`,
    `Outstation taxi from ${cityName}`,
    `Airport drop from ${cityName}`,
    `One way taxi ${cityName}`,
    `Car rental with driver in ${cityName}`,
    `Swift Dzire cab ${cityName}`,
    `Ertiga 7-seater taxi ${cityName}`,
    `Innova Crysta hire ${cityName}`,
    `24x7 taxi contact ${cityName}`,
  ];

  const whatsappMessage = encodeURIComponent(
    `Hello ${BUSINESS_NAME}, I need a taxi in ${cityName} (Starts @ ₹${SEDAN_RATE}/km${
      primaryRouteFare ? ` • ${primaryRouteFare.startingFareFormatted}` : ""
    }).\n\nPlease share cab availability and best fare details.`
  );
  const whatsappUrl = `https://wa.me/${activeWhatsapp}?text=${whatsappMessage}`;

  return (
    <>
      <Navbar />

      <FloatingContact origin={cityName} destination="Anywhere" />

      <main className="flex flex-col min-h-screen bg-slate-50 font-sans">
        {/* Unified SEO + AEO + GEO JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="bg-slate-950 text-slate-400 text-xs py-2 px-4 sm:px-6 lg:px-8 flex items-center gap-2"
        >
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-amber-400 font-semibold">
            Taxi Service in {cityName}
          </span>
        </nav>

        {/* Hero: Prefill Pickup location as the City */}
        <RouteHero initialPickup={cityName} initialDrop="" />

        {/* TRUST BAR */}
        <div className="bg-slate-900 text-white py-6 border-b-4 border-amber-400 shadow-lg relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-x divide-white/20">
              <div className="px-2">
                <p className="text-2xl md:text-3xl font-black text-amber-400">
                  ₹{SEDAN_RATE}/km
                </p>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wider mt-1 text-slate-300">
                  Starting Cab Rate
                </p>
              </div>
              <div className="px-2">
                <p className="text-2xl md:text-3xl font-black text-amber-400">
                  4.9/5
                </p>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wider mt-1 text-slate-300">
                  Customer Ratings
                </p>
              </div>
              <div className="px-2">
                <p className="text-2xl md:text-3xl font-black text-amber-400">
                  ₹0
                </p>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wider mt-1 text-slate-300">
                  Hidden Charges
                </p>
              </div>
              <div className="px-2">
                <p className="text-2xl md:text-3xl font-black text-amber-400">
                  24/7
                </p>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wider mt-1 text-slate-300">
                  Available in {cityName}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CITY OVERVIEW */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-sm font-bold">
                <Navigation className="w-4 h-4" /> Starts @ ₹{SEDAN_RATE}/km •
                24/7 Cab Dispatch in {cityName}
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                Reliable Taxi Service in{" "}
                <span className="text-amber-500">{cityName}</span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed">
                Need a safe, punctual ride from <strong>{cityName}</strong> (
                {cityInfo.state}) starting @{" "}
                <strong className="text-slate-900">₹{SEDAN_RATE}/km</strong>?{" "}
                {BUSINESS_NAME} is your trusted travel partner. We provide{" "}
                <strong className="text-slate-800">Outstation Cabs</strong>,{" "}
                <strong className="text-slate-800">One-Way Drops</strong>,{" "}
                <strong className="text-slate-800">Airport Transfers</strong>,
                and{" "}
                <strong className="text-slate-800">
                  Local Hourly Rentals
                </strong>{" "}
                right from your doorstep in {cityName} with zero hidden charges.
              </p>

              <ul className="space-y-3 mt-4">
                {[
                  `Doorstep Pickup anywhere in ${cityName} • Zero Hidden Charges`,
                  "Zero Return Fare for One-Way Outstation Trips",
                  "Verified, Local & Experienced Highway Chauffeurs",
                  `Dzire @ ₹${SEDAN_RATE}/km, Ertiga @ ₹${ERTIGA_RATE}/km & Crysta @ ₹${CRYSTA_RATE}/km`,
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                    <span className="font-semibold text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`tel:${activePhoneTel || PHONE}`}
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-7 py-4 rounded-xl font-black text-sm hover:bg-slate-800 shadow-lg transition"
                >
                  <PhoneCall className="w-4 h-4 text-amber-400" /> Call{" "}
                  {activePhoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-7 py-4 rounded-xl font-black text-sm hover:bg-green-700 shadow-lg transition"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp for Fare
                </a>
              </div>
            </div>

            {/* Visual City Card */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-bl-full z-0" />
                <div className="flex items-center justify-between gap-2 mb-8 relative z-10">
                  <h2 className="text-2xl font-black text-slate-900">
                    Start Your Journey from {cityName}
                  </h2>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">
                    From ₹{SEDAN_RATE}/km
                  </span>
                </div>

                <div className="relative border-l-4 border-dashed border-slate-200 ml-4 pl-8 space-y-10 py-2">
                  <div className="relative">
                    <div className="absolute -left-11.25 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white shadow-lg">
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Pickup City ({cityInfo.state})
                    </p>
                    <p className="text-xl font-black text-slate-900">
                      {cityName}
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-11.25 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center shadow-lg">
                      <MapPin className="w-4 h-4 text-slate-900" />
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Any Destination
                    </p>
                    <p className="text-xl font-black text-slate-400 italic">
                      {primaryRouteFare
                        ? `${
                            cityInfo.slug === "raipur" ? "Bilaspur" : "Raipur"
                          } Starts @ ${primaryRouteFare.startingFareFormatted}`
                        : "Local, Airport or Outstation"}
                    </p>
                  </div>
                </div>

                <div className="mt-10 p-5 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100">
                  <CarFront className="w-10 h-10 text-slate-400 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-slate-500">
                      AC Fleet Available in {cityName}
                    </p>
                    <p className="text-slate-900 font-semibold">
                      Dzire (₹{SEDAN_RATE}/km) • Ertiga (₹{ERTIGA_RATE}/km) •
                      Crysta (₹{CRYSTA_RATE}/km)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HYPER-LOCAL PICKUP ZONES IN THIS CITY */}
        {cityInfo.localities.length > 0 && (
          <section className="bg-white py-12 border-y border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-amber-500 shrink-0" />
                <h2 className="text-xl md:text-2xl font-black text-slate-900">
                  24/7 Doorstep Pickup Areas in {cityName} ({cityInfo.state})
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {cityInfo.localities.map((loc) => (
                  <span
                    key={loc}
                    className="px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700"
                  >
                    {loc}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FEATURES */}
        <section className="bg-slate-900 py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.1),transparent_50%)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-white">
                Why Choose Our Cabs in {cityName}?
              </h2>
              <p className="text-slate-400 mt-4 text-lg">
                Experience safe, punctual travel across {cityInfo.state} and
                interstate highways with our well-maintained fleet.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-amber-400/20 rounded-2xl flex items-center justify-center mb-6">
                  <CreditCard className="w-7 h-7 text-amber-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Clear Pricing (From ₹{SEDAN_RATE}/km)
                </h3>
                <p className="text-slate-400">
                  Get a transparent fare quote before you travel from {cityName}
                  . Zero hidden charges and no last-minute surprises.
                </p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Trusted Drivers
                </h3>
                <p className="text-slate-400">
                  We assign verified, polite chauffeurs experienced on local
                  roads and long-distance highway corridors from {cityName}.
                </p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <Clock className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  24/7 On-Time Pickup
                </h3>
                <p className="text-slate-400">
                  Early morning airport drop or late-night railway pickup—we
                  coordinate punctual doorstep arrivals across {cityName}.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* POPULAR OUTSTATION ROUTES & SERVICES FROM THIS CITY */}
        <section className="py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">
              Popular Taxi Routes &amp; Services in {cityName}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Book direct one-way cabs, hourly rentals, corporate cars, and
              airport transfers starting from {cityName}.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href={`/one-way-taxi/${cityInfo.slug}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-amber-400 hover:bg-amber-50"
              >
                <span className="text-sm font-bold text-slate-800">
                  One-Way Drop Taxi from {cityName} (₹{SEDAN_RATE}/km+)
                </span>
                <ArrowRight className="w-4 h-4 text-amber-600 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/car-rental/${cityInfo.slug}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-amber-400 hover:bg-amber-50"
              >
                <span className="text-sm font-bold text-slate-800">
                  Local Hourly Car Rental in {cityName}
                </span>
                <ArrowRight className="w-4 h-4 text-amber-600 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/corporate-taxi/${cityInfo.slug}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-amber-400 hover:bg-amber-50"
              >
                <span className="text-sm font-bold text-slate-800">
                  Corporate &amp; Monthly Taxi in {cityName}
                </span>
                <ArrowRight className="w-4 h-4 text-amber-600 transition group-hover:translate-x-1" />
              </Link>
              {popularRoutes.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-amber-400 hover:bg-amber-50"
                >
                  <div>
                    <span className="block text-sm font-bold text-slate-800">
                      {item.name}
                    </span>
                    {item.startingFare && (
                      <span className="mt-0.5 block text-xs font-extrabold text-amber-700">
                        Starts @ {item.startingFare}
                        {item.distanceLabel ? ` • ${item.distanceLabel}` : ""}
                      </span>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-amber-600 transition group-hover:translate-x-1 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                Frequently Asked Questions
              </h2>
              <div className="h-1.5 w-20 bg-amber-400 mx-auto mt-4 rounded-full" />
            </div>

            <div className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 hover:shadow-md transition duration-300"
                >
                  <h3 className="font-black text-xl text-slate-900 flex items-start gap-3">
                    <span className="text-amber-500">Q.</span> {faq.question}
                  </h3>
                  <p className="text-slate-600 mt-3 font-medium leading-relaxed ml-7">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KEYWORD CLOUD */}
        <section className="py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-6">
              <Search className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-800">
                Popular Taxi Searches in {cityName}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {seoKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs sm:text-sm font-semibold text-slate-500 shadow-sm hover:border-amber-300 hover:text-slate-800 hover:bg-amber-50 transition-colors cursor-default"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* NEARBY CITY TAXI PAGES (INTERNAL LINKING) */}
        <section className="py-12 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-900">
              Explore Taxi Services in Nearby Cities
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              24/7 cab dispatch across Chhattisgarh, Jharkhand, Odisha, UP &amp;
              Bihar.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {nearbyCities.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-amber-400 hover:bg-amber-50"
                >
                  <span className="text-sm font-bold text-slate-800">
                    {item.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-600 transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}