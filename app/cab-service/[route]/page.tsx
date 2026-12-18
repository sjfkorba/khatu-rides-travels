// app/cab-service/[route]/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import RouteHero from "@/components/RouteHero";
import RouteStartingFareCard from "@/components/RouteStartingFareCard";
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
  Phone,
  ArrowRight,
  Navigation,
  Building2,
  Info,
  AlertCircle,
  MessageCircle,
  Route as RouteIcon,
  CalendarCheck,
  PhoneCall,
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

/* =========================================================
   20% DISPLAY FARE MARKUP (ONE-WAY + ROUND-TRIP)
   Applies 1.2x multiplier rounded up to nearest ₹10 across
   Metadata, JSON-LD Schema, Trust Bar, FAQs & Fare Cards.
========================================================= */

const DISPLAY_FARE_MULTIPLIER = 1.2;

function roundUpToTen(amount: number): number {
  return Math.ceil((amount * DISPLAY_FARE_MULTIPLIER) / 10) * 10;
}

function applyDisplayMarkup<
  T extends NonNullable<ReturnType<typeof getRouteFareSummary>>
>(summary: T | null): T | null {
  if (!summary) return null;

  const sedanOneWay = roundUpToTen(summary.faresByVehicle.sedan.oneWay);
  const ertigaOneWay = roundUpToTen(summary.faresByVehicle.ertiga.oneWay);
  const crystaOneWay = roundUpToTen(summary.faresByVehicle.crysta.oneWay);

  const sedanRoundTrip = roundUpToTen(summary.faresByVehicle.sedan.roundTrip);
  const ertigaRoundTrip = roundUpToTen(summary.faresByVehicle.ertiga.roundTrip);
  const crystaRoundTrip = roundUpToTen(summary.faresByVehicle.crysta.roundTrip);

  return {
    ...summary,
    startingFare: sedanOneWay,
    startingFareFormatted: formatINR(sedanOneWay),
    highFare: Math.max(sedanOneWay, ertigaOneWay, crystaOneWay),
    faresByVehicle: {
      ...summary.faresByVehicle,
      sedan: {
        ...summary.faresByVehicle.sedan,
        oneWay: sedanOneWay,
        roundTrip: sedanRoundTrip,
      },
      ertiga: {
        ...summary.faresByVehicle.ertiga,
        oneWay: ertigaOneWay,
        roundTrip: ertigaRoundTrip,
      },
      crysta: {
        ...summary.faresByVehicle.crysta,
        oneWay: crystaOneWay,
        roundTrip: crystaRoundTrip,
      },
    },
  };
}

/* =========================================================
   SLUG UTILITIES & LEGACY TYPO ALIASES (301 REDIRECTS)
========================================================= */

