// app/cabs/jagdalpur/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Car,
  ChevronRight,
  Clock3,
  Compass,
  Factory,
  IndianRupee,
  MapPin,
  Phone,
  Plane,
  Plus,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  TrainFront,
  WalletCards,
  Zap,
} from "lucide-react";

import Navbar from "@/components/landing/Navbar";
import FareCalculator from "@/components/FareCalculator";
import TrackedWhatsAppButton from "@/components/TrackedWhatsAppButton";
import TrackedCallButton from "@/components/TrackedCallButton";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import Footer from "@/components/Footer";
import { VEHICLES as ENGINE_VEHICLES } from "@/lib/fareCalculator"; // <-- Yahan apni central fare engine file ka exact path rakhein
import { getRouteFareSummary } from "@/lib/routeFareHelper";

/* =========================================================
   SITE & JAGDALPUR HUB CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/cabs/jagdalpur`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";

// Raipur & South CG Hub Desk handles Jagdalpur, Bastar, Raipur, Durg-Bhilai & Dhamtari
const JAGDALPUR_DESK_PHONE = "9244137353";
const JAGDALPUR_DESK_DISPLAY = "+91 92441 37353";
const KORBA_PHONE = "9893694232";
const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const WHATSAPP = "919244137353";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const SEDAN_RATE = ENGINE_VEHICLES.sedan.oneWayB2CRate;
const ERTIGA_RATE = ENGINE_VEHICLES.ertiga.oneWayB2CRate;
const CRYSTA_RATE = ENGINE_VEHICLES.crysta.oneWayB2CRate;

// Live Central Fare Engine Computation for Top Jagdalpur Corridors
const FARE_JAGDALPUR_RAIPUR = getRouteFareSummary(
  "jagdalpur",
  "raipur",
  "Jagdalpur",
  "Raipur"
);
const FARE_JAGDALPUR_BILASPUR = getRouteFareSummary(
  "jagdalpur",
  "bilaspur",
  "Jagdalpur",
  "Bilaspur"
);
const FARE_JAGDALPUR_KORBA = getRouteFareSummary(
  "jagdalpur",
  "korba",
  "Jagdalpur",
  "Korba"
);

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Namaste Khatu Rides Travels Co., mujhe Jagdalpur se taxi book karni hai. Please pickup, destination, vehicle availability aur fare details share karein.";

/* =========================================================
   WHATSAPP ICON
========================================================= */

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 3.25C9.04 3.25 3.4 8.89 3.4 15.85c0 2.22.58 4.31 1.69 6.14L3.25 28.75l6.94-1.8a12.5 12.5 0 0 0 5.81 1.43h.01c6.95 0 12.59-5.64 12.59-12.6C28.6 8.89 22.96 3.25 16 3.25Z"
        fill="currentColor"
      />
      <path
        d="M11.05 9.85c.25-.28.53-.3.77-.3.2 0 .42 0 .61.01.2.01.46-.08.72.47.26.56.9 2.19.98 2.35.08.16.13.35.02.56-.1.2-.15.35-.3.54-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.07 1.3 2.37 1.45.3.15.48.13.66-.08.18-.2.76-.89.96-1.2.2-.31.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.23.57.36.08.13.08.77-.18 1.5-.25.72-1.47 1.38-2.03 1.46-.52.08-1.18.12-1.9-.12-.44-.15-1-.32-1.72-.64-3.03-1.3-5-4.33-5.15-4.53-.15-.2-1.23-1.64-1.23-3.13 0-1.48.77-2.2 1.05-2.5Z"
        fill="white"
      />
    </svg>
  );
}

/* =========================================================
   MAJOR CHHATTISGARH & BASTAR HUBS CONNECTED FROM JAGDALPUR
========================================================= */

