// app/taxi-booking/[slug]/page.tsx

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import RouteHero from "@/components/RouteHero";
import FloatingContact from "@/components/FloatingContact";
import { PHONE } from "@/components/data";
import * as fareCalc from "@/lib/fareCalculator";

import {
  MapPin,
  Hospital,
  Building2,
  CarFront,
  Clock,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  Navigation,
  ChevronRight,
  Sparkles,
  FileCheck2,
  AlertCircle,
  Luggage,
  Users,
  Route as RouteIcon,
  CalendarCheck,
} from "lucide-react";

/* =========================================================
   SITE & DISPATCH DESKS (KHATU RIDES TRAVELS CO.)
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

type VehicleRatesShape = {
  sedan: { oneWayB2CRate: number };
  ertiga: { oneWayB2CRate: number };
  crysta: { oneWayB2CRate: number };
};

function getSafeVehicleRates(): VehicleRatesShape {
  const maybeVehicles = (
    fareCalc as {
      VEHICLES?: Partial<
        Record<keyof VehicleRatesShape, { oneWayB2CRate?: number }>
      >;
    }
  ).VEHICLES;

  return {
    sedan: { oneWayB2CRate: maybeVehicles?.sedan?.oneWayB2CRate ?? 14 },
    ertiga: { oneWayB2CRate: maybeVehicles?.ertiga?.oneWayB2CRate ?? 18 },
    crysta: { oneWayB2CRate: maybeVehicles?.crysta?.oneWayB2CRate ?? 22 },
  };
}

const VEHICLE_RATES = getSafeVehicleRates();
const SEDAN_RATE = VEHICLE_RATES.sedan.oneWayB2CRate;
const ERTIGA_RATE = VEHICLE_RATES.ertiga.oneWayB2CRate;
const CRYSTA_RATE = VEHICLE_RATES.crysta.oneWayB2CRate;

/* =========================================================
   MASTER LANDMARK REGISTRY (KORBA & RAIPUR)
========================================================= */

type LandmarkKind = "locality" | "hospital" | "hotel" | "transit";

type Landmark = {
  slug: string;
  name: string;
  city: "Korba" | "Raipur";
  state: "Chhattisgarh";
  kind: LandmarkKind;
  zoneHint: string;
  lat: string;
  lng: string;
};

const KORBA_LANDMARKS: Landmark[] = [
  { slug: "korba", name: "Korba City", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "Bus Stand Road, Kosabadi & Transport Nagar", lat: "22.3595", lng: "82.7501" },
  { slug: "bankimogra", name: "Bankimogra", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "SECL Bankimogra Colliery & Katghora Corridor", lat: "22.3850", lng: "82.5820" },
  { slug: "bus-stand-road", name: "Bus Stand Road Korba", city: "Korba", state: "Chhattisgarh", kind: "transit", zoneHint: "Central Dispatch Hub & Main Market", lat: "22.3560", lng: "82.6940" },
  { slug: "transport-nagar", name: "Transport Nagar Korba", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "Logistics & Commercial Belt", lat: "22.3510", lng: "82.7120" },
  { slug: "kosabadi", name: "Kosabadi", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "Residential & Highway Junction", lat: "22.3715", lng: "82.7280" },
  { slug: "niharika", name: "Niharika Chowk", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "Commercial Chowk & Town Centre", lat: "22.3620", lng: "82.7050" },
  { slug: "mp-nagar", name: "MP Nagar Korba", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "Central Residential Area", lat: "22.3580", lng: "82.6980" },
  { slug: "ghantaghar", name: "Ghantaghar Korba", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "Old Town & Market Hub", lat: "22.3525", lng: "82.6860" },
  { slug: "power-house-road", name: "Power House Road Korba", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "CSEB & Residential Corridor", lat: "22.3650", lng: "82.6910" },
  { slug: "balco", name: "BALCO Nagar", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "Vedanta BALCO Plant & Sector Township", lat: "22.4042", lng: "82.7351" },
  { slug: "jamnipali", name: "NTPC Jamnipali", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "NTPC Korba Township & Gate", lat: "22.3770", lng: "82.7680" },
  { slug: "darri", name: "Darri", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "CSPGCL Thermal Belt", lat: "22.3880", lng: "82.7050" },
  { slug: "dipka", name: "Dipka", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "SECL Dipka Project & Pragati Nagar", lat: "22.3335", lng: "82.5442" },
  { slug: "gevra", name: "Gevra", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "SECL Gevra Mines & Urja Nagar", lat: "22.3382", lng: "82.5835" },
  { slug: "kusmunda", name: "Kusmunda", city: "Korba", state: "Chhattisgarh", kind: "locality", zoneHint: "SECL Kusmunda Area & Vikas Nagar", lat: "22.3330", lng: "82.6710" },
  { slug: "katghora", name: "Katghora", city: "Korba", state: "Chhattisgarh", kind: "transit", zoneHint: "NH-130 Ambikapur–Bilaspur Junction", lat: "22.5055", lng: "82.5484" },
  { slug: "korba-railway-station", name: "Korba Railway Station", city: "Korba", state: "Chhattisgarh", kind: "transit", zoneHint: "Rail Pickup & Drop Point", lat: "22.3450", lng: "82.6810" },

  { slug: "esic-hospital-korba", name: "ESIC Hospital Korba", city: "Korba", state: "Chhattisgarh", kind: "hospital", zoneHint: "Medical & Employee Care", lat: "22.3640", lng: "82.7140" },
  { slug: "balco-medical-centre", name: "BALCO Medical Centre (BMC)", city: "Korba", state: "Chhattisgarh", kind: "hospital", zoneHint: "Sector 36 Oncological & Multispeciality", lat: "22.4110", lng: "82.7420" },
  { slug: "ntpc-sanjeevani-hospital-korba", name: "NTPC Sanjeevani Hospital", city: "Korba", state: "Chhattisgarh", kind: "hospital", zoneHint: "Jamnipali Township Medical Hub", lat: "22.3790", lng: "82.7710" },
  { slug: "korba-district-hospital", name: "District Hospital Korba", city: "Korba", state: "Chhattisgarh", kind: "hospital", zoneHint: "Main City Healthcare Centre", lat: "22.3540", lng: "82.6920" },
  { slug: "krisna-hospital-korba", name: "Krishna Hospital Korba", city: "Korba", state: "Chhattisgarh", kind: "hospital", zoneHint: "TP Nagar Multispeciality Care", lat: "22.3530", lng: "82.7150" },

  { slug: "hotel-shubham-korba", name: "Hotel Shubham Korba", city: "Korba", state: "Chhattisgarh", kind: "hotel", zoneHint: "TP Nagar Stay & Business Guests", lat: "22.3520", lng: "82.7140" },
  { slug: "hotel-royal-park-korba", name: "Hotel Royal Park Korba", city: "Korba", state: "Chhattisgarh", kind: "hotel", zoneHint: "Niharika Road Hospitality", lat: "22.3610", lng: "82.7070" },
  { slug: "hotel-ritzy-korba", name: "Hotel Ritzy Korba", city: "Korba", state: "Chhattisgarh", kind: "hotel", zoneHint: "Central Korba Stay", lat: "22.3570", lng: "82.7000" },
  { slug: "hotel-grand-ambassador-korba", name: "Grand Ambassador Korba", city: "Korba", state: "Chhattisgarh", kind: "hotel", zoneHint: "Executive & Corporate Lodging", lat: "22.3590", lng: "82.7100" },
];