const SLUG_ALIASES: Record<string, string> = {
  aourangabad: "aurangabad",
  "nava-raipur": "naya-raipur",
  "atal-nagar": "naya-raipur",
  "korba-city": "korba",
  "korba-chhattisgarh": "korba",
  "bilaspur-city": "bilaspur",
  "raipur-city": "raipur",
  "raipur-chhattisgarh": "raipur",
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

function createRouteSlug(fromSlug: string, toSlug: string) {
  return `${fromSlug}-to-${toSlug}`;
}

/* =========================================================
   HUB MASTER DATA (85 VERIFIED HUBS SYNCED WITH GBP)
========================================================= */

type HubCategory =
  | "major-city"
  | "industrial"
  | "district"
  | "tourism"
  | "interstate";

type Hub = {
  name: string;
  slug: string;
  category: HubCategory;
  state: string;
  localities: string[];
};

const HUB_GEO_MAP: Record<
  string,
  { regionCode: string; lat: string; lng: string }
> = {
  korba: { regionCode: "IN-CT", lat: "22.3595", lng: "82.7501" },
  raipur: { regionCode: "IN-CT", lat: "21.2514", lng: "81.6296" },
  "naya-raipur": { regionCode: "IN-CT", lat: "21.1620", lng: "81.7753" },
  bilaspur: { regionCode: "IN-CT", lat: "22.0797", lng: "82.1409" },
  bhilai: { regionCode: "IN-CT", lat: "21.1938", lng: "81.3509" },
  durg: { regionCode: "IN-CT", lat: "21.1904", lng: "81.2849" },
  raigarh: { regionCode: "IN-CT", lat: "21.8974", lng: "83.3950" },
  ambikapur: { regionCode: "IN-CT", lat: "23.1187", lng: "83.1954" },
  jagdalpur: { regionCode: "IN-CT", lat: "19.0861", lng: "82.0188" },
  rajnandgaon: { regionCode: "IN-CT", lat: "21.0972", lng: "81.0300" },
  jharsuguda: { regionCode: "IN-OR", lat: "21.8554", lng: "84.0062" },
  sambalpur: { regionCode: "IN-OR", lat: "21.4669", lng: "83.9812" },
  ranchi: { regionCode: "IN-JH", lat: "23.3441", lng: "85.3096" },
  garhwa: { regionCode: "IN-JH", lat: "24.1597", lng: "83.8065" },
  varanasi: { regionCode: "IN-UP", lat: "25.3176", lng: "82.9739" },
  ayodhya: { regionCode: "IN-UP", lat: "26.7922", lng: "82.1998" },
  prayagraj: { regionCode: "IN-UP", lat: "25.4358", lng: "81.8463" },
  ujjain: { regionCode: "IN-MP", lat: "23.1765", lng: "75.7885" },
  amarkantak: { regionCode: "IN-MP", lat: "22.6750", lng: "81.7580" },
  nagpur: { regionCode: "IN-MH", lat: "21.1458", lng: "79.0882" },
};

const HUB_LOCALITY_MAP: Record<string, { state: string; localities: string[] }> = {
  korba: {
    state: "Chhattisgarh",
    localities: [
      "Bus Stand Road Korba",
      "Transport Nagar",
      "Kosabadi",
      "MP Nagar",
      "Niharika Chowk",
      "Ghantaghar",
      "Power House Road",
      "Rampur",
      "Korba Railway Station",
      "BALCO Nagar & Township",
      "NTPC Jamnipali",
      "Darri",
      "CSEB Colony",
      "Urga & Sarvamangala",
    ],
  },
  raipur: {
    state: "Chhattisgarh",
    localities: [
      "Swami Vivekananda Airport (Mana)",
      "Raipur Railway Station",
      "Telibandha Marine Drive",
      "Tatibandh Chowk",
      "Shankar Nagar",
      "VIP Road",
      "Pandri Bus Stand",
      "Devendra Nagar",
      "G.E. Road & AIIMS Raipur",
      "Bhatagaon ISBT",
      "Nava Raipur Atal Nagar",
      "Saddu & Mowa",
    ],
  },
  "naya-raipur": {
    state: "Chhattisgarh",
    localities: [
      "Mantralaya Mahanadi Bhawan",
      "Indravati Bhawan",
      "Sector 15 to 29",
      "Nandanvan Jungle Safari",
      "IIIT Naya Raipur",
      "Swami Vivekananda Airport Road",
    ],
  },
  bilaspur: {
    state: "Chhattisgarh",
    localities: [
      "Bilaspur Junction",
      "Uslapur Railway Station",
      "Chakarbhata Airport",
      "Vyapar Vihar",
      "Nehru Chowk",
      "Sarkanda",
      "Tifra",
      "Chhattisgarh High Court Bodri",
    ],
  },
  bhilai: {
    state: "Chhattisgarh",
    localities: [
      "Supela",
      "Civic Centre",
      "Power House Station",
      "Nehru Nagar",
      "Smriti Nagar",
      "Sector 1 to 10 BSP Township",
      "Durg-Bhilai Bypass",
    ],
  },
  durg: {
    state: "Chhattisgarh",
    localities: [
      "Durg Junction",
      "Pulgaon Chowk",
      "Padmanabhpur",
      "Malviya Nagar",
      "Borsi",
      "Anjora",
    ],
  },
  raigarh: {
    state: "Chhattisgarh",
    localities: [
      "Raigarh Railway Station",
      "JSPL Patrapali",
      "Kotra Road",
      "Chakradhar Nagar",
      "Boirdadar",
      "Gharghoda & Tamnar Road",
    ],
  },
  ambikapur: {
    state: "Chhattisgarh",
    localities: [
      "Ambikapur Bus Stand",
      "Darima Airport",
      "Gandhi Chowk",
      "Manendragarh Road",
      "Banaras Road",
      "Bishrampur & Surajpur Road",
    ],
  },
  balco: {
    state: "Chhattisgarh",
    localities: [
      "BALCO Plant Main Gate",
      "BALCO Sector 1 to 5 Township",
      "Parsabhatha",
      "Rungta Colony",
      "Risdi Chowk Korba",
    ],
  },
  jamnipali: {
    state: "Chhattisgarh",
    localities: [
      "NTPC Korba Main Gate",
      "Jamnipali Township",
      "Sada Colony",
      "Darri Barrage Road",
      "Gopalpur",
    ],
  },
  dipka: {
    state: "Chhattisgarh",
    localities: [
      "SECL Dipka Colony",
      "Pragati Nagar",
      "Gevra Project",
      "Kusmunda",
      "Katghora Road",
    ],
  },
  gevra: {
    state: "Chhattisgarh",
    localities: [
      "SECL Gevra Mines",
      "Urja Nagar",
      "Dipka Chowk",
      "Kusmunda",
      "Korba Bypass",
    ],
  },
};

const HUBS: Hub[] = [
  // 1. Major Cities & Commercial Hubs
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
  ].map((name) => {
    const slug = slugify(name);
    const meta = HUB_LOCALITY_MAP[slug];
    return {
      name,
      slug,
      category: "major-city" as const,
      state: meta?.state ?? "Chhattisgarh",
      localities: meta?.localities ?? [
        `${name} City Centre`,
        `${name} Railway Station`,
        `${name} Bus Stand`,
      ],
    };
  }),

  // 2. Industrial, Mining & Railway Transit Belts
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
  ].map((name) => {
    const slug = slugify(name);
    const meta = HUB_LOCALITY_MAP[slug];
    return {
      name,
      slug,
      category: "industrial" as const,
      state: meta?.state ?? "Chhattisgarh",
      localities: meta?.localities ?? [
        `${name} Township & Colony`,
        `${name} Industrial Gate`,
        `${name} Station / Chowk`,
      ],
    };
  }),

  // 3. District Headquarters & Mid-Size Towns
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
  ].map((name) => {
    const slug = slugify(name);
    return {
      name,
      slug,
      category: "district" as const,
      state: "Chhattisgarh",
      localities: [
        `${name} Main Market`,
        `${name} Bus Stand`,
        `${name} District Headquarters`,
      ],
    };
  }),

  // 4. Tourist & Pilgrimage Spots
  ...[
    "Dongargarh",
    "Mainpat",
    "Chitrakote",
    "Tirathgarh",
    "Sirpur",
    "Ratanpur",
    "Bhoramdeo",
    "Gangrel Dam",
    "Amarkantak",
    "Bastar",
  ].map((name) => {
    const slug = slugify(name);
    return {
      name,
      slug,
      category: "tourism" as const,
      state: name === "Amarkantak" ? "Madhya Pradesh" : "Chhattisgarh",
      localities: [
        `${name} Tourist Point`,
        `${name} Hotels & Resorts`,
        `${name} Main Gate`,
      ],
    };
  }),

  // 5. Inter-State Border Hubs (Odisha, MH, MP, Jharkhand, UP & Bihar)
  ...[
    "Jharsuguda",
    "Sambalpur",
    "Bargarh",
    "Rourkela",
    "Nagpur",
    "Gondia",
    "Jabalpur",
    "Ranchi",
    "Garhwa",
    "Daltonganj",
    "Patna",
    "Gaya",
    "Sasaram",
    "Aurangabad",
    "Varanasi",
    "Renukoot",
    "Shaktinagar",
    "Sonbhadra",
    "Prayagraj",
    "Ayodhya",
    "Deoghar",
    "Ujjain",
  ].map((name) => {
    const slug = slugify(name);
    return {
      name,
      slug,
      category: "interstate" as const,
      state: "Interstate",
      localities: [
        `${name} City Hub`,
        `${name} Railway Station`,
        `${name} Highway Bypass`,
      ],
    };
  }),
];

/* =========================================================
   VERIFIED ROUTE FACTS (AEO & GEO DIRECT ANSWERS)
   Keys are sorted alphabetically so both directions match.
========================================================= */

type RouteFacts = {
  distance: string;
  duration: string;
  highway: string;
};