const MAJOR_HUBS = [
  {
    name: "Raipur & Mana Airport",
    slug: "raipur",
    distance: FARE_JAGDALPUR_RAIPUR
      ? `${FARE_JAGDALPUR_RAIPUR.distanceLabel} • ${FARE_JAGDALPUR_RAIPUR.durationLabel}`
      : "~295 - 305 km • ~6 - 6.5 hrs",
    startingFare: FARE_JAGDALPUR_RAIPUR?.startingFareFormatted ?? null,
    highway: "via NH-30 (Kondagaon, Kanker & Dhamtari)",
    region: "Capital & Airport Corridor",
    routeHref: "/cab-service/jagdalpur-to-raipur",
    description:
      "Most booked Jagdalpur to Raipur & Swami Vivekananda Airport (Mana) one-way cab with zero return fare for flights, AIIMS visits, Mantralaya & business travel.",
    subHubs: [
      { label: "Raipur Taxi", href: "/taxi-service-in-raipur" },
      { label: "Naya Raipur", href: "/taxi-service-in-naya-raipur" },
      { label: "Dhamtari", href: "/taxi-service-in-dhamtari" },
      { label: "Kanker", href: "/taxi-service-in-kanker" },
      { label: "Kondagaon", href: "/taxi-service-in-kondagaon" },
    ],
  },
  {
    name: "Chitrakote Waterfall",
    slug: "chitrakote",
    distance: "~38 - 40 km • ~50 mins",
    startingFare: null,
    highway: "via Lohandiguda Road",
    region: "Niagara of India • Bastar Tour",
    routeHref: "/tourist-taxi/jagdalpur-to-chitrakote",
    description:
      "Half-day & full-day sightseeing cabs from Jagdalpur to Chitrakote Waterfall, sunset point, boat ride ghat, and Mendri Ghoomar.",
    subHubs: [
      { label: "Chitrakote Cab", href: "/taxi-service-in-chitrakote" },
      { label: "Bastar Tour", href: "/taxi-service-in-bastar" },
      {
        label: "Bastar Package",
        href: "/tour-packages/raipur-to-jagdalpur-bastar-tour",
      },
    ],
  },
  {
    name: "Tirathgarh & Kanger Valley",
    slug: "tirathgarh",
    distance: "~35 - 42 km • ~1 hr",
    startingFare: null,
    highway: "via Darbha & Kanger National Park",
    region: "Waterfall & Cave Circuit",
    routeHref: "/tourist-taxi/jagdalpur-to-tirathgarh",
    description:
      "Private family & group cabs from Jagdalpur to Tirathgarh Waterfall, Kotumsar & Kailash Caves, and Kanger Valley National Park.",
    subHubs: [
      { label: "Tirathgarh Taxi", href: "/taxi-service-in-tirathgarh" },
      { label: "Bastar Sightseeing", href: "/taxi-service-in-bastar" },
    ],
  },
  {
    name: "Dantewada & Kirandul",
    slug: "dantewada",
    distance: "~85 - 125 km • ~2 - 3 hrs",
    startingFare: null,
    highway: "via Geedam Road (NH-63)",
    region: "Shaktipeeth & NMDC Bailadila",
    routeHref: "/cab-service/jagdalpur-to-dantewada",
    description:
      "Darshan & corporate cabs from Jagdalpur to Maa Danteshwari Shaktipeeth (Dantewada), Geedam, Bacheli & NMDC Bailadila Kirandul.",
    subHubs: [
      { label: "Dantewada", href: "/taxi-service-in-dantewada" },
      { label: "Sukma", href: "/taxi-service-in-sukma" },
      { label: "Bijapur", href: "/taxi-service-in-bijapur" },
    ],
  },
  {
    name: "Kondagaon, Kanker & Narayanpur",
    slug: "kondagaon",
    distance: "~70 - 165 km • ~1.5 - 3.5 hrs",
    startingFare: null,
    highway: "via Keshkal Ghat NH-30",
    region: "North Bastar Districts",
    routeHref: "/cab-service/jagdalpur-to-kondagaon",
    description:
      "Reliable point-to-point cabs from Jagdalpur to Kondagaon bell-metal hub, Keshkal Valley, Kanker & Narayanpur.",
    subHubs: [
      { label: "Kondagaon", href: "/taxi-service-in-kondagaon" },
      { label: "Kanker", href: "/taxi-service-in-kanker" },
      { label: "Narayanpur", href: "/taxi-service-in-narayanpur" },
    ],
  },
  {
    name: "Durg & Bhilai",
    slug: "bhilai",
    distance: "~325 - 335 km • ~6.5 - 7 hrs",
    startingFare: null,
    highway: "via Dhamtari, Abhanpur & NH-53",
    region: "Twin-City Steel Corridor",
    routeHref: "/cab-service/jagdalpur-to-bhilai",
    description:
      "Direct Jagdalpur to Bhilai & Durg one-way and round-trip AC cabs for Bhilai Steel Plant (BSP), IIT Bhilai, Durg Junction & family travel.",
    subHubs: [
      { label: "Bhilai Taxi", href: "/taxi-service-in-bhilai" },
      { label: "Durg Taxi", href: "/taxi-service-in-durg" },
      { label: "Rajnandgaon", href: "/taxi-service-in-rajnandgaon" },
    ],
  },
  {
    name: "Bilaspur & High Court",
    slug: "bilaspur",
    distance: FARE_JAGDALPUR_BILASPUR
      ? `${FARE_JAGDALPUR_BILASPUR.distanceLabel} • ${FARE_JAGDALPUR_BILASPUR.durationLabel}`
      : "~415 km • ~8 - 8.5 hrs",
    startingFare: FARE_JAGDALPUR_BILASPUR?.startingFareFormatted ?? null,
    highway: "via Raipur & NH-130",
    region: "Judicial & Railway Hub",
    routeHref: "/cab-service/jagdalpur-to-bilaspur",
    description:
      "Long-distance AC sedans & Innova Crysta cabs from Jagdalpur to Bilaspur Junction, Uslapur & Chhattisgarh High Court (Bodri).",
    subHubs: [
      { label: "Bilaspur Taxi", href: "/taxi-service-in-bilaspur" },
      { label: "Uslapur", href: "/taxi-service-in-uslapur" },
    ],
  },
  {
    name: "Korba & Power Belt",
    slug: "korba",
    distance: FARE_JAGDALPUR_KORBA
      ? `${FARE_JAGDALPUR_KORBA.distanceLabel} • ${FARE_JAGDALPUR_KORBA.durationLabel}`
      : "~495 km • ~9.5 - 10 hrs",
    startingFare: FARE_JAGDALPUR_KORBA?.startingFareFormatted ?? null,
    highway: "via Raipur & Bilaspur NH-130",
    region: "Power & Coal Capital of CG",
    routeHref: "/cab-service/jagdalpur-to-korba",
    description:
      "Comfortable overnight & daytime highway cabs from Jagdalpur & NMDC Nagarnar to Korba, NTPC Jamnipali, BALCO & SECL.",
    subHubs: [
      { label: "Korba Taxi", href: "/taxi-service-in-korba" },
      { label: "BALCO", href: "/taxi-service-in-balco" },
      { label: "Dipka", href: "/taxi-service-in-dipka" },
    ],
  },
  {
    name: "NMDC Nagarnar & Odisha Border",
    slug: "nagarnar",
    distance: "~18 - 95 km • ~30 mins - 2 hrs",
    startingFare: null,
    highway: "via NH-63 (Nagarnar & Kotpad)",
    region: "Steel Plant & Border Transit",
    routeHref: "/corporate-taxi/jagdalpur",
    description:
      "Executive & corporate cabs for NMDC Nagarnar Steel Plant, engineers, auditors, and Jeypore–Koraput border transfers.",
    subHubs: [
      { label: "Corporate Cab", href: "/corporate-taxi/jagdalpur" },
      { label: "Hourly Rental", href: "/car-rental/jagdalpur" },
    ],
  },
];

/* =========================================================
   JAGDALPUR SUB-HUB & LOCAL COVERAGE
========================================================= */

