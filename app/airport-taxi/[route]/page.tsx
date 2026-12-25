// app/airport-taxi/[route]/page.tsx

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
  CheckCircle2,
  PlaneTakeoff,
  Luggage,
  CarFront,
  Search,
  Route,
  BriefcaseBusiness,
  CalendarCheck,
  ArrowRight,
  PhoneCall,
} from "lucide-react";

/* =========================================================
   SITE CONFIGURATION
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const PHONE_DISPLAY = "+91 92441 37353";
const PHONE_E164 = "+91-9244137353";
const WHATSAPP = "919244137353";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

/* =========================================================
   20% DISPLAY FARE MARKUP (ONE-WAY ONLY — NO ROUND-TRIP)
   Applies 1.2x multiplier rounded up to nearest ₹10 across
   Metadata, JSON-LD Schema, Trust Strip, Cards & FAQs.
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
      },
      ertiga: {
        ...summary.faresByVehicle.ertiga,
        oneWay: ertigaOneWay,
      },
      crysta: {
        ...summary.faresByVehicle.crysta,
        oneWay: crystaOneWay,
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
  "bilaspur-city": "bilaspur",
  "raipur-city": "raipur",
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

function buildRouteSlug(originSlug: string, destinationSlug: string) {
  return `${originSlug}-to-${destinationSlug}`;
}

/* =========================================================
   AIRPORT MASTER DATA (5 REGIONAL & INTERSTATE AIRPORTS)
========================================================= */

const AIRPORTS = [
  {
    slug: "raipur-airport",
    name: "Swami Vivekananda Airport (Mana)",
    shortName: "Raipur Airport",
    city: "Raipur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.1804",
    lng: "81.7388",
    code: "RPR",
    context:
      "Plan your one-way pickup, drop or car rental around your scheduled flight time, terminal requirements and preferred vehicle at Swami Vivekananda Airport (Mana), Raipur.",
    pickupTip:
      "For Raipur Airport (RPR) arrivals, share your flight number, landing time and contact number so our driver coordinates smoothly at the arrival gate.",
    dropTip:
      "For Raipur Airport (RPR) departures, share your flight reporting time and exact pickup address so we schedule an on-time doorstep pickup.",
  },
  {
    slug: "bilaspur-airport",
    name: "Bilasa Devi Kevat Airport (Chakarbhata)",
    shortName: "Bilaspur Airport",
    city: "Bilaspur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.9884",
    lng: "82.1110",
    code: "PAB",
    context:
      "Arrange a point-to-point one-way cab or car rental between Bilaspur Airport (Chakarbhata) and your selected city, industrial township or district headquarters.",
    pickupTip:
      "For Bilaspur Airport (Chakarbhata) arrivals, confirm your flight schedule and exact drop address before the journey.",
    dropTip:
      "For Bilaspur Airport (Chakarbhata) departures, share your flight reporting time and pickup point for a timely transfer.",
  },
  {
    slug: "jharsuguda-airport",
    name: "Veer Surendra Sai Airport (JRG)",
    shortName: "Jharsuguda Airport",
    city: "Jharsuguda",
    state: "Odisha",
    regionCode: "IN-OR",
    lat: "21.9135",
    lng: "84.0504",
    code: "JRG",
    context:
      "Plan a direct one-way intercity airport taxi or car rental between Veer Surendra Sai Airport (Jharsuguda) and major hubs across Odisha and Chhattisgarh.",
    pickupTip:
      "Share your arrival schedule, flight number and destination address to coordinate your Jharsuguda Airport (JRG) pickup.",
    dropTip:
      "Share your departure schedule, pickup address and state-border requirements to receive a transparent one-way Jharsuguda Airport taxi quote.",
  },
  {
    slug: "ambikapur-airport",
    name: "Maa Mahamaya Airport (Darima)",
    shortName: "Ambikapur Airport",
    city: "Ambikapur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.9990",
    lng: "83.1415",
    code: "ABK",
    context:
      "Arrange a reliable one-way cab or car rental between Maa Mahamaya Airport (Darima, Ambikapur) and Surguja, Koriya, Balrampur or Jashpur.",
    pickupTip:
      "For Darima Airport arrivals, share your arrival timing and destination address in advance for smooth pickup coordination.",
    dropTip:
      "For Darima Airport departures, share your reporting time and pickup point so your cab reaches on schedule.",
  },
  {
    slug: "ranchi-airport",
    name: "Birsa Munda Airport (IXR)",
    shortName: "Ranchi Airport",
    city: "Ranchi",
    state: "Jharkhand",
    regionCode: "IN-JH",
    lat: "23.3143",
    lng: "85.3217",
    code: "IXR",
    context:
      "Plan a direct one-way interstate airport transfer or car rental between Birsa Munda Airport (Ranchi) and major cities across Jharkhand, Bihar and Chhattisgarh.",
    pickupTip:
      "For Ranchi Airport (IXR) arrivals, share your flight number, landing time and final drop city when requesting your cab.",
    dropTip:
      "For Ranchi Airport (IXR) departures, share your pickup address and flight reporting time to plan a comfortable highway transfer.",
  },
] as const;