const RAIPUR_LANDMARKS: Landmark[] = [
  { slug: "raipur", name: "Raipur City", city: "Raipur", state: "Chhattisgarh", kind: "locality", zoneHint: "NH-130, GE Road & Commercial Hub", lat: "21.2514", lng: "81.6296" },
  { slug: "raipur-airport", name: "Swami Vivekananda Airport (Mana)", city: "Raipur", state: "Chhattisgarh", kind: "transit", zoneHint: "RPR Terminal Pickup & Drop", lat: "21.1804", lng: "81.7388" },
  { slug: "raipur-railway-station", name: "Raipur Railway Station", city: "Raipur", state: "Chhattisgarh", kind: "transit", zoneHint: "Station Road Transfers", lat: "21.2485", lng: "81.6350" },
  { slug: "vip-road-raipur", name: "VIP Road Raipur", city: "Raipur", state: "Chhattisgarh", kind: "locality", zoneHint: "Airport Corridor & Hotels", lat: "21.2190", lng: "81.6930" },
  { slug: "telibandha-raipur", name: "Telibandha Raipur", city: "Raipur", state: "Chhattisgarh", kind: "locality", zoneHint: "Marine Drive & Ring Road", lat: "21.2410", lng: "81.6690" },
  { slug: "tatibandh-raipur", name: "Tatibandh Chowk Raipur", city: "Raipur", state: "Chhattisgarh", kind: "locality", zoneHint: "NH-53 Durg–Bilaspur Junction", lat: "21.2660", lng: "81.5720" },
  { slug: "shankar-nagar-raipur", name: "Shankar Nagar Raipur", city: "Raipur", state: "Chhattisgarh", kind: "locality", zoneHint: "Residential & Commercial Zone", lat: "21.2610", lng: "81.6560" },
  { slug: "pandri-raipur", name: "Pandri Raipur", city: "Raipur", state: "Chhattisgarh", kind: "locality", zoneHint: "Cloth Market & Bus Hub", lat: "21.2480", lng: "81.6540" },
  { slug: "naya-raipur", name: "Naya Raipur (Atal Nagar)", city: "Raipur", state: "Chhattisgarh", kind: "locality", zoneHint: "Mantralaya, IIIT & Sector Blocks", lat: "21.1620", lng: "81.7753" },
  { slug: "devendra-nagar-raipur", name: "Devendra Nagar Raipur", city: "Raipur", state: "Chhattisgarh", kind: "locality", zoneHint: "Corporate & Clinic Hub", lat: "21.2530", lng: "81.6440" },
  { slug: "bhatagaon-isbt-raipur", name: "Bhatagaon ISBT Raipur", city: "Raipur", state: "Chhattisgarh", kind: "transit", zoneHint: "Interstate Bus Terminal", lat: "21.2160", lng: "81.6220" },

  { slug: "aiims-raipur", name: "AIIMS Raipur", city: "Raipur", state: "Chhattisgarh", kind: "hospital", zoneHint: "Tatibandh Medical Institute", lat: "21.2565", lng: "81.5790" },
  { slug: "shree-rama-hospital-raipur", name: "Shree Rama Hospital Raipur", city: "Raipur", state: "Chhattisgarh", kind: "hospital", zoneHint: "GE Road / Tatibandh Medical Care", lat: "21.2630", lng: "81.5860" },
  { slug: "nh-mmi-narayana-hospital-raipur", name: "NH MMI Narayana Hospital", city: "Raipur", state: "Chhattisgarh", kind: "hospital", zoneHint: "Pachpedi Naka Multispeciality", lat: "21.2240", lng: "81.6430" },
  { slug: "ramkrishna-care-hospital-raipur", name: "Ramkrishna CARE Hospital", city: "Raipur", state: "Chhattisgarh", kind: "hospital", zoneHint: "Pachpedi Naka Super Speciality", lat: "21.2270", lng: "81.6450" },
  { slug: "balco-dks-bhimrao-hospital-raipur", name: "Dr. B.R. Ambedkar Hospital (DKB)", city: "Raipur", state: "Chhattisgarh", kind: "hospital", zoneHint: "Jail Road Medical Hub", lat: "21.2420", lng: "81.6280" },
  { slug: "vy-hospital-raipur", name: "VY Hospital Raipur", city: "Raipur", state: "Chhattisgarh", kind: "hospital", zoneHint: "Shankar Nagar / Ring Road Care", lat: "21.2620", lng: "81.6620" },

  { slug: "sayaji-hotel-raipur", name: "Sayaji Hotel Raipur", city: "Raipur", state: "Chhattisgarh", kind: "hotel", zoneHint: "Magneto Mall & VIP Road", lat: "21.2450", lng: "81.6780" },
  { slug: "courtyard-by-marriott-raipur", name: "Courtyard by Marriott Raipur", city: "Raipur", state: "Chhattisgarh", kind: "hotel", zoneHint: "NH-30 / Outer Ring Road", lat: "21.2120", lng: "81.6820" },
  { slug: "hyatt-raipur", name: "Hyatt Raipur", city: "Raipur", state: "Chhattisgarh", kind: "hotel", zoneHint: "Magneto Square Hospitality", lat: "21.2445", lng: "81.6765" },
  { slug: "hotel-babylon-inn-raipur", name: "Hotel Babylon Inn Raipur", city: "Raipur", state: "Chhattisgarh", kind: "hotel", zoneHint: "VIP Road Business Stay", lat: "21.2290", lng: "81.6840" },
  { slug: "hotel-venington-court-raipur", name: "Venington Court Raipur", city: "Raipur", state: "Chhattisgarh", kind: "hotel", zoneHint: "GE Road Central Stay", lat: "21.2490", lng: "81.6370" },
];