const KNOWN_ROUTE_FACTS: Record<string, RouteFacts> = {
  "korba__raipur": {
    distance: "Approx. 200 - 210 km",
    duration: "Approx. 4 - 4.5 hours",
    highway: "via Champa, Bilaspur & NH-130",
  },
  "bilaspur__korba": {
    distance: "Approx. 95 - 105 km",
    duration: "Approx. 2 - 2.5 hours",
    highway: "via Pali–Katghora or Champa–Akaltara",
  },
  "korba__mainpat": {
    distance: "Approx. 165 km",
    duration: "Approx. 3.5 - 4 hours",
    highway: "via Katghora, Pasan & Udaipur",
  },
  "amarkantak__korba": {
    distance: "Approx. 145 km",
    duration: "Approx. 3.5 hours",
    highway: "via Katghora, Pali & Pendra Road",
  },
  "dipka__korba": {
    distance: "Approx. 38 - 42 km",
    duration: "Approx. 1 hour",
    highway: "via Darri & Gevra Road",
  },
  "korba__raigarh": {
    distance: "Approx. 115 - 125 km",
    duration: "Approx. 2.5 - 3 hours",
    highway: "via Sakti & Kharsia (NH-49)",
  },
  "jharsuguda__korba": {
    distance: "Approx. 180 km",
    duration: "Approx. 4 - 4.5 hours",
    highway: "via Kharsia, Raigarh & Belpahar",
  },
  "jharsuguda__raigarh": {
    distance: "Approx. 70 - 75 km",
    duration: "Approx. 1.5 - 2 hours",
    highway: "via Kanaktora, Belpahar & NH-49",
  },
  "bhilai__korba": {
    distance: "Approx. 240 km",
    duration: "Approx. 5 - 5.5 hours",
    highway: "via Bilaspur & Raipur NH-130",
  },
  "durg__korba": {
    distance: "Approx. 245 km",
    duration: "Approx. 5 - 5.5 hours",
    highway: "via Bilaspur & Raipur NH-130",
  },
  "korba__ranchi": {
    distance: "Approx. 420 - 440 km",
    duration: "Approx. 8.5 - 9.5 hours",
    highway: "via Ambikapur, Jashpur & Gumla (NH-43)",
  },
  "korba__varanasi": {
    distance: "Approx. 495 - 510 km",
    duration: "Approx. 10.5 - 11.5 hours",
    highway: "via Katghora, Ambikapur, Renukoot & Robertsganj",
  },
  "bilaspur__raipur": {
    distance: "Approx. 120 - 125 km",
    duration: "Approx. 2 - 2.5 hours",
    highway: "via Simga & NH-130",
  },
  "bhilai__raipur": {
    distance: "Approx. 32 - 38 km",
    duration: "Approx. 45 - 60 mins",
    highway: "via Tatibandh & NH-53",
  },
  "durg__raipur": {
    distance: "Approx. 40 - 45 km",
    duration: "Approx. 1 hour",
    highway: "via Bhilai & NH-53",
  },
  "jagdalpur__raipur": {
    distance: "Approx. 295 - 305 km",
    duration: "Approx. 6 - 6.5 hours",
    highway: "via Dhamtari, Kanker & Keshkal (NH-30)",
  },
  "dhamtari__raipur": {
    distance: "Approx. 78 - 82 km",
    duration: "Approx. 1.5 - 2 hours",
    highway: "via Abhanpur & NH-30",
  },
  "raigarh__raipur": {
    distance: "Approx. 250 km",
    duration: "Approx. 5 - 5.5 hours",
    highway: "via Saraipali & Mahasamund (NH-53)",
  },
  "raipur__sambalpur": {
    distance: "Approx. 265 - 275 km",
    duration: "Approx. 5 - 5.5 hours",
    highway: "via Saraipali, Bargarh & NH-53",
  },
  "mainpat__raipur": {
    distance: "Approx. 365 - 380 km",
    duration: "Approx. 7.5 - 8 hours",
    highway: "via Bilaspur, Katghora & Udaipur",
  },
  "ambikapur__raipur": {
    distance: "Approx. 335 - 340 km",
    duration: "Approx. 6.5 - 7 hours",
    highway: "via NH-130 (Bilaspur & Katghora)",
  },
  "ambikapur__bilaspur": {
    distance: "Approx. 220 - 225 km",
    duration: "Approx. 4.5 - 5 hours",
    highway: "via NH-130",
  },
  "ambikapur__korba": {
    distance: "Approx. 180 - 185 km",
    duration: "Approx. 4 - 4.5 hours",
    highway: "via NH-130 & Katghora",
  },
  "ambikapur__raigarh": {
    distance: "Approx. 210 - 215 km",
    duration: "Approx. 4.5 - 5 hours",
    highway: "via Sitapur & Pathalgaon",
  },
  "ambikapur__bhilai": {
    distance: "Approx. 370 - 380 km",
    duration: "Approx. 7.5 - 8 hours",
    highway: "via NH-130 & Raipur",
  },
  "ambikapur__durg": {
    distance: "Approx. 375 - 385 km",
    duration: "Approx. 7.5 - 8 hours",
    highway: "via NH-130 & Raipur",
  },
  "ambikapur__varanasi": {
    distance: "Approx. 325 - 340 km",
    duration: "Approx. 7.5 - 8.5 hours",
    highway: "via Renukoot & Robertsganj",
  },
  "ambikapur__renukoot": {
    distance: "Approx. 165 - 185 km",
    duration: "Approx. 3.5 - 4.5 hours",
    highway: "via Wadrafnagar & NH-343",
  },
  "ambikapur__prayagraj": {
    distance: "Approx. 410 - 425 km",
    duration: "Approx. 9 - 10 hours",
    highway: "via Renukoot & Mirzapur",
  },
  "ambikapur__ayodhya": {
    distance: "Approx. 500 - 520 km",
    duration: "Approx. 10.5 - 11.5 hours",
    highway: "via Varanasi / Sultanpur",
  },
  "ambikapur__ranchi": {
    distance: "Approx. 305 - 330 km",
    duration: "Approx. 6.5 - 7.5 hours",
    highway: "via Gumla & NH-43",
  },
  "ambikapur__garhwa": {
    distance: "Approx. 145 - 155 km",
    duration: "Approx. 3.5 - 4 hours",
    highway: "via Balrampur, Ramanujganj & NH-343",
  },
  "ambikapur__daltonganj": {
    distance: "Approx. 185 - 195 km",
    duration: "Approx. 4.5 - 5 hours",
    highway: "via Ramanujganj & Garhwa",
  },
  "ambikapur__sasaram": {
    distance: "Approx. 270 - 285 km",
    duration: "Approx. 6 - 6.5 hours",
    highway: "via Garhwa & Dehri-on-Sone",
  },
  "ambikapur__gaya": {
    distance: "Approx. 350 - 375 km",
    duration: "Approx. 8 - 8.5 hours",
    highway: "via Garhwa & Aurangabad",
  },
  "ambikapur__patna": {
    distance: "Approx. 410 - 440 km",
    duration: "Approx. 9 - 10 hours",
    highway: "via Garhwa, Sasaram & Arwal",
  },
  "garhwa__ramanujganj": {
    distance: "Approx. 60 km",
    duration: "Approx. 1.5 - 2 hours",
    highway: "via Ranka & Godarmana",
  },
  "garhwa__korba": {
    distance: "Approx. 310 km",
    duration: "Approx. 7 - 7.5 hours",
    highway: "via Ramanujganj, Ambikapur & Katghora",
  },
  "balco__garhwa": {
    distance: "Approx. 315 km",
    duration: "Approx. 7 - 7.5 hours",
    highway: "via Ramanujganj, Ambikapur & Katghora",
  },
  "bilaspur__garhwa": {
    distance: "Approx. 375 km",
    duration: "Approx. 8 - 8.5 hours",
    highway: "via Ramanujganj, Ambikapur & Katghora",
  },
  "garhwa__raigarh": {
    distance: "Approx. 335 km",
    duration: "Approx. 7.5 - 8 hours",
    highway: "via Ramanujganj, Ambikapur & Pathalgaon",
  },
  "garhwa__raipur": {
    distance: "Approx. 490 km",
    duration: "Approx. 10 - 11 hours",
    highway: "via Ramanujganj, Ambikapur & Bilaspur",
  },
  "bhilai__garhwa": {
    distance: "Approx. 530 km",
    duration: "Approx. 11 - 12 hours",
    highway: "via Ambikapur, Bilaspur & Raipur",
  },
  "durg__garhwa": {
    distance: "Approx. 530 km",
    duration: "Approx. 11 - 12 hours",
    highway: "via Ambikapur, Bilaspur & Raipur",
  },
};