const SUB_HUBS = [
  {
    name: "Central Jagdalpur & Heritage",
    places:
      "Maa Danteshwari Temple • Bastar Palace • Dalpat Sagar • Sanjay Market • Gol Bazar • Maharana Pratap Chowk • Chitrakote Road",
  },
  {
    name: "Airport & Railway Station",
    places:
      "Maa Danteshwari Airport (Jagdalpur JGB) • Jagdalpur Railway Station • Kumharpara • Bodhghat • New Bus Stand",
  },
  {
    name: "NMDC Nagarnar & Industrial Belt",
    places:
      "NMDC Nagarnar Integrated Steel Plant • Dhanpunji • Frezerpur • Geedam Road • Parpa • Adawal",
  },
  {
    name: "Residential & Institutional Zones",
    places:
      "Dharampura • Sanwli • Aghanpur • Shanti Nagar • Lalbagh • Govt. Medical College Dimrapal • Bastar University",
  },
  {
    name: "Bastar Waterfall & Cave Circuit",
    places:
      "Chitrakote Waterfall • Tirathgarh Waterfall • Kotumsar Cave • Kailash Cave • Kanger Valley National Park • Tamra Ghoomar",
  },
  {
    name: "South & North Bastar Corridors",
    places:
      "Kondagaon • Keshkal Valley • Kanker • Dantewada • Geedam • Bacheli • Kirandul • Sukma • Narayanpur",
  },
];

/* =========================================================
   SERVICES (LINKED TO DEDICATED SERVICE PAGES)
========================================================= */

const SERVICES = [
  {
    icon: Route,
    title: "One-Way Taxi Service",
    href: "/one-way-taxi/jagdalpur",
    description: `Pay strictly for one side from Jagdalpur starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with zero return fare.`,
  },
  {
    icon: Compass,
    title: "Bastar Sightseeing & Tour Cabs",
    href: "/tourist-taxi/jagdalpur-to-chitrakote",
    description:
      "Full-day & multi-day Bastar tour packages covering Chitrakote, Tirathgarh, Kanger Valley, Dantewada & Bastar Palace.",
  },
  {
    icon: Plane,
    title: "Jagdalpur & Raipur Airport Cab",
    href: "/taxi-service-in-jagdalpur",
    description:
      "24/7 terminal pickups & drops at Maa Danteshwari Airport (Jagdalpur) and direct highway transfers to Raipur Airport.",
  },
  {
    icon: Car,
    title: "Local Hourly Car Rental",
    href: "/car-rental/jagdalpur",
    description:
      "Book 4hr/40km, 8hr/80km & 12hr/120km chauffeur-driven AC cabs in Jagdalpur for local sightseeing, offices & weddings.",
  },
  {
    icon: Building2,
    title: "NMDC Nagarnar & Corporate Fleet",
    href: "/corporate-taxi/jagdalpur",
    description:
      "GST-compliant invoicing and monthly car attachments for NMDC Nagarnar Steel Plant, auditors, banks & PSU contractors.",
  },
  {
    icon: TrainFront,
    title: "Railway Station Transfer",
    href: "/taxi-service-in-jagdalpur",
    description:
      "Punctual pickups & drops at Jagdalpur Railway Station for hotels, Chitrakote resorts, Dantewada & Kondagaon.",
  },
];

/* =========================================================
   TRAVEL INTENTS & LOCAL AREAS
========================================================= */

const TRAVEL_INTENTS = [
  { label: "Jagdalpur Taxi Service", href: "/taxi-service-in-jagdalpur" },
  { label: "Jagdalpur One-Way Cab", href: "/one-way-taxi/jagdalpur" },
  {
    label: "Jagdalpur to Raipur Taxi",
    href: "/cab-service/jagdalpur-to-raipur",
  },
  {
    label: "Raipur to Jagdalpur Cab",
    href: "/cab-service/raipur-to-jagdalpur",
  },
  {
    label: "Chitrakote Waterfall Cab",
    href: "/tourist-taxi/jagdalpur-to-chitrakote",
  },
  {
    label: "Tirathgarh Waterfall Taxi",
    href: "/tourist-taxi/jagdalpur-to-tirathgarh",
  },
  {
    label: "Bastar Tour Package",
    href: "/tour-packages/raipur-to-jagdalpur-bastar-tour",
  },
  { label: "Dantewada Taxi", href: "/taxi-service-in-dantewada" },
  { label: "Kondagaon Cab", href: "/taxi-service-in-kondagaon" },
  { label: "Local Hourly Rental", href: "/car-rental/jagdalpur" },
  { label: "NMDC Corporate Taxi", href: "/corporate-taxi/jagdalpur" },
];

const LOCAL_AREAS = [
  "Maa Danteshwari Airport (JGB)",
  "Jagdalpur Railway Station",
  "NMDC Nagarnar Steel Plant",
  "Dharampura Jagdalpur",
  "Danteshwari Temple & Palace",
  "Dalpat Sagar",
  "Maharana Pratap Chowk",
  "Geedam Road",
  "Raipur Road & Adawal",
  "Sanwli & Aghanpur",
  "Kumharpara & Bodhghat",
  "Dimrapal Medical College",
  "Chitrakote Waterfall",
  "Tirathgarh & Kanger Valley",
  "Kondagaon & Keshkal",
  "Dantewada & Geedam",
  "Kanker",
  "Narayanpur & Sukma",
];

/* =========================================================
   VEHICLES (SYNCED WITH CENTRAL FARE ENGINE RATES)
========================================================= */