const ALL_LANDMARKS = [...KORBA_LANDMARKS, ...RAIPUR_LANDMARKS];

/* =========================================================
   ALIAS, INTENT & FARE BUFFER RESOLUTION
========================================================= */

const LANDMARK_ALIASES: Record<string, string> = {
  "banki-mogra": "bankimogra",
  "banki-mongra": "bankimogra",
  "rama-hospital-raipur": "shree-rama-hospital-raipur",
  "shree-rama-hospital": "shree-rama-hospital-raipur",
  "aiims-raipur-cg": "aiims-raipur",
  "mana-airport": "raipur-airport",
  "nava-raipur": "naya-raipur",
  "atal-nagar": "naya-raipur",
  "balco-nagar": "balco",
  "ntpc-jamnipali": "jamnipali",
};

const DISPLAY_BUFFER_MULTIPLIER = 1.2;

function roundUpToTen(amount: number): number {
  return Math.ceil((amount * DISPLAY_BUFFER_MULTIPLIER) / 10) * 10;
}

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function normalizeToken(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/^(one-way-taxi-for|rental-car-for|cab-for|taxi-to|cab-to)-/, "")
    .replace(/-(one-way-taxi|rental-car|cab-service|taxi-service|car-rental)$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return LANDMARK_ALIASES[cleaned] ?? cleaned;
}

function findLandmark(token: string): Landmark | null {
  const norm = normalizeToken(token);
  const exact = ALL_LANDMARKS.find((l) => l.slug === norm);
  if (exact) return exact;
  return (
    ALL_LANDMARKS.find(
      (l) => l.slug.includes(norm) || norm.includes(l.slug)
    ) ?? null
  );
}

type IntentMode = "hospital" | "hotel" | "rental" | "one-way";

function detectIntent(slug: string, from: Landmark, to: Landmark): IntentMode {
  if (from.kind === "hospital" || to.kind === "hospital" || slug.includes("hospital")) {
    return "hospital";
  }
  if (from.kind === "hotel" || to.kind === "hotel" || slug.includes("hotel")) {
    return "hotel";
  }
  if (slug.includes("rental") || slug.includes("car-hire") || slug.includes("hourly")) {
    return "rental";
  }
  return "one-way";
}