/* =========================================================
   HUB MASTER DATA (85 VERIFIED REGIONAL & INTERSTATE HUBS)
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
  region: string;
  corridorNote: string;
  context: string;
};

const HUBS: Hub[] = [
  // Major Cities
  {
    name: "Raipur",
    slug: "raipur",
    category: "major-city",
    region: "Central Chhattisgarh",
    corridorNote: "VIP Road, Station Road, Telibandha, Tatibandh & Shankar Nagar",
    context:
      "Raipur serves as the primary commercial, medical and administrative hub for travellers across Chhattisgarh.",
  },
  {
    name: "Naya Raipur",
    slug: "naya-raipur",
    category: "major-city",
    region: "Central Chhattisgarh",
    corridorNote: "Atal Nagar, Mantralaya, IIIT, Jungle Safari & Sector Blocks",
    context:
      "Naya Raipur (Atal Nagar) is an important destination for institutional, Mantralaya, corporate and planned-city travel.",
  },
  {
    name: "Bilaspur",
    slug: "bilaspur",
    category: "major-city",
    region: "North-Central Chhattisgarh",
    corridorNote: "NH-130 Highway, High Court, Uslapur, Vyapar Vihar & Nehru Chowk",
    context:
      "Bilaspur has regular High Court, SECR railway, medical, business and intercity travel requirements connecting it with major regional hubs.",
  },
  {
    name: "Durg",
    slug: "durg",
    category: "major-city",
    region: "Central Chhattisgarh",
    corridorNote: "NH-53 Corridor, Durg Junction, Pulgaon & Padmanabhpur",
    context:
      "Durg is an important regional travel destination connected directly with the Raipur–Bhilai NH-53 corridor.",
  },
  {
    name: "Bhilai",
    slug: "bhilai",
    category: "major-city",
    region: "Central Chhattisgarh",
    corridorNote: "Supela, Civic Centre, Power House, Nehru Nagar & BSP Township",
    context:
      "Bhilai has regular Bhilai Steel Plant (BSP), corporate, educational and family travel requirements across the state.",
  },
  {
    name: "Korba",
    slug: "korba",
    category: "major-city",
    region: "North Chhattisgarh",
    corridorNote:
      "Korba–Champa–Bilaspur Highway, Bus Stand Road, Kosabadi & Transport Nagar",
    context:
      "Korba is Chhattisgarh's power and industrial capital (NTPC, BALCO, SECL) with 24/7 one-way intercity and airport transfer requirements.",
  },
  {
    name: "Raigarh",
    slug: "raigarh",
    category: "major-city",
    region: "Eastern Chhattisgarh",
    corridorNote: "NH-49 Corridor, JSPL Patrapali, Kotra Road & Raigarh Station",
    context:
      "Raigarh connects JSPL industrial, commercial and personal travel across eastern Chhattisgarh and western Odisha.",
  },
  {
    name: "Ambikapur",
    slug: "ambikapur",
    category: "major-city",
    region: "Northern Chhattisgarh",
    corridorNote: "NH-130 Katghora–Udaipur–Ambikapur Highway & Surguja Hub",
    context:
      "Ambikapur serves as the primary Surguja hub connecting northern Chhattisgarh with Raipur, Bilaspur, UP, Jharkhand and Bihar.",
  },
  {
    name: "Jagdalpur",
    slug: "jagdalpur",
    category: "major-city",
    region: "Southern Chhattisgarh",
    corridorNote: "NH-30 Keshkal Ghat Corridor & Bastar Divisional Headquarters",
    context:
      "Jagdalpur is the primary gateway for administrative, tourism and personal travel across the Bastar region.",
  },
  {
    name: "Rajnandgaon",
    slug: "rajnandgaon",
    category: "major-city",
    region: "Western Chhattisgarh",
    corridorNote: "NH-53 Mumbai–Kolkata Highway Corridor",
    context:
      "Rajnandgaon connects western Chhattisgarh with Raipur, Durg-Bhilai and Maharashtra border hubs.",
  },

  // Industrial & Transit Hubs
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
  ].map((name) => ({
    name,
    slug: slugify(name),
    category: "industrial" as const,
    region: "Chhattisgarh Industrial & Transit Belt",
    corridorNote: `${name} PSU Township, Plant Gate & Railway Transit Pickup`,
    context: `${name} is covered under our dedicated industrial, corporate PSU and railway transit cab & car rental network. Share your colony, plant gate or station pickup point while booking.`,
  })),

  // District Headquarters and Towns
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
  ].map((name) => ({
    name,
    slug: slugify(name),
    category: "district" as const,
    region: "Chhattisgarh District Network",
    corridorNote: `${name} District Headquarters, Bus Stand & Residential Pickup`,
    context: `${name} is part of our 24/7 one-way district-to-airport taxi and car rental coverage across Chhattisgarh. Share your exact pickup and drop locations to confirm vehicle availability and estimated fare.`,
  })),

  // Tourism Destinations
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
  ].map((name) => ({
    name,
    slug: slugify(name),
    category: "tourism" as const,
    region: "Chhattisgarh & Border Tourism Circuit",
    corridorNote: `${name} Resort, Temple & Sightseeing Drop/Pickup`,
    context: `${name} is covered for direct one-way airport-to-resort drops and car rentals with experienced hill and highway drivers.`,
  })),

  // Interstate Hubs (Odisha, Maharashtra, MP, Jharkhand, UP & Bihar)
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
  ].map((name) => ({
    name,
    slug: slugify(name),
    category: "interstate" as const,
    region: "Interstate Highway Network",
    corridorNote: `${name} Interstate Highway Transfer with Commercial Permit`,
    context: `${name} is included in our one-way interstate airport taxi and car rental network with commercial All-India/state-permit vehicles and transparent toll/tax details.`,
  })),
];

/* =========================================================
   ROUTE RESOLUTION
========================================================= */

type RouteInfo = {
  origin: string;
  destination: string;
  originSlug: string;
  destinationSlug: string;
  airport: (typeof AIRPORTS)[number];
  hub: Hub;
  isAirportPickup: boolean;
  canonicalSlug: string;
  reverseSlug: string;
};