function getRouteFacts(originSlug: string, destinationSlug: string): RouteFacts | null {
  const key = [originSlug, destinationSlug].sort().join("__");
  return KNOWN_ROUTE_FACTS[key] ?? null;
}

/* =========================================================
   ROUTE RESOLUTION & VALIDATION
========================================================= */

type ResolvedRoute = {
  originHub: Hub;
  destinationHub: Hub;
  origin: string;
  destination: string;
  canonicalSlug: string;
  reverseSlug: string;
  facts: RouteFacts | null;
  involvesKorba: boolean;
  involvesRaipur: boolean;
  activePhoneDisplay: string;
  activePhoneTel: string;
  activeWhatsapp: string;
};

const KORBA_BELT_SLUGS = new Set([
  "korba",
  "balco",
  "jamnipali",
  "dipka",
  "gevra",
  "kusmunda",
  "katghora",
  "champa",
]);

const RAIPUR_BELT_SLUGS = new Set([
  "raipur",
  "naya-raipur",
  "durg",
  "bhilai",
  "dhamtari",
  "mahasamund",
]);

function resolveRoute(route: string): ResolvedRoute | null {
  const parts = route.split("-to-");
  if (parts.length !== 2) return null;

  const firstSlug = slugify(decodeURIComponent(parts[0]));
  const secondSlug = slugify(decodeURIComponent(parts[1]));

  if (!firstSlug || !secondSlug || firstSlug === secondSlug) return null;

  const originHub = HUBS.find((h) => h.slug === firstSlug);
  const destinationHub = HUBS.find((h) => h.slug === secondSlug);

  if (!originHub || !destinationHub) return null;

  const involvesKorba =
    KORBA_BELT_SLUGS.has(originHub.slug) ||
    KORBA_BELT_SLUGS.has(destinationHub.slug);

  const involvesRaipur =
    RAIPUR_BELT_SLUGS.has(originHub.slug) ||
    RAIPUR_BELT_SLUGS.has(destinationHub.slug);

  const useKorbaDesk =
    KORBA_BELT_SLUGS.has(originHub.slug) ||
    (involvesKorba && !RAIPUR_BELT_SLUGS.has(originHub.slug));

  return {
    originHub,
    destinationHub,
    origin: originHub.name,
    destination: destinationHub.name,
    canonicalSlug: createRouteSlug(originHub.slug, destinationHub.slug),
    reverseSlug: createRouteSlug(destinationHub.slug, originHub.slug),
    facts: getRouteFacts(originHub.slug, destinationHub.slug),
    involvesKorba,
    involvesRaipur,
    activePhoneDisplay: useKorbaDesk ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY,
    activePhoneTel: useKorbaDesk ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL,
    activeWhatsapp: useKorbaDesk ? KORBA_WHATSAPP : RAIPUR_WHATSAPP,
  };
}

/* =========================================================
   STATIC PARAMS (FAST BUILD + FULL ON-DEMAND COVERAGE)
========================================================= */

export const dynamicParams = true;

const PRIORITY_SLUGS = new Set([
  "korba",
  "raipur",
  "bilaspur",
  "ambikapur",
  "raigarh",
  "durg",
  "bhilai",
  "garhwa",
  "ranchi",
  "jharsuguda",
  "uslapur",
  "balco",
]);

export async function generateStaticParams() {
  const routes: { route: string }[] = [];

  for (let i = 0; i < HUBS.length; i++) {
    for (let j = 0; j < HUBS.length; j++) {
      if (i === j) continue;
      if (PRIORITY_SLUGS.has(HUBS[i].slug) || PRIORITY_SLUGS.has(HUBS[j].slug)) {
        routes.push({
          route: createRouteSlug(HUBS[i].slug, HUBS[j].slug),
        });
      }
    }
  }

  return routes;
}

/* =========================================================
   RELATED ROUTES (DYNAMIC INTERNAL LINKING)
========================================================= */

function getRelatedRoutes(resolved: ResolvedRoute) {
  const { originHub, destinationHub, reverseSlug } = resolved;

  const links: { name: string; href: string }[] = [
    {
      name: `${destinationHub.name} to ${originHub.name} Taxi & Cab`,
      href: `/cab-service/${reverseSlug}`,
    },
  ];

  const anchorSlugs = ["korba", "raipur", "bilaspur", "ambikapur", "raigarh"];
  for (const anchor of anchorSlugs) {
    if (
      links.length < 4 &&
      anchor !== originHub.slug &&
      anchor !== destinationHub.slug
    ) {
      const target = HUBS.find((h) => h.slug === anchor);
      if (target) {
        links.push({
          name: `${originHub.name} to ${target.name} Taxi & Cab`,
          href: `/cab-service/${createRouteSlug(originHub.slug, target.slug)}`,
        });
      }
    }
  }

  const candidates = HUBS.filter(
    (h) =>
      h.slug !== originHub.slug &&
      h.slug !== destinationHub.slug &&
      !anchorSlugs.includes(h.slug)
  );
  const startIdx = HUBS.findIndex((h) => h.slug === originHub.slug);
  const offset = startIdx >= 0 ? (startIdx * 5) % candidates.length : 0;

  for (let i = 0; links.length < 6 && i < candidates.length; i++) {
    const target = candidates[(offset + i) % candidates.length];
    links.push({
      name: `${originHub.name} to ${target.name} Taxi & Cab`,
      href: `/cab-service/${createRouteSlug(originHub.slug, target.slug)}`,
    });
  }

  return links;
}