const VEHICLES = [
  {
    name: "Maruti Suzuki Dzire",
    type: `AC Sedan • Starts @ ₹${SEDAN_RATE}/km`,
    image: "/dezire.png",
    details: [
      "4+1 Seats",
      "Chilled AC",
      "2 Luggage Bags",
      "Airport & One-Way",
    ],
  },
  {
    name: "Maruti Suzuki Ertiga",
    type: `7-Seater MUV • Starts @ ₹${ERTIGA_RATE}/km`,
    image: "/ertiga.png",
    details: [
      "6+1 Seats",
      "Dual AC Vents",
      "4 Luggage Bags",
      "Bastar Family Tour",
    ],
  },
  {
    name: "Toyota Innova Crysta",
    type: `Premium SUV • Starts @ ₹${CRYSTA_RATE}/km`,
    image: "/crysta.png",
    details: [
      "6+1 / 7+1 Seats",
      "Captain Seats",
      "Large Boot Space",
      "NMDC & Long Highway",
    ],
  },
];

/* =========================================================
   HIGH-CTR AEO & GEO FAQs (8 DETAILED QUESTIONS)
========================================================= */

const FAQS = [
  {
    q: "How much is the one-way taxi fare from Jagdalpur to Raipur and Mana Airport?",
    a: `Jagdalpur to Raipur (~300 km via NH-30 Keshkal, Kanker & Dhamtari, ~6–6.5 hours) starts @ ${
      FARE_JAGDALPUR_RAIPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } for Maruti Swift Dzire (including 10% B2C online discount) with zero return fare. Ertiga and Innova Crysta are also available 24/7 — call +91 92441 37353.`,
  },
  {
    q: "Can I book a full-day Bastar sightseeing cab from Jagdalpur for Chitrakote & Tirathgarh?",
    a: "Yes! We offer 1-day, 2-day, and 3-day private Bastar tour cabs from Jagdalpur covering Chitrakote Waterfall, Tirathgarh Waterfall, Kotumsar & Kailash Caves, Kanger Valley National Park, Bastar Palace, and Danteshwari Temple (Dantewada).",
  },
  {
    q: "Do you provide pickup & drop at Jagdalpur Airport (Maa Danteshwari Airport) and Railway Station?",
    a: "Yes! Our drivers provide punctual flight-aligned pickups at Jagdalpur Airport (JGB) and train-arrival pickups at Jagdalpur Railway Station for hotels, Chitrakote resorts, NMDC Nagarnar, and outstation routes.",
  },
  {
    q: "Do you offer corporate & monthly cab services for NMDC Nagarnar Steel Plant?",
    a: "Yes. Khatu Rides Travels Co. supplies verified commercial AC sedans and SUVs (Dzire, Ertiga, Innova Crysta) with GST billing for NMDC Nagarnar Steel Plant engineers, auditors, vendors, and visiting executives.",
  },
  {
    q: "Can I book a cab from Jagdalpur to Dantewada, Bacheli, Kirandul, Kondagaon, or Kanker?",
    a: "Yes! Daily one-way and round-trip cabs operate from Jagdalpur to Kondagaon (~70 km), Dantewada (~85 km), Bacheli–Kirandul (~125 km), Kanker (~165 km), Narayanpur, Sukma, and Bijapur.",
  },
  {
    q: "Which vehicle is best for Keshkal Ghat & Bastar waterfall tours from Jagdalpur?",
    a: "For 1–4 passengers with standard bags, Maruti Swift Dzire is economical and comfortable. For 5–7 family members or multi-day Bastar sightseeing, Maruti Ertiga and Toyota Innova Crysta offer superior ghat comfort and luggage space.",
  },
  {
    q: "Which areas in Jagdalpur are covered for doorstep cab pickup?",
    a: "We cover Jagdalpur Airport, Jagdalpur Railway Station, Dharampura, Sanwli, Adawal, Geedam Road, Raipur Road, Danteshwari Temple area, Dalpat Sagar, Kumharpara, Maharana Pratap Chowk, Dimrapal, and NMDC Nagarnar 24/7.",
  },
  {
    q: "Can travellers arriving at Jagdalpur Airport book a multi-day Chhattisgarh tour cab?",
    a: "Yes! Inbound tourists arriving from Raipur, Hyderabad, or Visakhapatnam at Jagdalpur Airport can pre-book a complete Bastar & Chhattisgarh sightseeing cab with an experienced local driver.",
  },
];

/* =========================================================
   MOBILE EXPANDABLE FLOATING ACTIONS (WHATSAPP + CALL)
========================================================= */

function ExpandableFloatingActions() {
  const message = waLink(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <details className="group fixed bottom-5 right-4 z-50 md:hidden">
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

      <div className="absolute bottom-16 right-0 flex w-52 flex-col gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-2xl backdrop-blur-xl">
        <TrackedCallButton
          href={`tel:+91${JAGDALPUR_DESK_PHONE}`}
          className="flex h-11 items-center gap-2.5 rounded-xl bg-orange-500 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <Phone size={15} fill="currentColor" />
          </span>
          <div className="text-left leading-tight">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-100">
              Bastar &amp; Raipur Desk
            </span>
            <span>{JAGDALPUR_DESK_PHONE}</span>
          </div>
        </TrackedCallButton>

        <TrackedWhatsAppButton
          href={message}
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
  );
}

/* =========================================================
   SEO, AEO & GEO METADATA (NON-WWW CANONICAL + STARTING FARE)
========================================================= */