function resolveRoute(route: string): RouteInfo | null {
  const parts = route.split("-to-");

  if (parts.length !== 2) {
    return null;
  }

  const firstSlug = slugify(parts[0]);
  const secondSlug = slugify(parts[1]);

  const firstAirport = AIRPORTS.find((airport) => airport.slug === firstSlug);
  const secondAirport = AIRPORTS.find((airport) => airport.slug === secondSlug);

  const firstHub = HUBS.find((hub) => hub.slug === firstSlug);
  const secondHub = HUBS.find((hub) => hub.slug === secondSlug);

  if (firstAirport && secondHub) {
    return {
      origin: firstAirport.shortName,
      destination: secondHub.name,
      originSlug: firstAirport.slug,
      destinationSlug: secondHub.slug,
      airport: firstAirport,
      hub: secondHub,
      isAirportPickup: true,
      canonicalSlug: buildRouteSlug(firstAirport.slug, secondHub.slug),
      reverseSlug: buildRouteSlug(secondHub.slug, firstAirport.slug),
    };
  }

  if (firstHub && secondAirport) {
    return {
      origin: firstHub.name,
      destination: secondAirport.shortName,
      originSlug: firstHub.slug,
      destinationSlug: secondAirport.slug,
      airport: secondAirport,
      hub: firstHub,
      isAirportPickup: false,
      canonicalSlug: buildRouteSlug(firstHub.slug, secondAirport.slug),
      reverseSlug: buildRouteSlug(secondAirport.slug, firstHub.slug),
    };
  }

  return null;
}

/* =========================================================
   STATIC PARAMS (85 hubs x 5 airports x 2 directions)
========================================================= */

export const dynamicParams = true;

export async function generateStaticParams() {
  const routes: { route: string }[] = [];

  for (const hub of HUBS) {
    for (const airport of AIRPORTS) {
      routes.push({
        route: buildRouteSlug(hub.slug, airport.slug),
      });

      routes.push({
        route: buildRouteSlug(airport.slug, hub.slug),
      });
    }
  }

  return routes;
}

/* =========================================================
   ROUTE-SPECIFIC SEO + AEO + GEO KEYWORDS (20 PHRASES)
========================================================= */

function getRouteKeywords(route: RouteInfo) {
  const { origin, destination, airport, hub, isAirportPickup } = route;

  const direction = isAirportPickup ? "airport pickup" : "airport drop";

  return [
    `${origin} to ${destination} taxi`,
    `${origin} to ${destination} one way taxi`,
    `${origin} to ${destination} cab service`,
    `${origin} to ${destination} car rental`,
    `${origin} to ${destination} one way cab fare`,
    `${origin} to ${destination} private cab`,
    `${origin} to ${destination} taxi booking`,
    `${direction} ${origin} to ${destination}`,
    `${airport.shortName} one way taxi`,
    `${airport.shortName} car rental`,
    `${airport.name} to ${hub.name} cab`,
    `${airport.code} airport taxi to ${hub.name}`,
    `${hub.name} to ${airport.shortName} one way cab`,
    `${hub.name} car rental for airport`,
    `book one way cab ${origin} to ${destination}`,
    `24x7 outstation taxi ${origin} ${destination}`,
    `pay after trip taxi ${origin} to ${destination}`,
    `direct owner cab ${origin} to ${destination}`,
    `no surge airport cab ${airport.code}`,
    `${origin} to ${destination} taxi contact number`,
  ];
}

/* =========================================================
   ROUTE-SPECIFIC PAGE COPY (ONE-WAY ONLY — NO ROUND-TRIP)
========================================================= */