/* =========================================================
   METADATA (20% MARKUP + LOSS-SAFE ESTIMATE + SEO/AEO/GEO)
========================================================= */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ route: string }>;
}): Promise<Metadata> {
  const { route: routeParam } = await params;
  const resolved = resolveRoute(routeParam);

  if (!resolved) {
    return {
      title: "Outstation Cab & One-Way Taxi Service",
      robots: { index: false, follow: true },
    };
  }

  const {
    originHub,
    destinationHub,
    origin,
    destination,
    canonicalSlug,
    facts,
    involvesKorba,
    involvesRaipur,
    activePhoneDisplay,
  } = resolved;

  const rawFareSummary = getRouteFareSummary(
    originHub.slug,
    destinationHub.slug,
    origin,
    destination
  );
  const fareSummary = applyDisplayMarkup(rawFareSummary);

  const regionTag =
    involvesKorba || involvesRaipur ? " (Chhattisgarh)" : "";

  const title = fareSummary
    ? `${origin} to ${destination} Taxi & Cab | Est. From ${fareSummary.startingFareFormatted} • One-Way & Round-Trip`
    : `${origin} to ${destination} Taxi & Cab Service${regionTag} | One-Way & Outstation`;
  const fullTitle = `${title} | ${BUSINESS_NAME}`;

  const distanceText = fareSummary?.distanceLabel ?? facts?.distance ?? "";
  const durationText = fareSummary?.durationLabel ?? facts?.duration ?? "";
  const factSnippet = distanceText
    ? ` Est. ${distanceText}${durationText ? ` (${durationText})` : ""}.`
    : "";

  const localityHint =
    originHub.slug === "korba"
      ? " Pickup via Bus Stand Road, Transport Nagar, Kosabadi, BALCO & NTPC Jamnipali."
      : originHub.slug === "raipur"
      ? " Pickup via Raipur Airport (Mana), Station, Telibandha & Nava Raipur."
      : "";

  const description = fareSummary
    ? `Book 24/7 ${origin} to ${destination} taxi & cab service. Est. one-way fares from ${fareSummary.startingFareFormatted} (Dzire), ${formatINR(
        fareSummary.faresByVehicle.ertiga.oneWay
      )} (Ertiga) & ${formatINR(
        fareSummary.faresByVehicle.crysta.oneWay
      )} (Crysta).${factSnippet} Tolls, parking & interstate tax as applicable. Call ${activePhoneDisplay}.`
    : `Book 24/7 ${origin} to ${destination} one-way taxi & round-trip AC cab service (Dzire, Ertiga, Innova Crysta) with ${BUSINESS_NAME}.${factSnippet}${localityHint} Tolls & state tax as applicable. Call ${activePhoneDisplay}.`;

  const canonical = `${SITE_URL}/cab-service/${canonicalSlug}`;

  const geoMeta =
    HUB_GEO_MAP[originHub.slug] ??
    HUB_GEO_MAP[destinationHub.slug] ?? {
      regionCode: "IN-CT",
      lat: "22.3595",
      lng: "82.7501",
    };

  const keywords = [
    `${origin} to ${destination} taxi`,
    `${origin} to ${destination} cab`,
    `${origin} to ${destination} taxi service`,
    `${origin} to ${destination} cab service`,
    `${origin} to ${destination} one way cab`,
    `${origin} to ${destination} one way taxi`,
    `${origin} to ${destination} cab fare estimate`,
    `${origin} to ${destination} round trip cab`,
    `outstation cab ${origin} to ${destination}`,
    `cab service in ${origin}`,
    `taxi service in ${origin} chhattisgarh`,
    ...(involvesKorba
      ? [
          "taxi service in korba chhattisgarh",
          "korba cab service bus stand road",
          "balco ntpc korba taxi service",
        ]
      : []),
    ...(involvesRaipur
      ? [
          "raipur taxi service",
          "swami vivekananda airport mana taxi",
          "one way cab raipur chhattisgarh",
        ]
      : []),
    `${origin} to ${destination} Dzire cab`,
    `${origin} to ${destination} Ertiga taxi`,
    `${origin} to ${destination} Innova Crysta`,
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
    other: {
      "geo.region": geoMeta.regionCode,
      "geo.placename": `${origin}, ${destination}, ${originHub.state}`,
      "geo.position": `${geoMeta.lat};${geoMeta.lng}`,
      ICBM: `${geoMeta.lat}, ${geoMeta.lng}`,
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
          alt: `${origin} to ${destination} Taxi & Cab Service - ${BUSINESS_NAME}`,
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

export default async function DynamicRoutePage({
  params,
}: {
  params: Promise<{ route: string }>;
}) {
  const { route: routeParam } = await params;
  const resolved = resolveRoute(routeParam);

  if (!resolved) {
    notFound();
  }

  // 301 Permanent Redirect for legacy URLs with spaces, typos, or uppercase
  if (routeParam !== resolved.canonicalSlug) {
    permanentRedirect(`/cab-service/${resolved.canonicalSlug}`);
  }

  const {
    originHub,
    destinationHub,
    origin,
    destination,
    canonicalSlug,
    facts,
    involvesKorba,
    involvesRaipur,
    activePhoneDisplay,
    activePhoneTel,
    activeWhatsapp,
  } = resolved;

  const rawFareSummary = getRouteFareSummary(
    originHub.slug,
    destinationHub.slug,
    origin,
    destination
  );
  const fareSummary = applyDisplayMarkup(rawFareSummary);

  const displayDistance = fareSummary?.distanceLabel ?? facts?.distance ?? null;
  const displayDuration = fareSummary?.durationLabel ?? facts?.duration ?? null;
  const displayHighway = fareSummary?.highwayCorridor ?? facts?.highway ?? null;

  const canonical = `${SITE_URL}/cab-service/${canonicalSlug}`;
  const relatedRoutes = getRelatedRoutes(resolved);
  const geoMeta =
    HUB_GEO_MAP[originHub.slug] ??
    HUB_GEO_MAP[destinationHub.slug] ?? {
      regionCode: "IN-CT",
      lat: "22.3595",
      lng: "82.7501",
    };

  const faqs = [
    ...(fareSummary
      ? [
          {
            question: `What is the estimated taxi fare, distance, and travel time from ${origin} to ${destination}?`,
            answer: `Estimated one-way cab fares from ${origin} to ${destination} start from ${fareSummary.startingFareFormatted} for Maruti Swift Dzire (4+1 AC Sedan), ${formatINR(
              fareSummary.faresByVehicle.ertiga.oneWay
            )} for Maruti Ertiga (6+1 AC MUV), and ${formatINR(
              fareSummary.faresByVehicle.crysta.oneWay
            )} for Toyota Innova Crysta (6+1 / 7+1 Premium SUV). Estimated round-trip fares start from ${formatINR(
              fareSummary.faresByVehicle.sedan.roundTrip
            )} (Dzire), ${formatINR(
              fareSummary.faresByVehicle.ertiga.roundTrip
            )} (Ertiga), and ${formatINR(
              fareSummary.faresByVehicle.crysta.roundTrip
            )} (Crysta). The approximate road distance is ${fareSummary.distanceLabel} (${fareSummary.highwayCorridor}), taking ${fareSummary.durationLabel}. Final fare is confirmed before dispatch; tolls, parking, state border taxes, and extra detours apply as applicable.`,
          },
        ]
      : facts
      ? [
          {
            question: `What is the approximate distance and travel time from ${origin} to ${destination} by cab?`,
            answer: `The approximate road distance from ${origin} to ${destination} is ${facts.distance} (${facts.highway}), taking ${facts.duration} by AC cab depending on traffic, route detours, and highway conditions.`,
          },
        ]
      : []),
    {
      question: `What is included and excluded in the ${origin} to ${destination} cab fare estimate?`,
      answer: `Your displayed amount covers the base estimated route distance, AC vehicle, and driver assignment. Highway FASTag tolls, airport/railway parking fees, interstate border taxes/permits (where applicable), night/waiting allowances, and extra pickup/drop detours are clarified upfront before trip confirmation.`,
    },
    {
      question: `Do you provide one-way and round-trip taxi service from ${origin} to ${destination}?`,
      answer: `Yes, we provide both single-side one-way cab drops (on eligible corridors) and multi-day round-trip or corporate packages from ${origin} to ${destination}.`,
    },
    ...(involvesKorba
      ? [
          {
            question: `Which localities in Korba, Chhattisgarh do you cover for taxi and cab pickup?`,
            answer: `Our Korba desk covers Bus Stand Road, Transport Nagar, Kosabadi, MP Nagar, Niharika, Ghantaghar, Power House Road, Rampur, Korba Railway Station, BALCO Nagar, NTPC Jamnipali, Darri, Dipka, Gevra, Kusmunda, and Katghora. Call ${KORBA_PHONE_DISPLAY}.`,
          },
        ]
      : []),
    ...(involvesRaipur
      ? [
          {
            question: `Do you provide Raipur Airport (Mana) and Raipur Railway Station cab service for ${origin} to ${destination}?`,
            answer: `Yes, we serve Swami Vivekananda Airport (Mana), Raipur Junction, Telibandha, Tatibandh, Shankar Nagar, VIP Road, AIIMS Raipur, Bhatagaon ISBT, and Nava Raipur Atal Nagar. Call ${RAIPUR_PHONE_DISPLAY}.`,
          },
        ]
      : []),
    {
      question: `Which vehicle is best for ${origin} to ${destination} travel?`,
      answer: `Maruti Swift Dzire (4+1) works well for solo travellers, couples, and small families with 2–3 bags. Maruti Ertiga (6+1) is a practical value choice for families, while Toyota Innova Crysta offers extra legroom and luggage space for long highway runs and corporate travel.`,
    },
    {
      question: `Is GST billing available for corporate or PSU travel between ${origin} and ${destination}?`,
      answer: `Yes, commercial-permit vehicles with GST invoicing are available for business and PSU bookings on prior request. Share your company billing details when confirming on WhatsApp or call ${activePhoneDisplay}.`,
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
        name: fareSummary
          ? `${origin} to ${destination} Taxi & Cab | Est. From ${fareSummary.startingFareFormatted} | ${BUSINESS_NAME}`
          : `${origin} to ${destination} Taxi & Cab Service | ${BUSINESS_NAME}`,
        description: `24/7 one-way, round-trip, and outstation taxi and cab service from ${origin} to ${destination} by ${BUSINESS_NAME}.`,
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
          cssSelector: ["h1", "main p"],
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
            name: "Cab Service",
            item: `${SITE_URL}/cab-service`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${origin} to ${destination} Taxi`,
            item: canonical,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${canonical}#localbusiness`,
        name: `${BUSINESS_NAME} - ${origin} to ${destination} Taxi & Cab Service`,
        url: canonical,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: activePhoneTel,
        email: "khaturides@gmail.com",
        priceRange: fareSummary
          ? `Est. ${fareSummary.startingFareFormatted} - ${formatINR(
              fareSummary.highFare
            )}`
          : "Est. by route & vehicle",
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
          latitude: Number(geoMeta.lat),
          longitude: Number(geoMeta.lng),
        },
        areaServed: [
          { "@type": "Place", name: `${origin}, ${originHub.state}` },
          { "@type": "Place", name: `${destination}, ${destinationHub.state}` },
          ...originHub.localities.slice(0, 6).map((loc) => ({
            "@type": "Place",
            name: loc,
          })),
          ...destinationHub.localities.slice(0, 6).map((loc) => ({
            "@type": "Place",
            name: loc,
          })),
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: `${origin} to ${destination} Taxi & Outstation Cab Service`,
        serviceType: "Taxi & Outstation Cab Service",
        url: canonical,
        provider: {
          "@id": `${canonical}#localbusiness`,
        },
        areaServed: [
          { "@type": "Place", name: `${origin}, ${originHub.state}` },
          { "@type": "Place", name: `${destination}, ${destinationHub.state}` },
          ...originHub.localities.slice(0, 6).map((loc) => ({
            "@type": "Place",
            name: loc,
          })),
          ...destinationHub.localities.slice(0, 6).map((loc) => ({
            "@type": "Place",
            name: loc,
          })),
        ],
        description: `24/7 taxi and cab service from ${origin} to ${destination}${
          displayDistance
            ? ` (${displayDistance}${
                displayDuration ? `, ${displayDuration}` : ""
              })`
            : ""
        } with upfront estimated quotes and clear toll/permit terms.`,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          ...(fareSummary
            ? {
                lowPrice: String(fareSummary.startingFare),
                highPrice: String(fareSummary.highFare),
              }
            : {}),
          availability: "https://schema.org/InStock",
          offerCount: "3",
          url: canonical,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${origin} to ${destination} Taxi & Cab Fleet`,
          itemListElement: [
            {
              "@type": "Offer",
              priceCurrency: "INR",
              ...(fareSummary
                ? { price: String(fareSummary.faresByVehicle.sedan.oneWay) }
                : {}),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Swift Dzire Taxi & Cab (${origin} to ${destination})`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "INR",
              ...(fareSummary
                ? { price: String(fareSummary.faresByVehicle.ertiga.oneWay) }
                : {}),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Maruti Ertiga 7-Seater Cab (${origin} to ${destination})`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "INR",
              ...(fareSummary
                ? { price: String(fareSummary.faresByVehicle.crysta.oneWay) }
                : {}),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Toyota Innova Crysta Cab (${origin} to ${destination})`,
              },
            },
          ],
        },
      },
      {
        "@type": "HowTo",
        "@id": `${canonical}#howto`,
        name: `How to Book ${origin} to ${destination} Taxi or Cab`,
        description: `Booking steps for 24/7 taxi and cab service from ${origin} to ${destination} with ${BUSINESS_NAME}.`,
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Share Pickup, Drop & Trip Type",
            text: `Provide pickup locality in ${origin}, drop point in ${destination}, travel date/time, and whether you need a one-way drop or round trip.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Select Suitable Cab Category",
            text: "Choose Swift Dzire, Maruti Ertiga, or Toyota Innova Crysta based on passenger count, luggage, and route.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Confirm Final Quote & Applicable Charges",
            text: `Call or WhatsApp ${activePhoneDisplay} to confirm the final quote along with applicable highway tolls, parking, or state border permits.`,
          },
        ],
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
    `${origin} to ${destination} taxi service`,
    `${origin} to ${destination} cab service`,
    `One way taxi ${origin} to ${destination}`,
    `One way cab ${origin} to ${destination}`,
    `${origin} to ${destination} round trip cab`,
    `${origin} to ${destination} outstation taxi`,
    `Estimated cab fare ${origin} to ${destination}`,
    `Swift Dzire taxi ${origin} to ${destination}`,
    `Ertiga 7-seater cab ${origin} to ${destination}`,
    `Innova Crysta cab ${origin} to ${destination}`,
    ...(involvesKorba
      ? [
          "Taxi service in Korba Chhattisgarh",
          "Cab service in Korba Bus Stand Road",
          "BALCO & NTPC Jamnipali Korba taxi",
          "Korba railway station cab booking",
        ]
      : []),
    ...(involvesRaipur
      ? [
          "Raipur Airport (Mana) taxi & cab service",
          "Raipur railway station outstation cab",
          "Telibandha & Nava Raipur Atal Nagar taxi",
        ]
      : []),
    `24x7 taxi & cab booking ${origin} to ${destination}`,
  ];

  const whatsappMessage = encodeURIComponent(
    `Hello ${BUSINESS_NAME}, I want a taxi/cab quote.\n\nFrom: ${origin}\nTo: ${destination}${
      fareSummary
        ? `\nEst. Starting Fare: ${fareSummary.startingFareFormatted} (${fareSummary.distanceLabel})`
        : ""
    }\n\nPlease share cab availability and final quote (including applicable tolls/state tax).`
  );
  const whatsappUrl = `https://wa.me/${activeWhatsapp}?text=${whatsappMessage}`;

  return (
    <>
      <Navbar />

      <FloatingContact origin={origin} destination={destination} />

      <main className="flex flex-col min-h-screen bg-slate-50 font-sans">
        {/* Unified SEO + AEO + GEO JSON-LD Script */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* Dynamic Hero Section */}
        <RouteHero initialPickup={origin} initialDrop={destination} />

        {/* TRUST BAR */}
        <div className="bg-slate-900 text-white py-6 border-b-4 border-amber-400 shadow-lg relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-x divide-white/20">
              <div className="px-2">
                <p className="text-2xl md:text-3xl font-black text-amber-400">
                  {fareSummary
                    ? `From ${fareSummary.startingFareFormatted}`
                    : "24/7"}
                </p>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wider mt-1 text-slate-300">
                  {fareSummary ? "Est. One-Way Fare" : "Taxi & Cab Dispatch"}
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
                  Upfront
                </p>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wider mt-1 text-slate-300">
                  Clear Quote Terms
                </p>
              </div>
              <div className="px-2">
                <p className="text-2xl md:text-3xl font-black text-amber-400">
                  24/7
                </p>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wider mt-1 text-slate-300">
                  Booking Support
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* LIVE STARTING FARE & VEHICLE BREAKDOWN TABLE (20% MARKUP ON ONE-WAY + ROUND-TRIP) */}
        {fareSummary && (
          <RouteStartingFareCard
            origin={origin}
            destination={destination}
            fareSummary={fareSummary}
            phoneTel={activePhoneTel}
            phoneDisplay={activePhoneDisplay}
            whatsappNumber={activeWhatsapp}
          />
        )}

        {/* ROUTE OVERVIEW */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-sm font-bold">
                <MapPin className="w-4 h-4" /> 24/7 Taxi &amp; Cab Service
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                {origin} to <span className="text-amber-500">{destination}</span>{" "}
                Taxi &amp; Cab Service
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed">
                Book dependable taxi and cab service between{" "}
                <strong>{origin}</strong> ({originHub.state}) and{" "}
                <strong>{destination}</strong> ({destinationHub.state}) with{" "}
                {BUSINESS_NAME}. Whether you need a{" "}
                <strong className="text-slate-800">One-Way Cab</strong>
                {fareSummary
                  ? ` (estimated from ${fareSummary.startingFareFormatted})`
                  : ""}
                , a <strong className="text-slate-800">Round-Trip Taxi</strong>,
                or an{" "}
                <strong className="text-slate-800">
                  Airport / Railway Transfer
                </strong>
                , we provide clean AC vehicles with upfront estimated quotes and
                clear terms on applicable tolls, parking, and state border
                taxes.
              </p>

              {(displayDistance || displayDuration) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {displayDistance && (
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                      <Navigation className="w-5 h-5 text-amber-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold uppercase text-slate-400">
                          Approx. Road Distance
                        </p>
                        <p className="text-sm font-black text-slate-900">
                          {displayDistance}
                        </p>
                      </div>
                    </div>
                  )}
                  {displayDuration && (
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                      <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                      <div>
                        <p className="text-xs font-bold uppercase text-slate-400">
                          Est. Travel Time
                        </p>
                        <p className="text-sm font-black text-slate-900">
                          {displayDuration}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <ul className="space-y-3 mt-4">
                {[
                  `One-Way & Outstation Cabs from ${origin} to ${destination}${
                    fareSummary
                      ? ` (Est. from ${fareSummary.startingFareFormatted})`
                      : ""
                  }`,
                  "Round-Trip, Corporate PSU & Multi-Day Cab Packages",
                  "Verified Highway Drivers & Clean AC Fleet",
                  "Tolls, Parking & State Tax Clearly Stated Before Dispatch",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                    <span className="font-semibold text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Route Card */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-bl-full -z-0" />
                <div className="flex items-center justify-between gap-2 mb-8 relative z-10">
                  <h2 className="text-2xl font-black text-slate-900">
                    Route Highlights
                  </h2>
                  {fareSummary && (
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">
                      Est. From {fareSummary.startingFareFormatted}
                    </span>
                  )}
                </div>

                <div className="relative border-l-4 border-dashed border-slate-200 ml-4 pl-8 space-y-10 py-2">
                  <div className="relative">
                    <div className="absolute -left-[45px] top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white shadow-lg">
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Pickup Origin ({originHub.state})
                    </p>
                    <p className="text-xl font-black text-slate-900">
                      {origin}
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-[45px] top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center shadow-lg">
                      <MapPin className="w-4 h-4 text-slate-900" />
                    </div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Drop Destination ({destinationHub.state})
                    </p>
                    <p className="text-xl font-black text-slate-900">
                      {destination}
                    </p>
                  </div>
                </div>

                {displayHighway && (
                  <p className="mt-6 text-xs font-semibold text-slate-500">
                    Preferred Highway Corridor:{" "}
                    <span className="text-slate-800">{displayHighway}</span>
                  </p>
                )}

                <div className="mt-6 p-5 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100">
                  <CarFront className="w-10 h-10 text-slate-400 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-slate-500">
                      Available AC Fleet (Est. One-Way)
                    </p>
                    <p className="text-slate-900 font-semibold">
                      {fareSummary
                        ? `Dzire (From ${fareSummary.startingFareFormatted}) | Ertiga (From ${formatINR(
                            fareSummary.faresByVehicle.ertiga.oneWay
                          )}) | Crysta (From ${formatINR(
                            fareSummary.faresByVehicle.crysta.oneWay
                          )})`
                        : "Sedan (Swift Dzire) | SUV (Ertiga / Innova Crysta)"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DETAILED TRIP OPTIONS COMPARISON */}
        <section className="bg-white py-14 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
                <RouteIcon className="w-3.5 h-3.5" /> Trip Options Guide
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                Choose the Right {origin} to {destination} Booking Type
              </h2>
              <p className="text-slate-600 mt-2 text-sm md:text-base">
                Compare single-side drops, flexible round trips, and corporate
                travel options before confirming your quote.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-slate-900 text-white text-xs font-black uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Booking Type</th>
                    <th className="px-6 py-4">Best For</th>
                    <th className="px-6 py-4">Pricing Basis</th>
                    <th className="px-6 py-4">Applicable Add-Ons</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  <tr className="hover:bg-amber-50/40">
                    <td className="px-6 py-4 font-black text-slate-900">
                      One-Way Drop Cab
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      Direct point-to-point drops, airport/station transfers &amp;
                      relocations
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {fareSummary
                        ? `Est. from ${fareSummary.startingFareFormatted} (Dzire)`
                        : "Single-side route estimate"}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-600">
                      Tolls, parking &amp; interstate tax as per actuals
                    </td>
                  </tr>
                  <tr className="hover:bg-amber-50/40">
                    <td className="px-6 py-4 font-black text-slate-900">
                      Round-Trip Outstation
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      Same-day returns, family tours &amp; multi-day itineraries
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {fareSummary
                        ? `Est. from ${formatINR(
                            fareSummary.faresByVehicle.sedan.roundTrip
                          )} (Dzire)`
                        : "Total km (min. daily km limit applies)"}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-600">
                      Driver allowance, tolls, parking &amp; night halts (if any)
                    </td>
                  </tr>
                  <tr className="hover:bg-amber-50/40">
                    <td className="px-6 py-4 font-black text-slate-900">
                      Corporate &amp; PSU Travel
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      Plant visits, audits, executive transfers &amp; GST billing
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      Custom trip or monthly attachment quote
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-600">
                      GST invoice, tolls &amp; waiting hours per agreement
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* TRANSPARENT INCLUSIONS & EXCLUSIONS (LOSS-SAFE CLARITY) */}
        <section className="bg-slate-50 py-14 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-emerald-700 font-black text-lg mb-4">
                  <CheckCircle2 className="w-5 h-5" />
                  What Is Included in Base Estimate
                </div>
                <ul className="space-y-2.5 text-sm text-slate-700 font-medium">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-600 font-black">•</span>
                    Clean, air-conditioned commercial-permit vehicle (Dzire,
                    Ertiga, or Innova Crysta)
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-600 font-black">•</span>
                    Verified highway chauffeur experienced on{" "}
                    {origin}–{destination} routes
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-600 font-black">•</span>
                    Estimated base point-to-point distance between city hubs
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-600 font-black">•</span>
                    24/7 phone and WhatsApp dispatch coordination
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-amber-700 font-black text-lg mb-4">
                  <AlertCircle className="w-5 h-5" />
                  Charged as Applicable / Actuals
                </div>
                <ul className="space-y-2.5 text-sm text-slate-700 font-medium">
                  <li className="flex items-start gap-2.5">
                    <span className="text-amber-600 font-black">•</span>
                    Highway FASTag toll charges, airport entry &amp; parking fees
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-amber-600 font-black">•</span>
                    Interstate border tax / permit fees (for cross-state trips
                    between {originHub.state} &amp; {destinationHub.state})
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-amber-600 font-black">•</span>
                    Extra km or detours beyond the agreed pickup/drop points
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-amber-600 font-black">•</span>
                    Extended waiting time or late-night driving allowances (if
                    applicable)
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-4 flex items-start gap-2.5 text-xs text-slate-500">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
              <p>
                Displayed amounts are estimated starting fares with a standard
                buffer for seasonal/fuel variations. Exact payable fare is
                confirmed on call or WhatsApp before vehicle dispatch.
              </p>
            </div>
          </div>
        </section>

        {/* HYPER-LOCAL PICKUP & DROP COVERAGE (ORIGIN + DESTINATION LOCALITIES) */}
        <section className="bg-white py-14 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3">
                <Building2 className="w-3.5 h-3.5 text-amber-500" /> Doorstep
                Locality Coverage
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                Pickup Points in {origin} &amp; Drop Points in {destination}
              </h2>
              <p className="text-slate-600 mt-2 text-sm md:text-base">
                Get taxi and cab pickup and drop across major colonies,
                industrial townships, railway stations, and airport terminals.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-lg font-black text-slate-900 mb-3">
                  Pickup Areas in {origin} ({originHub.state})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {originHub.localities.map((loc) => (
                    <span
                      key={loc}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-lg font-black text-slate-900 mb-3">
                  Drop Areas in {destination} ({destinationHub.state})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {destinationHub.localities.map((loc) => (
                    <span
                      key={loc}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-STEP BOOKING PROCESS (SYNCED WITH HowTo SCHEMA) */}
        <section className="py-14 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                How to Book {origin} to {destination} Taxi
              </h2>
              <p className="text-slate-600 mt-2 text-sm md:text-base">
                Confirm your AC cab in 3 quick steps.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center shadow-sm">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4">
                  <PhoneCall className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-black text-slate-900">
                  1. Share Route Details
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Call or WhatsApp your pickup in {origin}, drop in{" "}
                  {destination}, date, time, and passenger count.
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center shadow-sm">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4">
                  <CarFront className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-black text-slate-900">
                  2. Pick Your Vehicle
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Choose Swift Dzire, Maruti Ertiga, or Toyota Innova Crysta
                  with clear upfront terms.
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center shadow-sm">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4">
                  <CalendarCheck className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-black text-slate-900">
                  3. Confirm &amp; Travel
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Receive verified driver and vehicle details for a punctual,
                  comfortable highway ride.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* OUR FEATURES */}
        <section className="bg-slate-900 py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.1),transparent_50%)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-white">
                Why Choose Us for {origin} to {destination}?
              </h2>
              <p className="text-slate-400 mt-4 text-lg">
                Reliable taxi and cab service with clear fare estimates,
                verified drivers, and transparent add-on rules.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-amber-400/20 rounded-2xl flex items-center justify-center mb-6">
                  <CreditCard className="w-7 h-7 text-amber-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Loss-Safe Rate Clarity
                </h3>
                <p className="text-slate-400">
                  Displayed amounts are upfront route estimates; highway tolls,
                  parking, state border permits/taxes, and extra detours are
                  clearly accounted for so quotes stay fair and sustainable.
                </p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Safe &amp; Verified
                </h3>
                <p className="text-slate-400">
                  Well-maintained AC taxis and verified chauffeurs experienced
                  on Chhattisgarh and interstate highways between {origin} and{" "}
                  {destination}.
                </p>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
                <div className="w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center mb-6">
                  <Clock className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  24/7 On-Time Dispatch
                </h3>
                <p className="text-slate-400">
                  Early morning flight/train transfers or daytime outstation
                  cabs from {origin} to {destination} with dedicated phone and
                  WhatsApp coordination.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEO & AEO FAQs SECTION */}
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

            {/* CTA inside FAQ */}
            <div className="mt-12 text-center bg-amber-50 p-8 rounded-3xl border border-amber-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Ready to book your {origin} to {destination} taxi or cab?
              </h3>
              <p className="text-slate-600 mb-6">
                Call our dedicated {origin} / {destination} dispatch desk at{" "}
                <strong>{activePhoneDisplay}</strong> for an instant estimated
                quote and cab availability.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href={`tel:${activePhoneTel || PHONE}`}
                  className="bg-slate-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-slate-800 transition shadow-lg flex justify-center items-center gap-2"
                >
                  <Phone className="w-5 h-5" /> Call {activePhoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white font-bold py-4 px-8 rounded-xl hover:bg-green-700 transition shadow-lg flex justify-center items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp for Fare <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* POPULAR SEARCHES */}
        <section className="py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-6">
              <Search className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-800">
                Popular Taxi &amp; Cab Searches for {origin} to {destination}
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

        {/* RELATED ROUTES (INTERNAL LINKING FOR CRAWL DEPTH) */}
        <section className="py-12 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-900">
              Explore More Taxi &amp; Cab Routes
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Check return trips and popular outstation taxi &amp; cab
              connections from {origin}.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedRoutes.map((item) => (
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