type ResolvedCorridor = {
  from: Landmark;
  to: Landmark;
  intent: IntentMode;
  canonicalSlug: string;
  reverseSlug: string;
  estimatedKm: number;
  estimatedHours: string;
  estimatedSedanFare: number;
  estimatedErtigaFare: number;
  estimatedCrystaFare: number;
  deskPhoneDisplay: string;
  deskPhoneTel: string;
  deskWhatsapp: string;
};

function resolveCorridor(rawSlug: string): ResolvedCorridor | null {
  const decoded = decodeURIComponent(rawSlug).toLowerCase().trim();
  const splitMatch = decoded.match(/^(.+?)-(?:to|from)-(.+)$/);

  let from: Landmark | null = null;
  let to: Landmark | null = null;

  if (splitMatch) {
    const isFromOrder = decoded.includes("-from-") && !decoded.includes("-to-");
    const first = findLandmark(splitMatch[1]);
    const second = findLandmark(splitMatch[2]);
    if (first && second && first.slug !== second.slug) {
      from = isFromOrder ? second : first;
      to = isFromOrder ? first : second;
    }
  }

  if (!from || !to) {
    const parts = decoded.split("-to-");
    if (parts.length === 2) {
      from = findLandmark(parts[0]);
      to = findLandmark(parts[1]);
    }
  }

  if (!from || !to || from.slug === to.slug) return null;

  const sameCity = from.city === to.city;
  const estimatedKm = sameCity ? 28 : 210;
  const estimatedHours = sameCity ? "45 - 65 mins" : "4 - 4.5 hours";

  const estimatedSedanFare = roundUpToTen(estimatedKm * SEDAN_RATE);
  const estimatedErtigaFare = roundUpToTen(estimatedKm * ERTIGA_RATE);
  const estimatedCrystaFare = roundUpToTen(estimatedKm * CRYSTA_RATE);

  const korbaDesk = from.city === "Korba";

  return {
    from,
    to,
    intent: detectIntent(decoded, from, to),
    canonicalSlug: `${from.slug}-to-${to.slug}`,
    reverseSlug: `${to.slug}-to-${from.slug}`,
    estimatedKm,
    estimatedHours,
    estimatedSedanFare,
    estimatedErtigaFare,
    estimatedCrystaFare,
    deskPhoneDisplay: korbaDesk ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY,
    deskPhoneTel: korbaDesk ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL,
    deskWhatsapp: korbaDesk ? KORBA_WHATSAPP : RAIPUR_WHATSAPP,
  };
}

function renderLinkedSentences(
  items: Landmark[],
  buildHref: (item: Landmark) => string,
  connectorPhrase: string
) {
  return items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    const isSecondLast = idx === items.length - 2;
    return (
      <React.Fragment key={item.slug}>
        <Link
          href={buildHref(item)}
          className="font-bold text-[#063b8f] underline decoration-blue-200 underline-offset-4 transition hover:text-amber-700 hover:decoration-amber-400"
        >
          {item.name}
        </Link>
        {!isLast && (isSecondLast ? ` ${connectorPhrase} ` : ", ")}
      </React.Fragment>
    );
  });
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const params: { slug: string }[] = [];
  const korbaCore = KORBA_LANDMARKS.slice(0, 8);
  const raipurCore = RAIPUR_LANDMARKS.slice(0, 8);

  for (const k of korbaCore) {
    for (const r of raipurCore) {
      params.push({ slug: `${k.slug}-to-${r.slug}` });
      params.push({ slug: `${r.slug}-to-${k.slug}` });
    }
  }
  return params;
}