function getRouteContent(
  route: RouteInfo,
  fareSummary: ReturnType<typeof getRouteFareSummary>
) {
  const { origin, destination, airport, hub, isAirportPickup } = route;

  const fareHighlight = fareSummary
    ? ` One-way taxi & car rental starts from ${fareSummary.startingFareFormatted} (Swift Dzire), ${formatINR(
        fareSummary.faresByVehicle.ertiga.oneWay
      )} (Ertiga), and ${formatINR(
        fareSummary.faresByVehicle.crysta.oneWay
      )} (Innova Crysta) across ${fareSummary.distanceLabel} (${fareSummary.durationLabel}). Tolls & state tax as applicable.`
    : "";

  const categoryGuidance: Record<HubCategory, string> = {
    "major-city": `Doorstep one-way pickup, drop & car rental across all colonies, hotels, railway stations and commercial zones in ${hub.name} (${hub.corridorNote}).`,
    industrial: `Dedicated shift-friendly one-way transfers & car rentals covering ${hub.corridorNote} with GST invoice support for corporate and PSU travellers.`,
    district: `Direct one-way highway connectivity linking ${hub.name} (${hub.region}) with ${airport.name} without waiting for connecting buses or trains.`,
    tourism: `Comfortable one-way point-to-point cab & car rental via ${hub.corridorNote}, ideal for family holidays, temple visits and weekend trips.`,
    interstate: `Verified commercial-permit one-way cabs & car rentals operating across ${hub.corridorNote} with clear state-tax and toll breakup before dispatch.`,
  };

  if (isAirportPickup) {
    return {
      eyebrow: `24/7 ${airport.code} One-Way Taxi & Car Rental`,
      h1: `${origin} to ${destination} One-Way Taxi, Cab & Car Rental`,
      intro: `Direct answer: Book a verified one-way taxi, airport cab, or car rental from ${origin} to ${destination} with ${BUSINESS_NAME}—no return-fare burden, 24/7 dispatch, and pay-after-trip clarity.${fareHighlight} ${categoryGuidance[hub.category]}`,
      routeDescription: `This one-way route connects ${airport.name} (${airport.city}, ${airport.state}) directly with ${hub.name} (${hub.region}) via ${hub.corridorNote}.`,
      planningTitle: `One-Way Arrival & Car Rental Guide: ${origin} (${airport.code})`,
      planningDescription: airport.pickupTip,
      travelTitle: `Corridor & Local Coverage: ${origin} to ${destination}`,
      travelDescription: `${hub.context} ${categoryGuidance[hub.category]}`,
      pickupLabel: `Airport Arrival (${airport.code})`,
      dropLabel: `One-Way Drop in ${destination}`,
      faq: [
        ...(fareSummary
          ? [
              {
                question: `What is the estimated one-way taxi fare, car rental rate, distance, and travel time from ${origin} to ${destination}?`,
                answer: `One-way airport taxi & car rental from ${origin} to ${destination} starts from ${fareSummary.startingFareFormatted} for Maruti Swift Dzire, ${formatINR(
                  fareSummary.faresByVehicle.ertiga.oneWay
                )} for Maruti Ertiga, and ${formatINR(
                  fareSummary.faresByVehicle.crysta.oneWay
                )} for Toyota Innova Crysta. Road distance is ${fareSummary.distanceLabel} (${fareSummary.highwayCorridor}) with an estimated travel time of ${fareSummary.durationLabel}; tolls, parking & applicable state tax are separate.`,
              },
            ]
          : []),
        {
          question: `Do I have to pay round-trip fare for a one-way cab from ${origin} to ${destination}?`,
          answer: `No. ${BUSINESS_NAME} specializes in dedicated one-way airport taxi and car rental bookings from ${origin} to ${destination}, so you only pay for your one-way transfer quote plus applicable tolls/taxes.`,
        },
        {
          question: `How can I book a one-way taxi or car rental from ${origin} to ${destination}?`,
          answer: `Call or WhatsApp ${BUSINESS_NAME} at ${PHONE_DISPLAY} with your flight number, landing time at ${airport.name}, passenger count and drop address in ${destination} for instant confirmation.`,
        },
        {
          question: `Where will the driver meet me at ${origin}?`,
          answer: `Your assigned driver coordinates via call/WhatsApp prior to landing and meets you outside the ${airport.name} arrival terminal exit gate for quick boarding.`,
        },
        {
          question: `Which cabs and rental cars are available from ${origin} to ${destination}?`,
          answer: `Choose between Maruti Swift Dzire (4-seater AC Sedan), Maruti Ertiga (6+1 MUV) or Toyota Innova Crysta (executive MUV) depending on passenger count and luggage.`,
        },
        {
          question: `Do you provide 24/7 late-night or early-morning one-way pickups from ${origin} to ${destination}?`,
          answer: `Yes, dispatch runs 24/7 for early-morning and late-night flights landing at ${airport.shortName} (${airport.code}) with verified commercial drivers.`,
        },
      ],
    };
  }

  return {
    eyebrow: `24/7 ${airport.code} One-Way Drop & Car Rental`,
    h1: `${origin} to ${destination} One-Way Taxi, Cab & Car Rental`,
    intro: `Direct answer: Book a punctual one-way airport drop taxi, cab, or car rental from ${origin} to ${destination} with ${BUSINESS_NAME}—doorstep pickup, zero return-fare lock-in, and 24/7 highway support.${fareHighlight} ${categoryGuidance[hub.category]}`,
    routeDescription: `This one-way transfer connects ${hub.name} (${hub.region}) directly with ${airport.name} (${airport.city}, ${airport.state}), covering pickups across ${hub.corridorNote}.`,
    planningTitle: `One-Way Departure & Car Rental Guide: ${destination} (${airport.code})`,
    planningDescription: airport.dropTip,
    travelTitle: `Corridor & Local Coverage: ${origin} to ${destination}`,
    travelDescription: `${hub.context} ${categoryGuidance[hub.category]}`,
    pickupLabel: `Doorstep Pickup in ${origin}`,
    dropLabel: `Airport Departure (${airport.code})`,
    faq: [
      ...(fareSummary
        ? [
            {
              question: `What is the estimated one-way cab fare, car rental price, distance, and travel time from ${origin} to ${destination}?`,
              answer: `One-way airport drop taxi & car rental from ${origin} to ${destination} starts from ${fareSummary.startingFareFormatted} for Maruti Swift Dzire, ${formatINR(
                fareSummary.faresByVehicle.ertiga.oneWay
              )} for Maruti Ertiga, and ${formatINR(
                fareSummary.faresByVehicle.crysta.oneWay
              )} for Toyota Innova Crysta. Road distance is ${fareSummary.distanceLabel} (${fareSummary.highwayCorridor}) taking ${fareSummary.durationLabel}; tolls, parking & applicable state tax are separate.`,
            },
          ]
        : []),
      {
        question: `Can I book a strictly one-way airport drop cab from ${origin} to ${destination}?`,
        answer: `Yes. ${BUSINESS_NAME} offers dedicated one-way airport taxi and car rental transfers from ${origin} to ${airport.name}. Call ${PHONE_DISPLAY}.`,
      },
      {
        question: `How much in advance should I schedule my ${origin} to ${destination} one-way taxi?`,
        answer: `Booking 4–6 hours before departure (or the previous evening for early-morning flights) ensures timely doorstep pickup across ${hub.corridorNote} with comfortable check-in buffer.`,
      },
      {
        question: `Which rental car is best for ${origin} to ${destination} airport transfer?`,
        answer: `Maruti Swift Dzire suits 1–4 passengers with 2–3 bags, while Maruti Ertiga and Toyota Innova Crysta provide extra legroom and boot space for groups and long-haul luggage.`,
      },
      {
        question: `Is GST billing available for corporate one-way bookings from ${origin} to ${destination}?`,
        answer: `Yes, GST invoices are available for corporate, PSU and business travellers booking one-way cabs between ${hub.name} and ${airport.shortName}.`,
      },
      {
        question: `How is the one-way taxi fare calculated from ${origin} to ${destination}?`,
        answer: `Fares depend on vehicle class (Sedan/SUV/Innova), exact pickup address in ${origin}, highway tolls and any applicable interstate permit for ${airport.state}.`,
      },
    ],
  };
}