export const metadata: Metadata = {
  title: `Jagdalpur Taxi Service @ ₹${SEDAN_RATE}/km | Bastar Sightseeing, Chitrakote & Raipur Cabs`,
  description: `Book 24/7 Jagdalpur Taxi Service, Bastar tour packages & Jagdalpur Airport cabs starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with ${BUSINESS_NAME}. One-way fares from Jagdalpur to Raipur (${
    FARE_JAGDALPUR_RAIPUR?.startingFareFormatted ?? ""
  }), Chitrakote, Tirathgarh, Dantewada & NMDC Nagarnar with zero hidden charges. Call +91 92441 37353.`,
  keywords: [
    "Jagdalpur taxi service",
    "best taxi service in Jagdalpur",
    "Jagdalpur cab service",
    "Bastar taxi service",
    "Jagdalpur to Raipur taxi",
    "Raipur to Jagdalpur cab",
    "Chitrakote waterfall taxi Jagdalpur",
    "Tirathgarh waterfall cab",
    "Kanger Valley Bastar tour cab",
    "Jagdalpur airport taxi",
    "Jagdalpur railway station cab",
    "NMDC Nagarnar corporate taxi",
    "Dantewada Kondagaon Kanker taxi",
    "Jagdalpur one way taxi",
    "Jagdalpur outstation cab",
    BUSINESS_NAME,
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-IN": PAGE_URL,
    },
  },
  other: {
    "geo.region": "IN-CT",
    "geo.placename": "Jagdalpur, Bastar, Chitrakote, Chhattisgarh, India",
    "geo.position": "19.0748;82.0085",
    ICBM: "19.0748, 82.0085",
  },
  openGraph: {
    title: `Jagdalpur Taxi Service @ ₹${SEDAN_RATE}/km | Bastar Sightseeing & Raipur Outstation Cabs - Khatu Rides`,
    description:
      "24/7 one-way, round-trip, Jagdalpur Airport, NMDC Nagarnar & Bastar Chitrakote tour cabs with zero hidden charges.",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. Jagdalpur Bastar Taxi Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jagdalpur Taxi Service | Bastar Tour & Raipur Cabs - Khatu Rides",
    description: `Book 24/7 AC cabs starting @ ₹${SEDAN_RATE}/km from Jagdalpur for Raipur, Chitrakote, Tirathgarh, Dantewada & NMDC Nagarnar.`,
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
   UNIFIED SEO + AEO + GEO STRUCTURED DATA (@graph)
========================================================= */

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: `Jagdalpur Taxi Service @ ₹${SEDAN_RATE}/km | Bastar Sightseeing, Chitrakote & Raipur Cabs`,
      description:
        "24/7 Jagdalpur taxi service, Bastar sightseeing cabs, Jagdalpur Airport transfers, NMDC Nagarnar corporate cabs, and Raipur one-way taxis.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${PAGE_URL}#service`,
      },
      mainEntity: {
        "@id": `${PAGE_URL}#business`,
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2", "main p"],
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
          name: "Taxi Service in Jagdalpur",
          item: `${SITE_URL}/taxi-service-in-jagdalpur`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Jagdalpur & Bastar Cab Hub",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${PAGE_URL}#business`,
      name: "Khatu Rides Travels Co. - Jagdalpur & Bastar Taxi Hub",
      url: PAGE_URL,
      telephone: `+91-${JAGDALPUR_DESK_PHONE}`,
      email: "khaturides@gmail.com",
      image: OG_IMAGE,
      logo: `${SITE_URL}/logo.png`,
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
        streetAddress: "Jagdalpur Airport, Station Road & Geedam Road Corridor",
        addressLocality: "Jagdalpur",
        addressRegion: "Chhattisgarh",
        postalCode: "494001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 19.0748,
        longitude: 82.0085,
      },
      areaServed: [
        { "@type": "City", name: "Jagdalpur" },
        { "@type": "Place", name: "Maa Danteshwari Airport, Jagdalpur" },
        { "@type": "Place", name: "Jagdalpur Railway Station" },
        { "@type": "Place", name: "NMDC Nagarnar Steel Plant" },
        { "@type": "Place", name: "Chitrakote Waterfall, Bastar" },
        { "@type": "Place", name: "Tirathgarh Waterfall, Bastar" },
        { "@type": "Place", name: "Kanger Valley National Park" },
        { "@type": "City", name: "Dantewada" },
        { "@type": "City", name: "Kondagaon" },
        { "@type": "City", name: "Kanker" },
        { "@type": "City", name: "Narayanpur" },
        { "@type": "City", name: "Sukma" },
        { "@type": "City", name: "Bijapur" },
        { "@type": "City", name: "Raipur" },
        { "@type": "City", name: "Dhamtari" },
        { "@type": "City", name: "Bhilai" },
        { "@type": "City", name: "Durg" },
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
      "@id": `${PAGE_URL}#service`,
      name: "Jagdalpur Taxi, Bastar Sightseeing & Outstation Cab Service",
      serviceType: "Taxi & Outstation Cab Service",
      url: PAGE_URL,
      provider: {
        "@id": `${PAGE_URL}#business`,
      },
      areaServed: [
        { "@type": "City", name: "Jagdalpur" },
        { "@type": "AdministrativeArea", name: "Bastar" },
        { "@type": "State", name: "Chhattisgarh" },
      ],
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: String(SEDAN_RATE),
        highPrice: String(CRYSTA_RATE),
        availability: "https://schema.org/InStock",
        offerCount: "3",
        url: PAGE_URL,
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

/* =========================================================
   PAGE COMPONENT
========================================================= */

export default function JagdalpurCabPage() {
  const heroWhatsApp = waLink(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <>
      {/* ORIGINAL NAVBAR */}
      <Navbar />

      <main className="min-h-screen overflow-x-hidden bg-[#fffaf5] text-slate-900">
        {/* UNIFIED JSON-LD (@graph) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* =====================================================
            ANIMATED HERO + LIVE FARE CALCULATOR
        ===================================================== */}
        <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#061735] via-[#0a2351] to-[#0f2f6b] text-white">
          {/* Ambient Animated Glows */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-28 top-6 h-80 w-80 animate-pulse rounded-full bg-amber-400/20 blur-[110px]" />
            <div className="absolute -right-24 top-20 h-96 w-96 animate-pulse rounded-full bg-sky-500/20 blur-[130px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-[1440px] px-3 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8">
            {/* Breadcrumb Pill */}
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold text-slate-300"
            >
              <Link href="/" className="hover:text-amber-300 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <Link
                href="/taxi-service-in-jagdalpur"
                className="hover:text-amber-300 transition-colors"
              >
                Jagdalpur Taxi
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-amber-300">
                Jagdalpur &amp; Bastar Cab Hub
              </span>
            </nav>

            {/* Headline & Trust Pills */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin text-amber-300"
                  style={{ animationDuration: "8s" }}
                />
                Jagdalpur Taxi Service • Starts @ ₹{SEDAN_RATE}/km • Chitrakote &amp; Raipur
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Jagdalpur Taxi Service &amp;{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Instant Cab Fare Estimator
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                Book 24/7 one-way cabs starting @ ₹{SEDAN_RATE}/km (Dzire), ₹
                {ERTIGA_RATE}/km (Ertiga) &amp; ₹{CRYSTA_RATE}/km (Crysta) for
                Bastar waterfall tours &amp; Jagdalpur Airport pickups to
                Raipur, Chitrakote, Tirathgarh, Dantewada &amp; NMDC Nagarnar.
              </p>

              {/* Quick Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <TrackedCallButton
                  href={`tel:+91${JAGDALPUR_DESK_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-xs font-black text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Bastar &amp; Raipur Desk: {JAGDALPUR_DESK_DISPLAY}
                </TrackedCallButton>

                <TrackedCallButton
                  href={`tel:+91${KORBA_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-xs font-black text-white backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <Phone size={15} className="text-amber-300" />
                  North CG Desk: {KORBA_PHONE_DISPLAY}
                </TrackedCallButton>

                <TrackedWhatsAppButton
                  href={heroWhatsApp}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-black text-white shadow-lg shadow-emerald-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  <WhatsAppIcon size={17} />
                  WhatsApp Booking
                </TrackedWhatsAppButton>
              </div>
            </div>

            {/* EMBEDDED LIVE FARE CALCULATOR */}
            <div className="mx-auto mt-7 max-w-[1240px] rounded-2xl border border-white/60 bg-white p-3 text-slate-900 shadow-[0_24px_70px_rgba(0,0,0,0.35)] transition-all duration-300 sm:rounded-[28px] sm:p-5 lg:p-6">
              <FareCalculator />
            </div>

            {/* LIVE METRICS STRIP */}
            <div className="mx-auto mt-6 grid max-w-[1240px] grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
              {[
                ["4.9 ★", "Google Verified Rating"],
                [`₹${SEDAN_RATE}/km`, "Starting One-Way Rate"],
                ["24×7", "Airport & Station Pickup"],
                ["50+", "Bastar & CG Hubs"],
              ].map(([stat, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                >
                  <p className="text-xl font-black text-amber-300 sm:text-2xl">
                    {stat}
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            QUICK INTENT & ROUTE CHIPS
        ===================================================== */}
        <section className="border-b border-orange-100 bg-white">
          <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3.5 sm:px-6 lg:px-8">
            {TRAVEL_INTENTS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-[11px] font-extrabold text-slate-700 transition hover:-translate-y-0.5 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </section>

        {/* =====================================================
            MAJOR BASTAR & CHHATTISGARH HUBS FROM JAGDALPUR
        ===================================================== */}
        <section className="bg-[#fffaf5] py-14 sm:py-20" id="major-hubs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-800">
                <Route className="h-3.5 w-3.5" /> Bastar &amp; NH-30 Network
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Jagdalpur to{" "}
                <span className="text-orange-600">
                  Bastar Sightseeing &amp; Major Chhattisgarh Hubs
                </span>
              </h2>

              <p className="mt-3 text-sm font-medium leading-7 text-slate-600 sm:text-base">
                As the cultural and administrative gateway of Bastar, Jagdalpur
                connects seamlessly to Chitrakote &amp; Tirathgarh Waterfalls,
                Dantewada, NMDC Nagarnar, Kondagaon, Kanker, and Raipur via
                NH-30. Click any route or sub-hub below for instant cab details.
              </p>
            </div>

            <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {MAJOR_HUBS.map((hub, index) => (
                <article
                  key={hub.name}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-slate-200/90 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.10)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-amber-400 transition-transform duration-300 group-hover:scale-105">
                          <MapPin size={20} fill="currentColor" />
                        </div>

                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wider text-orange-600">
                            {String(index + 1).padStart(2, "0")} · {hub.region}
                          </p>
                          <Link
                            href={hub.routeHref}
                            className="mt-0.5 block text-xl font-black text-slate-950 transition-colors hover:text-orange-600"
                          >
                            Jagdalpur → {hub.name}
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Starting Fare, Distance & Highway Pills */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      {hub.startingFare && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-white">
                          <IndianRupee size={11} />
                          Starts @ {hub.startingFare}
                        </span>
                      )}
                      <span className="rounded-lg border border-orange-200/70 bg-orange-50 px-2.5 py-1 text-orange-800">
                        {hub.distance}
                      </span>
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600">
                        {hub.highway}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-medium leading-6 text-slate-600">
                      {hub.description}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-3.5">
                      <p className="mb-2.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                        Connected Sub-Hubs &amp; Tourist Points
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {hub.subHubs.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2 pt-2">
                    <Link
                      href={hub.routeHref}
                      className="flex h-10 items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 text-xs font-extrabold text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                    >
                      Route Details
                    </Link>
                    <TrackedWhatsAppButton
                      href={waLink(
                        `Namaste Khatu Rides, mujhe Jagdalpur se ${hub.name} ke liye cab book karni hai${
                          hub.startingFare
                            ? ` (Starting @ ${hub.startingFare})`
                            : ""
                        }. Please available vehicles aur fare share karein.`
                      )}
                      className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-orange-500 text-xs font-black text-white shadow-xs transition hover:bg-orange-600"
                    >
                      Book {hub.name.split(" ")[0]}
                      <ArrowRight size={13} />
                    </TrackedWhatsAppButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            SUB-HUBS & BASTAR CORRIDOR COVERAGE
        ===================================================== */}
        <section className="border-y border-slate-200 bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Hyper-Local Connectivity
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Beyond City Limits:{" "}
                  <span className="text-orange-600">
                    Jagdalpur &amp; Bastar Sub-Hub Coverage
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  Whether your trip starts at Maa Danteshwari Airport
                  (Jagdalpur), Jagdalpur Railway Station, NMDC Nagarnar Steel
                  Plant, or a resort near Chitrakote, we arrange doorstep cabs
                  across every Bastar &amp; Chhattisgarh destination.
                </p>

                <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/80 p-5">
                  <p className="text-xs font-black text-slate-950">
                    Planning a custom multi-day Bastar sightseeing itinerary?
                  </p>
                  <p className="mt-1 text-xs font-medium leading-5 text-slate-600">
                    Send your dates, hotel, and sightseeing points on WhatsApp
                    for a tailored package quote.
                  </p>
                  <TrackedWhatsAppButton
                    href={heroWhatsApp}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-black text-white shadow-xs transition hover:bg-emerald-600"
                  >
                    <WhatsAppIcon size={16} />
                    Send Itinerary on WhatsApp
                  </TrackedWhatsAppButton>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {SUB_HUBS.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                        <Compass size={16} />
                      </div>
                      <h3 className="text-sm font-black text-slate-950">
                        {item.name}
                      </h3>
                    </div>

                    <p className="mt-3 text-xs font-medium leading-5 text-slate-600">
                      {item.places}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            AIRPORT + RAILWAY TRANSFERS
        ===================================================== */}
        <section className="bg-[#061735] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* AIRPORT */}
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:p-8">
                <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-amber-400/15 blur-3xl" />

                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-slate-950">
                    <Plane size={22} />
                  </div>

                  <p className="mt-5 text-[10px] font-black uppercase tracking-[0.2em] text-amber-300">
                    24/7 Airport Cab Service
                  </p>

                  <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                    Jagdalpur Airport (JGB) &amp; Raipur Airport Transfers
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Pre-book punctual cabs at Maa Danteshwari Airport
                    (Jagdalpur) for city hotels, NMDC Nagarnar, Chitrakote,
                    Dantewada, or direct highway drops to Swami Vivekananda
                    Airport (Raipur).
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Jagdalpur Airport Pickup",
                      "Airport → Chitrakote Tour",
                      "Airport → NMDC Nagarnar",
                      "Jagdalpur → Raipur Airport",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-3 text-[11px] font-bold text-slate-200"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <TrackedWhatsAppButton
                      href={waLink(
                        "Namaste Khatu Rides, mujhe Jagdalpur Airport ke liye cab book karni hai. Please availability aur fare share karein."
                      )}
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                    >
                      Book Airport Cab
                      <ArrowRight size={14} />
                    </TrackedWhatsAppButton>
                    <Link
                      href="/cab-service/jagdalpur-to-raipur"
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20"
                    >
                      Raipur Route
                    </Link>
                  </div>
                </div>
              </div>

              {/* RAILWAY STATION */}
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:p-8">
                <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-sky-500/20 blur-3xl" />

                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500 text-white">
                    <TrainFront size={22} />
                  </div>

                  <p className="mt-5 text-[10px] font-black uppercase tracking-[0.2em] text-sky-300">
                    24/7 Railway Station Transfer
                  </p>

                  <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                    Jagdalpur Railway Station Pickup &amp; Drop
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Instant train-arrival pickups from Jagdalpur Railway Station
                    for hotels, Chitrakote &amp; Tirathgarh sightseeing,
                    Dantewada temple darshan, and Kondagaon.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Jagdalpur Station Pickup",
                      "Station → Chitrakote",
                      "Station → Dantewada",
                      "Station → Kondagaon",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-3 text-[11px] font-bold text-slate-200"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <TrackedWhatsAppButton
                    href={waLink(
                      "Namaste Khatu Rides, mujhe Jagdalpur Railway Station se cab pickup chahiye. Please availability batayein."
                    )}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 text-xs font-black text-white transition hover:bg-emerald-600"
                  >
                    Book Station Transfer
                    <ArrowRight size={14} />
                  </TrackedWhatsAppButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            COMPLETE CAB SERVICES FROM JAGDALPUR
        ===================================================== */}
        <section className="bg-white py-14 sm:py-18" id="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Complete Mobility Solutions
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Taxi &amp; Car Rental Services{" "}
                <span className="text-orange-600">in Jagdalpur &amp; Bastar</span>
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-7 text-slate-600">
                Select the service tailored to your itinerary, passenger count,
                and tourism or corporate requirements.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title}
                    className="group rounded-[24px] border border-slate-200 bg-slate-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:bg-white hover:shadow-xl"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <h3 className="mt-5 text-lg font-black text-slate-950">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
                      {service.description}
                    </p>

                    <Link
                      href={service.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-orange-600 hover:text-orange-700"
                    >
                      Explore Service
                      <ChevronRight size={14} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            LOCAL JAGDALPUR & BASTAR PICKUP AREAS (18 HUBS)
        ===================================================== */}
        <section className="border-t border-slate-200 bg-[#fffaf5] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Doorstep Pickup Network
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Jagdalpur Local{" "}
                  <span className="text-orange-600">
                    Pickup Areas &amp; Bastar Points
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  We cover every colony, hotel, hospital, airport terminal,
                  railway station, and tourist point across Jagdalpur and
                  Bastar 24/7.
                </p>

                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-orange-200 bg-white p-4 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                    <MapPin size={18} fill="currentColor" />
                  </div>

                  <div>
                    <p className="text-xs font-black text-slate-950">
                      Zero Pickup Delay
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                      Share your Google Maps pin or hotel name for quick
                      dispatch.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {LOCAL_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex min-h-[62px] items-center rounded-2xl border border-slate-200 bg-white px-3.5 py-3 shadow-2xs transition hover:border-orange-300"
                  >
                    <div className="flex items-start gap-2">
                      <MapPin
                        size={14}
                        className="mt-0.5 shrink-0 text-orange-500"
                      />
                      <span className="text-xs font-bold leading-5 text-slate-800">
                        {area}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            COMFORTABLE AC FLEET
        ===================================================== */}
        <section
          className="border-t border-slate-200 bg-white py-14 sm:py-18"
          id="fleet"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Sanitized &amp; Verified Fleet
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Choose Your{" "}
                  <span className="text-orange-600">Jagdalpur Cab</span>
                </h2>
              </div>

              <TrackedWhatsAppButton
                href={heroWhatsApp}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-xs font-black text-white transition hover:bg-slate-800"
              >
                Check Live Car Availability
                <ArrowRight size={14} />
              </TrackedWhatsAppButton>
            </div>

            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {VEHICLES.map((vehicle) => (
                <article
                  key={vehicle.name}
                  className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-[210px] overflow-hidden bg-slate-100">
                    <img
                      src={vehicle.image}
                      alt={`${vehicle.name} taxi service in Jagdalpur Bastar`}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      loading="lazy"
                    />

                    <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-950 shadow">
                      {vehicle.type}
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-xl font-black text-slate-950">
                      {vehicle.name}
                    </h3>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {vehicle.details.map((detail) => (
                        <div
                          key={detail}
                          className="rounded-lg bg-slate-50 px-3 py-2 text-[11px] font-bold text-slate-700"
                        >
                          {detail}
                        </div>
                      ))}
                    </div>

                    <TrackedWhatsAppButton
                      href={waLink(
                        `Namaste Khatu Rides Travels, mujhe Jagdalpur se ${vehicle.name} book karni hai. Please availability aur fare share karein.`
                      )}
                      className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-xs font-black text-white transition hover:bg-emerald-600"
                    >
                      <WhatsAppIcon size={17} />
                      Book{" "}
                      {vehicle.name
                        .replace("Maruti Suzuki ", "")
                        .replace("Toyota ", "")}
                    </TrackedWhatsAppButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            WHY CHOOSE KHATU RIDES
        ===================================================== */}
        <section className="border-t border-slate-200 bg-[#fffaf5] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Trusted Across Bastar &amp; CG
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Why Travellers Choose{" "}
                <span className="text-orange-600">
                  Khatu Rides in Jagdalpur
                </span>
              </h2>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Experienced Ghat Drivers",
                  text: "Verified chauffeurs experienced on Keshkal Ghat, NH-30 & Bastar forest routes.",
                },
                {
                  icon: WalletCards,
                  title: "Zero Return Fare",
                  text: `Starts @ ₹${SEDAN_RATE}/km for one-way drops from Jagdalpur to Raipur, Dhamtari & Bhilai.`,
                },
                {
                  icon: Clock3,
                  title: "24/7 Flight & Train Sync",
                  text: "On-time pickups at Jagdalpur Airport (JGB) and Jagdalpur Railway Station.",
                },
                {
                  icon: Zap,
                  title: "GST Corporate Billing",
                  text: "GST invoices for NMDC Nagarnar engineers, auditors, banks & corporates.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                      <Icon size={20} />
                    </div>

                    <h3 className="mt-4 text-base font-black text-slate-950">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs font-medium leading-5 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            GOOGLE REVIEWS
        ===================================================== */}
        <section className="border-t border-slate-200 bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  4.9★ Rated Cab Service
                </span>
                <h2 className="mt-2 text-3xl font-black text-slate-950">
                  What Our Jagdalpur &amp; Bastar Passengers Say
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

        {/* =====================================================
            HIGH-CTR AEO & GEO FAQs (8 DETAILED QUESTIONS)
        ===================================================== */}
        <section
          className="border-t border-slate-200 bg-[#fffaf5] py-14 sm:py-18"
          id="faq"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Answers for Travellers
              </span>

              <h2 className="mt-2.5 text-3xl font-black text-slate-950 sm:text-4xl">
                Jagdalpur &amp; Bastar Taxi Booking FAQs
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-600">
                Everything you need to know about booking one-way cabs to
                Raipur, Chitrakote &amp; Tirathgarh tour cabs, Jagdalpur Airport
                pickups, and NMDC corporate rentals.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => (
                <details
                  key={faq.q}
                  open={idx === 0}
                  className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-2xs transition open:border-orange-300 open:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-black text-slate-950 sm:text-base [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <ChevronRight
                      size={18}
                      className="shrink-0 text-orange-600 transition-transform duration-200 group-open:rotate-90"
                    />
                  </summary>

                  <p className="mt-3 border-t border-slate-100 pt-3 text-xs font-medium leading-6 text-slate-600 sm:text-sm">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            FINAL CTA BANNER
        ===================================================== */}
        <section className="bg-gradient-to-r from-[#061735] via-[#0a2554] to-[#061735] py-14 sm:py-18">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-[32px] border border-white/15 bg-white/[0.06] p-7 text-center backdrop-blur sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 shadow-lg">
                <Car size={26} />
              </div>

              <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Book Your Jagdalpur &amp; Bastar Taxi in Under 2 Minutes
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-300">
                Raipur Airport, Chitrakote, Tirathgarh, Dantewada, Kondagaon,
                Kanker, or NMDC Nagarnar — call or WhatsApp our 24/7 dispatch
                desk now.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <TrackedCallButton
                  href={`tel:+91${JAGDALPUR_DESK_PHONE}`}
                  className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-orange-500 px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-orange-600"
                >
                  <Phone size={18} fill="currentColor" />
                  Call {JAGDALPUR_DESK_DISPLAY}
                </TrackedCallButton>

                <TrackedWhatsAppButton
                  href={heroWhatsApp}
                  className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-emerald-600"
                >
                  <WhatsAppIcon size={20} />
                  WhatsApp Booking
                </TrackedWhatsAppButton>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            FOOTER
        ===================================================== */}
        <Footer />

        {/* =====================================================
            MOBILE EXPANDABLE FLOATING CALL + WHATSAPP BUTTON
        ===================================================== */}
        <ExpandableFloatingActions />
      </main>
    </>
  );
}