/* =========================================================
   SEO + AEO + GEO METADATA
========================================================= */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const corridor = resolveCorridor(slug);

  if (!corridor) {
    return {
      title: "Korba & Raipur Taxi Booking | One-Way & Car Rental",
      robots: { index: false, follow: true },
    };
  }

  const {
    from,
    to,
    intent,
    canonicalSlug,
    estimatedSedanFare,
    estimatedErtigaFare,
    estimatedCrystaFare,
    estimatedKm,
    estimatedHours,
    deskPhoneDisplay,
  } = corridor;

  const canonical = `${SITE_URL}/taxi-booking/${canonicalSlug}`;
  const intentLabel =
    intent === "hospital"
      ? "Medical & Hospital Taxi"
      : intent === "hotel"
      ? "Hotel & Executive Car Rental"
      : intent === "rental"
      ? "Rental Car & Cab"
      : "One-Way Taxi & Car Rental";

  const title = `${from.name} to ${to.name} ${intentLabel} (Est. ${formatINR(estimatedSedanFare)}) | Toll Extra`;
  const description = `Book ${from.name} (${from.city}) to ${to.name} (${to.city}) ${intentLabel.toLowerCase()}. Est. base fare from ${formatINR(estimatedSedanFare)} (Dzire), ${formatINR(estimatedErtigaFare)} (Ertiga) & ${formatINR(estimatedCrystaFare)} (Crysta). Approx. ${estimatedKm} km (${estimatedHours}). Tolls, parking & state tax extra as actuals. Call ${deskPhoneDisplay}.`;

  const keywords = [
    `${from.name} to ${to.name} taxi booking`,
    `${from.name} to ${to.name} one way taxi`,
    `${from.name} to ${to.name} rental car`,
    `${from.name} to ${to.name} cab service`,
    `${from.name} to ${to.name} local car`,
    `one way taxi for ${to.name} from ${from.name}`,
    `${from.city} to ${to.city} taxi chhattisgarh`,
    "pay after trip taxi chhattisgarh",
    "direct owner cab korba raipur",
    BUSINESS_NAME,
  ];

  return {
    title,
    description,
    keywords,
    category: "Taxi, Cab & Car Rental",
    alternates: { canonical, languages: { "en-IN": canonical } },
    other: {
      "geo.region": "IN-CT",
      "geo.placename": `${from.name}, ${to.name}, Chhattisgarh, India`,
      "geo.position": `${from.lat};${from.lng}`,
      ICBM: `${from.lat}, ${from.lng}`,
      "ai:entity": `${BUSINESS_NAME} — ${from.city} & ${to.city} Taxi Booking`,
      "ai:corridor": `${from.name} to ${to.name}`,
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
      title: `${title} | ${BUSINESS_NAME}`,
      description,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${from.name} to ${to.name} - ${BUSINESS_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${BUSINESS_NAME}`,
      description,
      images: [OG_IMAGE],
    },
  };
}

/* =========================================================
   MAIN PAGE (COMPLETE STORY + ONE-WAY + TOLL SAFE)
========================================================= */

export default async function TaxiBookingCorridorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const corridor = resolveCorridor(slug);

  if (!corridor) {
    notFound();
  }

  if (slug !== corridor.canonicalSlug) {
    permanentRedirect(`/taxi-booking/${corridor.canonicalSlug}`);
  }

  const {
    from,
    to,
    intent,
    canonicalSlug,
    reverseSlug,
    estimatedKm,
    estimatedHours,
    estimatedSedanFare,
    estimatedErtigaFare,
    estimatedCrystaFare,
    deskPhoneDisplay,
    deskPhoneTel,
    deskWhatsapp,
  } = corridor;

  const canonical = `${SITE_URL}/taxi-booking/${canonicalSlug}`;

  const faqs = [
    {
      question: `What is the estimated one-way cab or rental car fare from ${from.name} to ${to.name}?`,
      answer: `Direct answer: Estimated one-way base fare from ${from.name} (${from.city}) to ${to.name} (${to.city}) starts at ${formatINR(estimatedSedanFare)} (Dzire), ${formatINR(estimatedErtigaFare)} (Ertiga), and ${formatINR(estimatedCrystaFare)} (Innova Crysta) across approx. ${estimatedKm} km (${estimatedHours}). Highway FASTag tolls, parking, and any extra waiting/detours are excluded and charged at actuals.`,
    },
    {
      question: `Do you provide direct doorstep pickup and drop for ${from.name} and ${to.name}?`,
      answer: `Yes. ${BUSINESS_NAME} runs 24/7 dispatch from ${from.name} (${from.zoneHint}) to ${to.name} (${to.zoneHint}) with verified commercial drivers. Call ${deskPhoneDisplay}.`,
    },
    {
      question: `How is medical or hospital transfer coordination handled for ${to.name}?`,
      answer: `For patient attendants and doctors travelling to ${to.name}, share gate or ward pickup instructions and your preferred AC vehicle (Dzire, Ertiga, or Crysta) on WhatsApp or call ${deskPhoneDisplay}.`,
    },
    {
      question: `Is GST billing and pay-after-trip clarity available?`,
      answer: `Yes. Final payable amount—including base fare plus excluded tolls and parking—is confirmed upfront before dispatch, with GST invoices available on request.`,
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `${from.name} to ${to.name} Taxi Booking | ${BUSINESS_NAME}`,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${canonical}#service` },
        mainEntity: { "@id": `${canonical}#localbusiness` },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "main p"] },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Taxi Booking", item: `${SITE_URL}/taxi-booking/korba-to-aiims-raipur` },
          { "@type": "ListItem", position: 3, name: `${from.name} to ${to.name}`, item: canonical },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency", "TaxiService"],
        "@id": `${canonical}#localbusiness`,
        name: `${BUSINESS_NAME} - ${from.name} to ${to.name}`,
        url: canonical,
        image: OG_IMAGE,
        telephone: deskPhoneTel,
        priceRange: `Est. ${formatINR(estimatedSedanFare)} - ${formatINR(estimatedCrystaFare)} (Tolls Extra)`,
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "72", bestRating: "5", worstRating: "1" },
        address: {
          "@type": "PostalAddress",
          streetAddress: from.city === "Korba" ? "Bus Stand Road" : "VIP Road & Mana Hub",
          addressLocality: from.city,
          addressRegion: "Chhattisgarh",
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: Number(from.lat), longitude: Number(from.lng) },
        areaServed: [
          { "@type": "Place", name: `${from.name}, ${from.city}` },
          { "@type": "Place", name: `${to.name}, ${to.city}` },
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        serviceType: intent === "hospital" ? "Hospital & Medical Cab Service" : "One-Way Taxi & Car Rental",
        name: `${from.name} to ${to.name} Taxi Booking`,
        url: canonical,
        provider: { "@id": `${canonical}#localbusiness` },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: String(estimatedSedanFare),
          highPrice: String(estimatedCrystaFare),
          offerCount: "3",
          availability: "https://schema.org/InStock",
          url: canonical,
        },
      },
      {
        "@type": "HowTo",
        "@id": `${canonical}#howto`,
        name: `How to Book ${from.name} to ${to.name} Taxi`,
        step: [
          { "@type": "HowToStep", position: 1, name: "Confirm Pickup & Drop", text: `Share pickup in ${from.name} and drop at ${to.name}.` },
          { "@type": "HowToStep", position: 2, name: "Choose Sedan or SUV", text: "Pick Maruti Swift Dzire, Maruti Ertiga, or Toyota Innova Crysta." },
          { "@type": "HowToStep", position: 3, name: "Verify Final Quote & Dispatch", text: `Call or WhatsApp ${deskPhoneDisplay} including toll/parking actuals.` },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  const makeWa = (car?: string, fare?: number) =>
    `https://wa.me/${deskWhatsapp}?text=${encodeURIComponent(
      `Hello ${BUSINESS_NAME}, I want to book a cab from ${from.name} (${from.city}) to ${to.name} (${to.city}).${
        car ? `\nVehicle: ${car}` : ""
      }${
        fare ? `\nEst. Base Fare: ${formatINR(fare)} (+ toll & parking extra)` : ""
      }\nPlease share availability and final quote.`
    )}`;

  const korbaHospitals = KORBA_LANDMARKS.filter((l) => l.kind === "hospital");
  const raipurHospitals = RAIPUR_LANDMARKS.filter((l) => l.kind === "hospital");
  const allHospitals = [...korbaHospitals, ...raipurHospitals];

  const korbaHotels = KORBA_LANDMARKS.filter((l) => l.kind === "hotel");
  const raipurHotels = RAIPUR_LANDMARKS.filter((l) => l.kind === "hotel");
  const allHotels = [...korbaHotels, ...raipurHotels];

  const korbaLocalities = KORBA_LANDMARKS.filter(
    (l) => l.kind !== "hospital" && l.kind !== "hotel"
  );
  const raipurLocalities = RAIPUR_LANDMARKS.filter(
    (l) => l.kind !== "hospital" && l.kind !== "hotel"
  );

  const crossLinks = [
    { label: `Reverse: ${to.name} to ${from.name}`, href: `/taxi-booking/${reverseSlug}` },
    { label: "Korba to AIIMS Raipur Taxi Booking", href: "/taxi-booking/korba-to-aiims-raipur" },
    { label: "Bankimogra to Shree Rama Hospital Raipur", href: "/taxi-booking/bankimogra-to-shree-rama-hospital-raipur" },
    { label: "BALCO Nagar to VIP Road Raipur Hotel", href: "/taxi-booking/balco-to-vip-road-raipur" },
    { label: "NTPC Jamnipali to Raipur Airport", href: "/taxi-booking/jamnipali-to-raipur-airport" },
    { label: "Dipka to Sayaji Hotel Raipur", href: "/taxi-booking/dipka-to-sayaji-hotel-raipur" },
  ];

  const fleetCards = [
    {
      name: "Maruti Swift Dzire",
      tag: "4+1 AC Sedan • Medical & Solo/Family",
      seats: "4 Pax",
      bags: "2–3 Bags",
      fare: estimatedSedanFare,
    },
    {
      name: "Maruti Ertiga (MUV)",
      tag: "6+1 AC • Family & Attendant Group",
      seats: "6–7 Pax",
      bags: "3–4 Bags",
      fare: estimatedErtigaFare,
    },
    {
      name: "Toyota Innova Crysta",
      tag: "Executive MUV • Comfort & Long Run",
      seats: "7 Pax",
      bags: "4 Bags",
      fare: estimatedCrystaFare,
    },
  ];

  return (
    <>
      <Navbar />
      <FloatingContact origin={from.name} destination={to.name} />

      <main className="min-h-screen bg-slate-50 font-sans text-slate-800">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 overflow-x-auto whitespace-nowrap bg-slate-950 px-4 py-2 text-xs text-slate-400 sm:px-6 lg:px-8"
        >
          <Link href="/" className="hover:text-amber-400">Home</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span>Taxi Booking</span>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="font-semibold text-amber-400">
            {from.name} to {to.name}
          </span>
        </nav>

        {/* Hero */}
        <RouteHero initialPickup={from.name} initialDrop={to.name} />

        {/* Trust Strip */}
        <section className="border-b-4 border-amber-400 bg-[#071a3a] py-5 text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 md:grid-cols-4 md:divide-x md:divide-white/15">
            <div className="flex items-center gap-3 px-2 md:justify-center">
              <Navigation className="h-6 w-6 shrink-0 text-amber-400" />
              <div>
                <p className="text-xs font-black uppercase">
                  Est. From {formatINR(estimatedSedanFare)}
                </p>
                <p className="text-[10px] text-slate-300">Toll &amp; Parking Extra</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 md:justify-center">
              <Clock className="h-6 w-6 shrink-0 text-amber-400" />
              <div>
                <p className="text-xs font-black uppercase">
                  Approx. {estimatedKm} km
                </p>
                <p className="text-[10px] text-slate-300">{estimatedHours}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 md:justify-center">
              <Hospital className="h-6 w-6 shrink-0 text-amber-400" />
              <div>
                <p className="text-xs font-black uppercase">Hospital &amp; Hotel Ready</p>
                <p className="text-[10px] text-slate-300">24/7 Doorstep Pickup</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 md:justify-center">
              <ShieldCheck className="h-6 w-6 shrink-0 text-amber-400" />
              <div>
                <p className="text-xs font-black uppercase">Direct Owner Desk</p>
                <p className="text-[10px] text-slate-300">{deskPhoneDisplay}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Answer-First H1 & Rate Box */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-black text-blue-900">
                <Sparkles className="h-4 w-4 text-amber-600" />
                {from.city} ↔ {to.city} •{" "}
                {intent === "hospital"
                  ? "Medical & Hospital Transfer"
                  : intent === "hotel"
                  ? "Hotel & Executive Rental"
                  : "One-Way Car Rental"}
              </span>

              <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                {from.name} to <span className="text-[#063b8f]">{to.name}</span>{" "}
                Taxi Booking &amp; Rental Car
              </h1>

              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                Direct answer: Book a dedicated one-way cab or rental car from{" "}
                <strong>{from.name}</strong> ({from.zoneHint}) to{" "}
                <strong>{to.name}</strong> ({to.zoneHint}) with {BUSINESS_NAME}.
                Estimated one-way base fares start at{" "}
                <strong>{formatINR(estimatedSedanFare)}</strong> (Dzire),{" "}
                <strong>{formatINR(estimatedErtigaFare)}</strong> (Ertiga), and{" "}
                <strong>{formatINR(estimatedCrystaFare)}</strong> (Innova
                Crysta). Highway FASTag tolls, parking, and state tax (if
                applicable) are excluded and billed at actuals.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${deskPhoneTel || PHONE}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#063b8f] px-6 text-sm font-black text-white shadow hover:bg-[#052f72]"
                >
                  <PhoneCall className="h-4 w-4" /> Call {deskPhoneDisplay}
                </a>
                <a
                  href={makeWa()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#16a34a] px-6 text-sm font-black text-white shadow hover:bg-green-700"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Final Quote
                </a>
              </div>
            </div>

            <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-black text-slate-950">
                  Est. One-Way Base Fare
                </h2>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-black uppercase text-amber-900">
                  Toll Extra
                </span>
              </div>

              {fleetCards.map((v) => (
                <div
                  key={v.name}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <CarFront className="h-5 w-5 shrink-0 text-[#063b8f]" />
                    <div>
                      <p className="text-sm font-black text-slate-900">
                        {v.name}
                      </p>
                      <p className="text-[11px] text-slate-500">{v.tag}</p>
                    </div>
                  </div>
                  <a
                    href={makeWa(v.name, v.fare)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-lg bg-[#071a3a] px-3 py-1.5 text-xs font-black text-amber-300 hover:bg-[#063b8f]"
                  >
                    {formatINR(v.fare)} →
                  </a>
                </div>
              ))}

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-900">
                <p className="flex items-center gap-1.5 font-black text-amber-950">
                  <FileCheck2 className="h-4 w-4 shrink-0 text-amber-600" />
                  Excludes Tolls, Parking &amp; Extras
                </p>
                <p className="mt-1 leading-5">
                  FASTag tolls, hospital/airport entry parking, interstate
                  permits, and extra waiting/detours are billed as actuals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vehicle Cards */}
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
              Choose Your AC Vehicle for {from.name} to {to.name}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {fleetCards.map((v) => (
                <div
                  key={v.name}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50 p-6"
                >
                  <div>
                    <h3 className="text-xl font-black text-slate-950">
                      {v.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-slate-500">
                      {v.tag}
                    </p>
                    <p className="mt-4 text-2xl font-black text-[#063b8f]">
                      Est. {formatINR(v.fare)}{" "}
                      <span className="text-xs font-bold text-amber-700">
                        + toll/parking
                      </span>
                    </p>
                    <div className="mt-4 flex gap-4 text-xs font-bold text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-4 w-4" /> {v.seats}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Luggage className="h-4 w-4" /> {v.bags}
                      </span>
                    </div>
                  </div>
                  <a
                    href={makeWa(v.name, v.fare)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#071a3a] px-4 text-xs font-black text-white hover:bg-[#063b8f]"
                  >
                    Book {v.name} <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safe Inclusions / Exclusions */}
        <section className="border-t border-slate-200 bg-slate-50 py-14">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            <div className="rounded-2xl border border-emerald-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-black text-emerald-700">
                <CheckCircle2 className="h-5 w-5" /> Included in Est. Base Fare
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-700">
                <li>• Commercial AC cab &amp; verified highway chauffeur</li>
                <li>
                  • Point-to-point pickup in {from.name} and drop at {to.name}
                </li>
                <li>• 24/7 Korba &amp; Raipur dispatch coordination</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-black text-amber-800">
                <AlertCircle className="h-5 w-5" /> Excluded (Charged at
                Actuals)
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-700">
                <li>
                  • Highway FASTag tolls, airport/hospital parking &amp; state
                  tax
                </li>
                <li>• Extra pickup/drop detours or extended waiting hours</li>
                <li>• GST (if corporate invoice requested)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Full Story-Based Hospitals, Hotels & Localities Directory */}
        <section
          aria-label="Korba and Raipur Taxi, Cab and Rental Car Coverage Story"
          className="border-t border-slate-200 bg-white py-16"
        >
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl space-y-3">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#063b8f]">
                Corridor Narrative &amp; Local Dispatch Guide
              </p>
              <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
                How {BUSINESS_NAME} Connects {from.name} and {to.name} Through
                Every Hospital, Hotel &amp; Locality
              </h2>
              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                Whether a family is coordinating an urgent medical visit from{" "}
                <strong>{from.name}</strong> to <strong>{to.name}</strong>, a
                corporate guest is booking a rental car between stays, or a
                traveller needs a direct one-way cab without return-fare
                pressure, our dispatch maps every pickup and drop to real
                neighbourhoods.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <article className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
                    <Hospital className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-black text-slate-950">
                    Hospitals (Korba &amp; Raipur)
                  </h3>
                </div>
                <p className="text-sm leading-7 text-slate-700">
                  For medical travel, patient attendants, and specialist
                  appointments, our one-way taxi and rental car desk operates
                  doorstep transfers linking{" "}
                  {renderLinkedSentences(
                    allHospitals,
                    (h) => `/taxi-booking/${from.slug}-to-${h.slug}`,
                    "and"
                  )}
                  . Drivers coordinate arrival gates and calm highway pacing so
                  families can book a dependable local car or outstation cab at
                  any hour.
                </p>
                <p className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Priority AC sedan &amp; 7-seater MUV dispatch for medical
                  routes
                </p>
              </article>

              <article className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-[#063b8f]">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-black text-slate-950">
                    Hotels &amp; Stays (Korba &amp; Raipur)
                  </h3>
                </div>
                <p className="text-sm leading-7 text-slate-700">
                  Business executives, auditors, and wedding guests checking in
                  or out of{" "}
                  {renderLinkedSentences(
                    allHotels,
                    (ht) => `/taxi-booking/${from.slug}-to-${ht.slug}`,
                    "and"
                  )}{" "}
                  rely on {BUSINESS_NAME} for punctual hotel cab service, hourly
                  rental cars, and direct intercity drops with clean cabins.
                </p>
                <p className="flex items-center gap-2 text-xs font-semibold text-[#063b8f]">
                  <Navigation className="h-4 w-4 shrink-0" />
                  Corporate-ready billing &amp; executive pickup coordination
                </p>
              </article>

              <article className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-black text-slate-950">
                    Korba Localities
                  </h3>
                </div>
                <p className="text-sm leading-7 text-slate-700">
                  Across the Korba power, mining, and residential belt—including{" "}
                  {renderLinkedSentences(
                    korbaLocalities,
                    (l) => `/taxi-booking/${l.slug}-to-aiims-raipur`,
                    "and"
                  )}
                  —passengers book local cars for daily errands, one-way taxis
                  to Raipur, and railway transfers without waiting on uncertain
                  app cancellations.
                </p>
              </article>

              <article className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-800">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-black text-slate-950">
                    Raipur Localities
                  </h3>
                </div>
                <p className="text-sm leading-7 text-slate-700">
                  In Chhattisgarh&apos;s capital corridor—covering{" "}
                  {renderLinkedSentences(
                    raipurLocalities,
                    (l) => `/taxi-booking/korba-to-${l.slug}`,
                    "and"
                  )}
                  —our cab service supports airport drops, station pickups,
                  rental car schedules, and direct one-way return journeys back
                  toward Korba.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 3-Step Booking */}
        <section className="border-t border-slate-200 bg-slate-50 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-black text-slate-950 sm:text-3xl">
              How to Book {from.name} to {to.name} in 3 Steps
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: PhoneCall,
                  title: "1. Share Pickup & Drop",
                  desc: `Confirm doorstep pickup in ${from.name} and drop at ${to.name}.`,
                },
                {
                  icon: CarFront,
                  title: "2. Pick Sedan or MUV",
                  desc: "Choose Swift Dzire, Maruti Ertiga, or Toyota Innova Crysta.",
                },
                {
                  icon: CalendarCheck,
                  title: "3. Lock Toll-Clear Quote",
                  desc: `Verify final fare + actual tolls on call or WhatsApp (${deskPhoneDisplay}).`,
                },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 text-center"
                  >
                    <Icon className="mx-auto h-8 w-8 text-[#063b8f]" />
                    <h3 className="mt-3 text-lg font-black text-slate-950">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-black text-slate-950">
            FAQs: {from.name} to {to.name}
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <summary className="cursor-pointer font-black text-slate-900">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Cross Links & High-Intent Queries */}
        <section className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <RouteIcon className="h-5 w-5 text-[#063b8f]" />
              <h2 className="text-lg font-black text-slate-950">
                High-Intent Taxi Booking Corridors
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {crossLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-bold text-slate-800 hover:border-blue-400 hover:bg-blue-50"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#063b8f]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}