/* =========================================================
   DYNAMIC RELATED ROUTES (INTERNAL LINKING & CRAWL DEPTH)
========================================================= */

function getRelatedRoutes(route: RouteInfo) {
  const { airport, hub, isAirportPickup, reverseSlug } = route;

  const links: { name: string; href: string }[] = [
    {
      name: isAirportPickup
        ? `${hub.name} to ${airport.shortName} One-Way Taxi`
        : `${airport.shortName} to ${hub.name} One-Way Taxi`,
      href: `/airport-taxi/${reverseSlug}`,
    },
  ];

  const alternateAirport =
    AIRPORTS.find((a) => a.slug !== airport.slug) ?? AIRPORTS[0];
  links.push({
    name: isAirportPickup
      ? `${alternateAirport.shortName} to ${hub.name} Cab & Car Rental`
      : `${hub.name} to ${alternateAirport.shortName} Cab & Car Rental`,
    href: `/airport-taxi/${
      isAirportPickup
        ? buildRouteSlug(alternateAirport.slug, hub.slug)
        : buildRouteSlug(hub.slug, alternateAirport.slug)
    }`,
  });

  const currentIndex = HUBS.findIndex((h) => h.slug === hub.slug);
  const sameCategoryHubs = HUBS.filter(
    (h) => h.slug !== hub.slug && h.category === hub.category
  );
  const otherHubs = HUBS.filter(
    (h) => h.slug !== hub.slug && h.category !== hub.category
  );

  const pool = [...sameCategoryHubs, ...otherHubs];
  const offset = currentIndex >= 0 ? (currentIndex * 3) % pool.length : 0;

  for (let i = 0; i < 4 && i < pool.length; i++) {
    const targetHub = pool[(offset + i) % pool.length];
    const slug = isAirportPickup
      ? buildRouteSlug(airport.slug, targetHub.slug)
      : buildRouteSlug(targetHub.slug, airport.slug);

    links.push({
      name: isAirportPickup
        ? `${airport.shortName} to ${targetHub.name} One-Way Taxi`
        : `${targetHub.name} to ${airport.shortName} One-Way Taxi`,
      href: `/airport-taxi/${slug}`,
    });
  }

  return links;
}

/* =========================================================
   METADATA (SEO + AEO + GEO — ONE-WAY ONLY)
========================================================= */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ route: string }>;
}): Promise<Metadata> {
  const { route: routeParam } = await params;
  const route = resolveRoute(routeParam);

  if (!route) {
    return {
      title: "One-Way Airport Taxi & Car Rental",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const rawFareSummary = getRouteFareSummary(
    route.originSlug,
    route.destinationSlug,
    route.origin,
    route.destination
  );
  const fareSummary = applyDisplayMarkup(rawFareSummary);
  const content = getRouteContent(route, fareSummary);
  const keywords = getRouteKeywords(route);
  const { origin, destination, airport, hub } = route;

  const title = fareSummary
    ? `${origin} to ${destination} One-Way Taxi & Car Rental (From ${fareSummary.startingFareFormatted}) | 24/7 Cab`
    : `${origin} to ${destination} One-Way Taxi, Cab & Car Rental | 24/7 Service`;
  const fullTitle = `${title} | ${BUSINESS_NAME}`;

  const description = fareSummary
    ? `Book ${origin} to ${destination} one-way taxi, cab & car rental. Est. one-way from ${fareSummary.startingFareFormatted} (Dzire), ${formatINR(
        fareSummary.faresByVehicle.ertiga.oneWay
      )} (Ertiga) & ${formatINR(
        fareSummary.faresByVehicle.crysta.oneWay
      )} (Crysta). ${fareSummary.distanceLabel} (${fareSummary.durationLabel}). Call ${PHONE_DISPLAY}.`
    : `Book ${origin} to ${destination} one-way airport taxi, cab & car rental with 24/7 dispatch. Direct owner support, no return-fare lock-in. Call ${PHONE_DISPLAY}.`;

  const canonical = `${SITE_URL}/airport-taxi/${route.canonicalSlug}`;

  return {
    title,
    description,
    keywords,
    category: "Taxi & Car Rental",

    alternates: {
      canonical,
      languages: {
        "en-IN": canonical,
      },
    },

    other: {
      "geo.region": airport.regionCode,
      "geo.placename": `${airport.city}, ${hub.name}, ${airport.state}`,
      "geo.position": `${airport.lat};${airport.lng}`,
      ICBM: `${airport.lat}, ${airport.lng}`,
      "ai:entity": `${BUSINESS_NAME} — One-Way Airport Taxi & Car Rental`,
      "ai:corridor": `${origin} to ${destination} (${airport.code})`,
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
          alt: `${content.h1} - ${BUSINESS_NAME}`,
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
   MAIN PAGE
========================================================= */

export default async function AirportRoutePage({
  params,
}: {
  params: Promise<{ route: string }>;
}) {
  const { route: routeParam } = await params;
  const route = resolveRoute(routeParam);

  if (!route) {
    notFound();
  }

  if (routeParam !== route.canonicalSlug) {
    permanentRedirect(`/airport-taxi/${route.canonicalSlug}`);
  }

  const {
    origin,
    destination,
    originSlug,
    destinationSlug,
    airport,
    hub,
    isAirportPickup,
  } = route;

  const rawFareSummary = getRouteFareSummary(
    originSlug,
    destinationSlug,
    origin,
    destination
  );
  const fareSummary = applyDisplayMarkup(rawFareSummary);
  const content = getRouteContent(route, fareSummary);
  const seoKeywords = getRouteKeywords(route);
  const relatedRoutes = getRelatedRoutes(route);

  const canonical = `${SITE_URL}/airport-taxi/${route.canonicalSlug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `${content.h1} | ${BUSINESS_NAME}`,
        description: content.intro,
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
            name: "Airport Taxi",
            item: `${SITE_URL}/airport-taxi`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: content.h1,
            item: canonical,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency", "TaxiService"],
        "@id": `${canonical}#localbusiness`,
        name: `${BUSINESS_NAME} - ${origin} to ${destination} One-Way Taxi & Car Rental`,
        url: canonical,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: PHONE_E164,
        email: "khaturides@gmail.com",
        priceRange: fareSummary
          ? `One-Way ${fareSummary.startingFareFormatted} - ${formatINR(
              fareSummary.highFare
            )}`
          : "One-Way by route & vehicle",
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
          streetAddress: "Transport Nagar / Bus Stand Road",
          addressLocality: "Korba",
          addressRegion: "Chhattisgarh",
          postalCode: "495684",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: Number(airport.lat),
          longitude: Number(airport.lng),
        },
        areaServed: [
          {
            "@type": "Airport",
            name: airport.name,
            iataCode: airport.code,
          },
          {
            "@type": "City",
            name: hub.name,
          },
          {
            "@type": "AdministrativeArea",
            name: hub.region,
          },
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
        name: content.h1,
        serviceType: isAirportPickup
          ? "One-Way Airport Pickup Taxi & Car Rental"
          : "One-Way Airport Drop Taxi & Car Rental",
        description: content.intro,
        url: canonical,
        provider: {
          "@id": `${canonical}#localbusiness`,
        },
        areaServed: [
          {
            "@type": "Airport",
            name: airport.name,
            iataCode: airport.code,
          },
          { "@type": "Place", name: origin },
          { "@type": "Place", name: destination },
          { "@type": "Place", name: hub.region },
        ],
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
          name: `${origin} to ${destination} One-Way Cab & Car Rental Options`,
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
                name: `Maruti Swift Dzire One-Way AC Sedan (${origin} to ${destination})`,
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
                name: `Maruti Ertiga One-Way 7-Seater Car Rental (${origin} to ${destination})`,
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
                name: `Toyota Innova Crysta One-Way Cab Rental (${origin} to ${destination})`,
              },
            },
          ],
        },
      },
      {
        "@type": "HowTo",
        "@id": `${canonical}#howto`,
        name: `How to Book ${origin} to ${destination} One-Way Taxi & Car Rental`,
        description: `Step-by-step guide to book a 24/7 one-way cab or rental car between ${origin} and ${destination} with ${BUSINESS_NAME}.`,
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Confirm Travel Date & Flight Schedule",
            text: `Confirm your travel date, preferred pickup time and ${airport.shortName} (${airport.code}) flight schedule.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Share Pickup & Drop Address",
            text: `Provide complete doorstep pickup and drop locations across ${origin} and ${destination} (${hub.corridorNote}).`,
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Select One-Way Sedan or Rental SUV",
            text: "Choose Maruti Swift Dzire (4-seater), Maruti Ertiga (7-seater) or Toyota Innova Crysta based on passengers and luggage.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Receive Driver & Cab Details",
            text: `Call or WhatsApp ${PHONE_DISPLAY} to confirm your one-way fare quote and receive driver details before pickup.`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: content.faq.map((item) => ({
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

  const whatsappMessage = encodeURIComponent(
    `Hello Khatu Rides Travels Co., I want to book a ONE-WAY taxi / car rental.\n\nFrom: ${origin}\nTo: ${destination}\nAirport: ${airport.name}\nService Type: ${
      isAirportPickup ? "One-Way Airport Pickup" : "One-Way Airport Drop"
    }${
      fareSummary
        ? `\nEst. One-Way Fare: ${fareSummary.startingFareFormatted} (${fareSummary.distanceLabel})`
        : ""
    }\n\nPlease share vehicle availability and one-way fare details.`
  );

  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${whatsappMessage}`;

  return (
    <>
      <Navbar />

      <FloatingContact origin={origin} destination={destination} />

      <main className="min-h-screen bg-slate-50 font-sans text-slate-800">
        {/* =================================================
            UNIFIED JSON-LD (@graph)
        ================================================= */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* =================================================
            ROUTE HERO
        ================================================= */}

        <RouteHero initialPickup={origin} initialDrop={destination} />

        {/* =================================================
            TRUST STRIP
        ================================================= */}

        <section className="relative z-10 border-b-4 border-amber-400 bg-[#071a3a] py-5 text-white shadow-lg">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 md:grid-cols-4 md:divide-x md:divide-white/15">
            {[
              {
                icon: PlaneTakeoff,
                title: "One-Way Airport Taxi",
                description: fareSummary
                  ? `One-way from ${fareSummary.startingFareFormatted}`
                  : "Pickup & Drop Cabs",
              },
              {
                icon: Clock,
                title: "24/7 Dispatch",
                description: fareSummary
                  ? `${fareSummary.distanceLabel} • ${fareSummary.durationLabel}`
                  : "Day & Night Cabs",
              },
              {
                icon: Luggage,
                title: "Car Rental Fleet",
                description: "Dzire, Ertiga & Innova",
              },
              {
                icon: MapPin,
                title: "No Return Lock-In",
                description: "Tolls & State Tax as Applicable",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 px-2 md:justify-center"
                >
                  <Icon className="h-7 w-7 shrink-0 text-amber-400" />

                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-white sm:text-xs">
                      {item.title}
                    </p>

                    <p className="mt-1 text-[9px] text-slate-300 sm:text-[10px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* =================================================
            LIVE ONE-WAY FARE & VEHICLE BREAKDOWN TABLE
        ================================================= */}

        {fareSummary && (
          <RouteStartingFareCard
            origin={origin}
            destination={destination}
            fareSummary={fareSummary}
            phoneTel={PHONE}
            phoneDisplay={PHONE_DISPLAY}
            whatsappNumber={WHATSAPP}
          />
        )}

        {/* =================================================
            ROUTE INTRODUCTION (AEO + GEO ANSWER-FIRST)
        ================================================= */}

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-black text-blue-800">
                <PlaneTakeoff className="h-4 w-4" />
                {content.eyebrow}
              </div>

              <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                {content.h1.split(origin)[0]}
                <span className="text-[#063b8f]">{origin}</span>
                {content.h1.split(origin).slice(1).join(origin)}
              </h1>

              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                {content.intro}
              </p>

              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-blue-700" />

                  <div>
                    <h2 className="font-black text-slate-900">
                      One-Way Route &amp; Highway Coverage
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {content.routeDescription}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${PHONE}`}
                  className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[#063b8f] px-5 text-sm font-black text-white shadow-lg transition hover:bg-[#052f72]"
                >
                  <PhoneCall className="h-5 w-5" />
                  Call for One-Way Cab
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[#16a34a] px-5 text-sm font-black text-white shadow-lg transition hover:bg-green-700"
                >
                  WhatsApp Car Rental Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* =================================================
                PREMIUM ONE-WAY ROUTE CARD
            ================================================= */}

            <div className="relative">
              <div className="absolute -inset-4 rounded-[35px] bg-gradient-to-br from-blue-100 via-white to-amber-100 blur-xl" />

              <div className="relative overflow-hidden rounded-[28px] border border-slate-100 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#fff5d6] px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-amber-800">
                    {fareSummary
                      ? `One-Way From ${fareSummary.startingFareFormatted}`
                      : "One-Way Journey"}
                  </span>

                  <PlaneTakeoff className="h-7 w-7 text-[#063b8f]" />
                </div>

                <h2 className="mt-6 text-2xl font-black text-slate-950">
                  One-Way Trip Itinerary
                </h2>

                <div className="relative ml-4 mt-9 space-y-12 border-l-2 border-dashed border-slate-200 py-2 pl-8">
                  <div className="relative">
                    <div className="absolute -left-[45px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#071a3a] text-white shadow-lg">
                      {isAirportPickup ? (
                        <PlaneTakeoff className="h-4 w-4 text-amber-400" />
                      ) : (
                        <MapPin className="h-4 w-4 text-amber-400" />
                      )}
                    </div>

                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {content.pickupLabel}
                    </p>

                    <p className="mt-1 text-xl font-black text-slate-950">
                      {origin}
                    </p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-[45px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-lg">
                      {isAirportPickup ? (
                        <MapPin className="h-4 w-4" />
                      ) : (
                        <PlaneTakeoff className="h-4 w-4" />
                      )}
                    </div>

                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {content.dropLabel}
                    </p>

                    <p className="mt-1 text-xl font-black text-slate-950">
                      {destination}
                    </p>
                  </div>
                </div>

                <div className="mt-9 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                  <div className="flex items-center gap-3">
                    <Luggage className="h-9 w-9 shrink-0 text-blue-700" />

                    <div>
                      <p className="text-sm font-black text-slate-900">
                        {fareSummary
                          ? `${fareSummary.distanceLabel} • ${fareSummary.durationLabel} • Dedicated One-Way Drop`
                          : "Choose a Suitable Rental Car"}
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        Share passenger and luggage details for a one-way sedan
                        or SUV rental.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            ROUTE-SPECIFIC TRAVEL PLANNING
        ================================================= */}

        <section className="border-y border-slate-200 bg-white py-14 lg:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="rounded-[25px] border border-slate-100 bg-slate-50 p-7 sm:p-9">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-800">
                <CalendarCheck className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-black text-slate-950">
                {content.planningTitle}
              </h2>

              <p className="mt-4 leading-8 text-slate-600">
                {content.planningDescription}
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Confirm your travel date and preferred one-way pickup time.",
                  "Share complete doorstep pickup and drop addresses.",
                  "Mention passenger count, flight number and luggage.",
                  "Confirm the one-way fare and toll terms before dispatch.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium leading-6 text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[25px] bg-[#071a3a] p-7 text-white shadow-xl sm:p-9">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400">
                <Route className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-black">{content.travelTitle}</h2>

              <p className="mt-4 leading-8 text-slate-300">
                {content.travelDescription}
              </p>

              <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-black uppercase tracking-wider text-amber-400">
                  One-Way Booking Terms
                </p>

                <p className="mt-3 text-sm leading-7 text-slate-200">
                  Quotes are structured for one-way airport taxi and car rental
                  transfers based on confirmed pickup points, vehicle class,
                  highway tolls and state permits.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            VEHICLE OPTIONS (ONE-WAY FARE ONLY)
        ================================================= */}

        <section className="bg-slate-50 py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">
                One-Way Cab &amp; Car Rental Fleet
              </span>

              <h2 className="mt-3 text-3xl font-black text-slate-950">
                Choose Your One-Way Airport Taxi or Rental Car
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Select a sedan or MUV for your one-way airport transfer. Live
                availability is confirmed at booking.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  name: "Maruti Dzire",
                  type: "One-Way Sedan",
                  passengers: "Up to 4 passengers",
                  luggage: "Standard luggage",
                  image: "/dezire.png",
                  oneWayFare: fareSummary?.faresByVehicle.sedan.oneWay,
                },
                {
                  name: "Maruti Ertiga",
                  type: "One-Way 6+1 Rental",
                  passengers: "Family and group travel",
                  luggage: "Additional luggage space",
                  image: "/ertiga.png",
                  oneWayFare: fareSummary?.faresByVehicle.ertiga.oneWay,
                },
                {
                  name: "Toyota Innova / Crysta",
                  type: "Executive Car Rental",
                  passengers: "Group and corporate travel",
                  luggage: "Spacious cabin",
                  image: "/crysta.png",
                  oneWayFare: fareSummary?.faresByVehicle.crysta.oneWay,
                },
              ].map((vehicle) => (
                <div
                  key={vehicle.name}
                  className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-44 items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-5">
                    <img
                      src={vehicle.image}
                      alt={`${vehicle.name} one-way taxi and car rental for ${origin} to ${destination}`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-blue-800">
                        {vehicle.type}
                      </span>
                      {vehicle.oneWayFare && (
                        <span className="text-sm font-black text-[#063b8f]">
                          One-Way @ {formatINR(vehicle.oneWayFare)}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-xl font-black text-slate-950">
                      {vehicle.name}
                    </h3>

                    <div className="mt-4 space-y-2 text-sm text-slate-600">
                      <p className="flex items-center gap-2">
                        <CarFront className="h-4 w-4 text-blue-700" />
                        {vehicle.passengers}
                      </p>

                      <p className="flex items-center gap-2">
                        <Luggage className="h-4 w-4 text-blue-700" />
                        {vehicle.luggage}
                      </p>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 flex min-h-11 items-center justify-center rounded-xl bg-[#071a3a] px-4 text-xs font-black text-white transition hover:bg-[#063b8f]"
                    >
                      Book One-Way {vehicle.name}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            WHY CHOOSE KHATU RIDES
        ================================================= */}

        <section className="relative overflow-hidden bg-[#071a3a] py-14 text-white lg:py-20">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-black uppercase tracking-[0.18em] text-amber-400">
                Khatu Rides Travels Co.
              </span>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Why Travellers Choose Our One-Way Taxi &amp; Car Rental
              </h2>

              <p className="mt-4 leading-7 text-slate-300">
                Direct dispatch, transparent one-way pricing and verified
                commercial vehicles across Chhattisgarh, Odisha, Jharkhand and
                neighbouring corridors.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  icon: ShieldCheck,
                  title: "Direct Owner Dispatch",
                  description:
                    "Clear one-way taxi and car rental coordination with verified drivers and upfront communication before pickup.",
                },
                {
                  icon: Clock,
                  title: "Flight-Synced Punctuality",
                  description:
                    "24/7 scheduling aligned with arrival and departure timings so you never miss check-in or wait at terminals.",
                },
                {
                  icon: BriefcaseBusiness,
                  title: "Corporate & Family Ready",
                  description:
                    "Clean AC sedans and MUVs suited for solo flyers, families, PSU transfers and interstate business trips.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-[22px] border border-white/10 bg-white/[0.055] p-7 transition hover:-translate-y-1 hover:bg-white/[0.09]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="mt-6 text-xl font-black">{item.title}</h3>

                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================
            ROUTE FAQs (AEO FEATURED SNIPPETS)
        ================================================= */}

        <section className="border-b border-slate-100 bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <span className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">
                One-Way Taxi &amp; Rental FAQs
              </span>

              <h2 className="mt-3 text-3xl font-black text-slate-950">
                Answers for {origin} to {destination} Cab Booking
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Quick answers on one-way fares, vehicle options, flight timing
                and interstate permits.
              </p>
            </div>

            <div className="space-y-4">
              {content.faq.map((item, index) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition open:bg-white open:shadow-md sm:p-6"
                >
                  <summary className="flex cursor-pointer list-none items-start gap-3 text-base font-black text-slate-900">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-xs font-black text-blue-800">
                      {index + 1}
                    </span>

                    <span className="flex-1 pt-1">{item.question}</span>

                    <span className="text-xl text-blue-700 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="ml-10 mt-4 text-sm leading-7 text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            RELATED SEARCH KEYWORDS
        ================================================= */}

        <section className="bg-slate-50 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                <Search className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-lg font-black text-slate-950">
                  High-Intent Taxi, Cab &amp; Car Rental Searches
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Search terms mapped to this one-way airport transfer corridor.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {seoKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-900"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            RELATED ROUTES (DYNAMIC INTERNAL LINKS)
        ================================================= */}

        <section className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-950">
              More One-Way Airport Taxi &amp; Car Rental Routes
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Explore reverse and nearby one-way airport corridors operated by{" "}
              {BUSINESS_NAME}.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedRoutes.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <span className="text-sm font-bold text-slate-800">
                    {item.name}
                  </span>

                  <ArrowRight className="h-4 w-4 text-blue-700 transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            FINAL CTA
        ================================================= */}

        <section className="bg-gradient-to-r from-[#071a3a] to-[#063b8f] px-4 py-14 text-center text-white sm:px-6 lg:py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-black sm:text-4xl">
              Book One-Way {origin} to {destination} Taxi &amp; Car Rental
            </h2>

            <p className="mt-4 leading-7 text-blue-100">
              Share your travel date, pickup address and vehicle preference.
              Contact {BUSINESS_NAME} for live one-way availability and instant
              dispatch.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${PHONE}`}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 text-sm font-black text-slate-950 shadow-xl transition hover:bg-amber-300"
              >
                <PhoneCall className="h-5 w-5" />
                Call {PHONE_DISPLAY}
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 text-sm font-black text-white transition hover:bg-white/20"
              >
                WhatsApp One-Way Quote
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}