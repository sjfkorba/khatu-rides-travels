// app/cabs/raigarh/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Car,
  ChevronRight,
  Clock3,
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
   SITE & RAIGARH HUB CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/cabs/raigarh`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";

// North & Eastern CG Hub Desk (Korba Head Office) handles Raigarh, JSPL, Tamnar, Gharghoda, Kharsia & Jharsuguda
const RAIGARH_DESK_PHONE = "9893694232";
const RAIGARH_DESK_DISPLAY = "+91 98936 94232";
const RAIPUR_PHONE = "9244137353";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const WHATSAPP = "919893694232";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const SEDAN_RATE = ENGINE_VEHICLES.sedan.oneWayB2CRate;
const ERTIGA_RATE = ENGINE_VEHICLES.ertiga.oneWayB2CRate;
const CRYSTA_RATE = ENGINE_VEHICLES.crysta.oneWayB2CRate;

// Live Central Fare Engine Computation for Top Raigarh Corridors
const FARE_RAIGARH_JHARSUGUDA = getRouteFareSummary(
  "raigarh",
  "jharsuguda",
  "Raigarh",
  "Jharsuguda"
);
const FARE_RAIGARH_KORBA = getRouteFareSummary(
  "raigarh",
  "korba",
  "Raigarh",
  "Korba"
);
const FARE_RAIGARH_BILASPUR = getRouteFareSummary(
  "raigarh",
  "bilaspur",
  "Raigarh",
  "Bilaspur"
);
const FARE_RAIGARH_RAIPUR = getRouteFareSummary(
  "raigarh",
  "raipur",
  "Raigarh",
  "Raipur"
);
const FARE_RAIGARH_AMBIKAPUR = getRouteFareSummary(
  "raigarh",
  "ambikapur",
  "Raigarh",
  "Ambikapur"
);
const FARE_RAIGARH_GARHWA = getRouteFareSummary(
  "raigarh",
  "garhwa",
  "Raigarh",
  "Garhwa"
);

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Namaste Khatu Rides Travels Co., mujhe Raigarh se taxi book karni hai. Please vehicle availability aur one-way/round-trip fare share karein.";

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
   MAJOR CHHATTISGARH & ODISHA HUBS CONNECTED FROM RAIGARH
========================================================= */

const MAJOR_HUBS = [
  {
    name: "Jharsuguda Airport (JRG)",
    slug: "jharsuguda",
    distance: FARE_RAIGARH_JHARSUGUDA
      ? `${FARE_RAIGARH_JHARSUGUDA.distanceLabel} • ${FARE_RAIGARH_JHARSUGUDA.durationLabel}`
      : "~70 - 75 km • ~1.5 hrs",
    startingFare: FARE_RAIGARH_JHARSUGUDA?.startingFareFormatted ?? null,
    highway: "via Kanaktora, Belpahar & NH-49",
    region: "Nearest Commercial Airport",
    routeHref: "/airport-taxi/raigarh-to-jharsuguda-airport",
    description:
      "Fastest 24/7 Raigarh & JSPL Jindal Nagar to Veer Surendra Sai Airport (Jharsuguda) one-way cab for early-morning & late-night flights.",
    subHubs: [
      {
        label: "Raigarh → JRG Airport",
        href: "/airport-taxi/raigarh-to-jharsuguda-airport",
      },
      { label: "Jharsuguda Cab", href: "/cab-service/raigarh-to-jharsuguda" },
      { label: "Sambalpur", href: "/cab-service/raigarh-to-sambalpur" },
      { label: "Rourkela", href: "/outstation-cabs/raigarh-to-rourkela" },
    ],
  },
  {
    name: "Korba & BALCO Belt",
    slug: "korba",
    distance: FARE_RAIGARH_KORBA
      ? `${FARE_RAIGARH_KORBA.distanceLabel} • ${FARE_RAIGARH_KORBA.durationLabel}`
      : "~115 - 125 km • ~2.5 - 3 hrs",
    startingFare: FARE_RAIGARH_KORBA?.startingFareFormatted ?? null,
    highway: "via Kharsia, Sakti & Champa",
    region: "Power & Coal Capital of CG",
    routeHref: "/cab-service/raigarh-to-korba",
    description:
      "Direct Raigarh to Korba one-way cab with zero return fare for NTPC Jamnipali, Vedanta BALCO, SECL Dipka/Gevra/Kusmunda & Bus Stand Road.",
    subHubs: [
      { label: "Korba Taxi", href: "/taxi-service-in-korba" },
      { label: "Kharsia", href: "/taxi-service-in-kharsia" },
      { label: "Champa", href: "/taxi-service-in-champa" },
      { label: "BALCO", href: "/taxi-service-in-balco" },
      { label: "Dipka", href: "/taxi-service-in-dipka" },
    ],
  },
  {
    name: "Bilaspur & High Court",
    slug: "bilaspur",
    distance: FARE_RAIGARH_BILASPUR
      ? `${FARE_RAIGARH_BILASPUR.distanceLabel} • ${FARE_RAIGARH_BILASPUR.durationLabel}`
      : "~155 - 165 km • ~3.5 hrs",
    startingFare: FARE_RAIGARH_BILASPUR?.startingFareFormatted ?? null,
    highway: "via Kharsia, Sakti, Champa & Akaltara",
    region: "Judicial & SECR Railway Hub",
    routeHref: "/cab-service/raigarh-to-bilaspur",
    description:
      "Comfortable Raigarh to Bilaspur one-way & round-trip AC cabs for Chhattisgarh High Court (Bodri), Bilaspur Junction, Uslapur & Apollo Hospital.",
    subHubs: [
      { label: "Bilaspur Taxi", href: "/taxi-service-in-bilaspur" },
      { label: "Janjgir", href: "/taxi-service-in-janjgir" },
      { label: "Sakti", href: "/taxi-service-in-sakti" },
      { label: "Akaltara", href: "/taxi-service-in-akaltara" },
    ],
  },
  {
    name: "Raipur & Mana Airport",
    slug: "raipur",
    distance: FARE_RAIGARH_RAIPUR
      ? `${FARE_RAIGARH_RAIPUR.distanceLabel} • ${FARE_RAIGARH_RAIPUR.durationLabel}`
      : "~250 km • ~5 hrs",
    startingFare: FARE_RAIGARH_RAIPUR?.startingFareFormatted ?? null,
    highway: "via Sarangarh, Saraipali & NH-53",
    region: "Capital & Airport Corridor",
    routeHref: "/cab-service/raigarh-to-raipur",
    description:
      "Direct 24/7 Raigarh to Raipur & Swami Vivekananda Airport (Mana) one-way cab for flights, Mantralaya, AIIMS Raipur & business travel.",
    subHubs: [
      {
        label: "Raigarh → Raipur Airport",
        href: "/airport-taxi/raigarh-to-raipur-airport",
      },
      { label: "Naya Raipur", href: "/taxi-service-in-naya-raipur" },
      { label: "Mahasamund", href: "/taxi-service-in-mahasamund" },
      { label: "Baloda Bazar", href: "/taxi-service-in-baloda-bazar" },
    ],
  },
  {
    name: "Ambikapur & Mainpat",
    slug: "ambikapur",
    distance: FARE_RAIGARH_AMBIKAPUR
      ? `${FARE_RAIGARH_AMBIKAPUR.distanceLabel} • ${FARE_RAIGARH_AMBIKAPUR.durationLabel}`
      : "~195 - 215 km • ~4.5 hrs",
    startingFare: FARE_RAIGARH_AMBIKAPUR?.startingFareFormatted ?? null,
    highway: "via Gharghoda, Pathalgaon & Sitapur",
    region: "Surguja & Hill Station Tour",
    routeHref: "/cab-service/raigarh-to-ambikapur",
    description:
      "Weekend Mainpat Hill Station sightseeing packages & direct one-way cabs from Raigarh to Ambikapur, Pathalgaon & Jashpur.",
    subHubs: [
      { label: "Mainpat Tour", href: "/tourist-taxi/raigarh-to-mainpat" },
      { label: "Pathalgaon", href: "/taxi-service-in-pathalgaon" },
      { label: "Jashpur", href: "/taxi-service-in-jashpur" },
      { label: "Gharghoda", href: "/taxi-service-in-gharghoda" },
    ],
  },
  {
    name: "Durg & Bhilai",
    slug: "bhilai",
    distance: "~285 - 295 km • ~5.5 - 6 hrs",
    startingFare: null,
    highway: "via Saraipali, Raipur & NH-53",
    region: "Twin-City Steel Corridor",
    routeHref: "/cab-service/raigarh-to-bhilai",
    description:
      "Punctual Raigarh to Bhilai & Durg one-way and round-trip cabs for Bhilai Steel Plant (BSP), IIT Bhilai, Civic Centre & Durg Junction.",
    subHubs: [
      { label: "Bhilai Taxi", href: "/taxi-service-in-bhilai" },
      { label: "Durg Taxi", href: "/taxi-service-in-durg" },
      { label: "Rajnandgaon", href: "/taxi-service-in-rajnandgaon" },
    ],
  },
  {
    name: "Amarkantak Pilgrimage",
    slug: "amarkantak",
    distance: "~235 km • ~5 hrs",
    startingFare: null,
    highway: "via Champa, Bilaspur & Pendra Road",
    region: "Narmada Udgam Tour",
    routeHref: "/tourist-taxi/raigarh-to-amarkantak",
    description:
      "Comfortable family pilgrimage cabs from Raigarh to Amarkantak (Narmada Kund, Kapildhara & Sonmuda) with experienced hill drivers.",
    subHubs: [
      { label: "Amarkantak Taxi", href: "/taxi-service-in-amarkantak" },
      { label: "Pendra", href: "/taxi-service-in-pendra" },
      { label: "Gaurela", href: "/taxi-service-in-gaurela" },
    ],
  },
  {
    name: "Jagdalpur & Bastar",
    slug: "jagdalpur",
    distance: "~535 km • Overnight / Multi-Day",
    startingFare: null,
    highway: "via Raipur, Kanker & Keshkal (NH-30)",
    region: "Bastar & NMDC Nagarnar",
    routeHref: "/cab-service/raigarh-to-jagdalpur",
    description:
      "Long-distance AC SUVs & sedans from Raigarh to Jagdalpur, NMDC Nagarnar Steel Plant, Chitrakote Waterfall & Dantewada.",
    subHubs: [
      { label: "Jagdalpur Taxi", href: "/taxi-service-in-jagdalpur" },
      { label: "Kondagaon", href: "/taxi-service-in-kondagaon" },
      { label: "Dantewada", href: "/taxi-service-in-dantewada" },
    ],
  },
  {
    name: "Ranchi, Garhwa & Varanasi",
    slug: "ranchi",
    distance: FARE_RAIGARH_GARHWA
      ? `${FARE_RAIGARH_GARHWA.distanceLabel} • ${FARE_RAIGARH_GARHWA.durationLabel}`
      : "~340 - 540 km • Interstate",
    startingFare: FARE_RAIGARH_GARHWA?.startingFareFormatted ?? null,
    highway: "via Pathalgaon, Jashpur / Ambikapur",
    region: "Jharkhand & UP Interstate",
    routeHref: "/outstation-cabs/raigarh-to-ranchi",
    description:
      "All-India commercial permit AC cabs from Raigarh to Birsa Munda Airport (Ranchi), Garhwa, Varanasi, Prayagraj & Ayodhya.",
    subHubs: [
      { label: "Raigarh → Ranchi", href: "/outstation-cabs/raigarh-to-ranchi" },
      { label: "Raigarh → Garhwa", href: "/outstation-cabs/raigarh-to-garhwa" },
      {
        label: "Raigarh → Varanasi",
        href: "/outstation-cabs/raigarh-to-varanasi",
      },
    ],
  },
];

/* =========================================================
   RAIGARH SUB-HUB & INDUSTRIAL CORRIDOR COVERAGE
========================================================= */

const SUB_HUBS = [
  {
    name: "Central Raigarh & Station Hub",
    places:
      "Raigarh Railway Station • Chakradhar Nagar • Kotra Road • Boirdadar • Kevdabadi Bus Stand • Dhimrapur • Station Chowk",
  },
  {
    name: "JSPL & Punjipathra Industrial Belt",
    places:
      "JSPL Jindal Nagar Patrapali • Kirodimal Nagar • Punjipathra Industrial Area • Gerwani • Taraimal • Gourmudi",
  },
  {
    name: "Tamnar & Gare Palma Coal Belt",
    places:
      "Jindal Power Limited (JPL) Tamnar • Gare Palma Coal Mines • Kunjkhemda • Milupara • Libra • Kosampali",
  },
  {
    name: "Gharghoda, Dharamjaigarh & Lailunga",
    places:
      "Gharghoda Coal & Logistics Belt • Chhal • Dharamjaigarh • Lailunga • Pathalgaon Highway Corridor",
  },
  {
    name: "Kharsia, Pussore & Sarangarh",
    places:
      "Kharsia Railway Station • Pussore • Sarangarh • Baramkela • Dabhra • Chandrapur Temple",
  },
  {
    name: "Odisha Border & Jharsuguda Corridor",
    places:
      "Kanaktora Border • Belpahar • Brajarajnagar • Veer Surendra Sai Airport (Jharsuguda JRG) • Bargarh • Sambalpur",
  },
];

/* =========================================================
   SERVICES (LINKED TO DEDICATED SERVICE PAGES)
========================================================= */

const SERVICES = [
  {
    icon: Plane,
    title: "Jharsuguda & Raipur Airport Cab",
    href: "/airport-taxi/raigarh-to-jharsuguda-airport",
    description:
      "24/7 punctual airport drops & flight-tracked pickups for Veer Surendra Sai Airport (Jharsuguda — ~75 km) & Raipur Airport (Mana).",
  },
  {
    icon: Route,
    title: "One-Way Taxi Service",
    href: "/one-way-taxi/raigarh",
    description: `Pay strictly for one side from Raigarh starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with zero return fare.`,
  },
  {
    icon: Car,
    title: "Local Hourly Car Rental",
    href: "/car-rental/raigarh",
    description:
      "Book 4hr/40km, 8hr/80km & 12hr/120km chauffeur-driven AC cabs in Raigarh for JSPL, Punjipathra, Tamnar visits & weddings.",
  },
  {
    icon: Building2,
    title: "JSPL, JPL Tamnar & Corporate Fleet",
    href: "/corporate-taxi/raigarh",
    description:
      "100% GST-compliant invoicing and monthly commercial car attachments for JSPL Jindal Nagar, JPL Tamnar, Punjipathra & mining contractors.",
  },
  {
    icon: TrainFront,
    title: "Raigarh & Kharsia Station Cab",
    href: "/taxi-service-in-raigarh",
    description:
      "Instant doorstep pickups & drops at Raigarh Railway Station and Kharsia Station for hotels, plants & outstation towns 24/7.",
  },
  {
    icon: Factory,
    title: "Mainpat, Amarkantak & Interstate Cabs",
    href: "/tour-packages",
    description:
      "Family weekend packages from Raigarh to Mainpat Hill Station, Amarkantak, Chandrapur, Sambalpur, Ranchi & Varanasi.",
  },
];

/* =========================================================
   TRAVEL INTENTS & LOCAL AREAS
========================================================= */

const TRAVEL_INTENTS = [
  { label: "Raigarh Taxi Service", href: "/taxi-service-in-raigarh" },
  {
    label: "Raigarh to Jharsuguda Airport",
    href: "/airport-taxi/raigarh-to-jharsuguda-airport",
  },
  { label: "Raigarh to Korba Taxi", href: "/cab-service/raigarh-to-korba" },
  { label: "Raigarh to Bilaspur Cab", href: "/cab-service/raigarh-to-bilaspur" },
  { label: "Raigarh to Raipur Taxi", href: "/cab-service/raigarh-to-raipur" },
  { label: "Raigarh to Mainpat Tour", href: "/tourist-taxi/raigarh-to-mainpat" },
  {
    label: "Raigarh to Ambikapur Cab",
    href: "/cab-service/raigarh-to-ambikapur",
  },
  { label: "Raigarh One-Way Taxi", href: "/one-way-taxi/raigarh" },
  { label: "Local Hourly Rental", href: "/car-rental/raigarh" },
  { label: "JSPL / Tamnar Corporate Taxi", href: "/corporate-taxi/raigarh" },
  { label: "Wedding Car Rental", href: "/wedding-taxi/raigarh" },
];

const LOCAL_AREAS = [
  "Raigarh Railway Station",
  "JSPL Jindal Nagar Patrapali",
  "Kotra Road Raigarh",
  "Chakradhar Nagar",
  "Boirdadar & Kevdabadi",
  "Kirodimal Nagar",
  "Punjipathra Industrial Area",
  "Gerwani & Taraimal",
  "JPL Tamnar & Gare Palma",
  "Gharghoda & Chhal",
  "Kharsia Railway Station",
  "Pussore & Chandrapur",
  "Sarangarh & Baramkela",
  "Dharamjaigarh & Lailunga",
  "Dabhra & Sakti",
  "Jharsuguda Airport (JRG)",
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
      "Family & Mainpat",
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
      "JSPL & Executive VIP",
    ],
  },
];

/* =========================================================
   HIGH-CTR AEO & GEO FAQs (8 DETAILED QUESTIONS)
========================================================= */

const FAQS = [
  {
    q: "How much is the taxi fare from Raigarh to Jharsuguda Airport (JRG), Korba, and Bilaspur?",
    a: `Raigarh to Veer Surendra Sai Airport Jharsuguda (~72 km, ~1.5 hours) starts @ ${
      FARE_RAIGARH_JHARSUGUDA?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }, Raigarh to Korba (~120 km, ~2.5 hours) starts @ ${
      FARE_RAIGARH_KORBA?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }, and Raigarh to Bilaspur (~145 km, ~3 hours) starts @ ${
      FARE_RAIGARH_BILASPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } for Maruti Swift Dzire (including 10% B2C online discount) with zero return fare. Ertiga and Innova Crysta are also available 24/7 — call +91 98936 94232.`,
  },
  {
    q: "Do you provide 24/7 pickup & drop at Jharsuguda Airport (JRG) for Raigarh and JSPL travellers?",
    a: "Yes! Veer Surendra Sai Airport (Jharsuguda) is the closest commercial airport to Raigarh. We provide punctual 24/7 terminal pickups and flight drops for JSPL Jindal Nagar, Chakradhar Nagar, Kotra Road, Tamnar, and Kharsia with valid CG–Odisha commercial permits.",
  },
  {
    q: "Can I book a weekend cab from Raigarh to Mainpat Hill Station or Amarkantak?",
    a: `Yes! Raigarh to Mainpat (~212 km, ~4.5 hours via Gharghoda, Pathalgaon & Sitapur) starts @ ${
      FARE_RAIGARH_AMBIKAPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } one-way, and Raigarh to Amarkantak is about 235 km (~5 hours). We offer 1-day, 2-day, and 3-day family sightseeing packages.`,
  },
  {
    q: "Do you offer corporate & monthly cab rentals with GST billing for JSPL, JPL Tamnar, and Punjipathra?",
    a: "Yes. Khatu Rides Travels Co. supplies verified commercial sedans and SUVs (Dzire, Ertiga, Innova Crysta) on daily and monthly contracts with GST-compliant billing for JSPL Patrapali, JPL Tamnar, Gare Palma coal blocks, Punjipathra, and Gharghoda.",
  },
  {
    q: "Can I book a one-way taxi from Raigarh to Raipur or Swami Vivekananda Airport (Mana)?",
    a: `Yes! Raigarh to Raipur & Mana Airport (~250 km via Sarangarh & Saraipali NH-53, ~5 hours) starts @ ${
      FARE_RAIGARH_RAIPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } one-way with zero return fare.`,
  },
  {
    q: "Which localities and industrial areas in Raigarh are covered for doorstep pickup?",
    a: "We cover Raigarh Railway Station, Chakradhar Nagar, Kotra Road, Boirdadar, JSPL Jindal Nagar, Kirodimal Nagar, Punjipathra, Gerwani, Tamnar, Gharghoda, Kharsia, Pussore, Sarangarh, and Dharamjaigarh 24/7.",
  },
  {
    q: "Do you provide local hourly car rental in Raigarh (4hr/40km & 8hr/80km)?",
    a: "Yes. Book 4 Hours / 40 Km, 8 Hours / 80 Km, or 12 Hours / 120 Km chauffeur-driven AC cabs in Raigarh for industrial site audits, official meetings, weddings, and Chandrapur Temple visits.",
  },
  {
    q: "Which vehicle is best for Raigarh to Jharsuguda Airport, Korba, or Mainpat travel?",
    a: "Maruti Swift Dzire is ideal for 1–4 passengers with standard bags, while Maruti Ertiga and Toyota Innova Crysta offer extra legroom and luggage space for corporate delegations, families, and Mainpat hill trips.",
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
          href={`tel:+91${RAIGARH_DESK_PHONE}`}
          className="flex h-11 items-center gap-2.5 rounded-xl bg-orange-500 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <Phone size={15} fill="currentColor" />
          </span>
          <div className="text-left leading-tight">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-100">
              Raigarh–JRG Desk
            </span>
            <span>{RAIGARH_DESK_PHONE}</span>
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
  title: `Raigarh Taxi Service @ ₹${SEDAN_RATE}/km | Jharsuguda Airport, Korba & Raipur Cabs`,
  description: `Book 24/7 Raigarh Taxi Service, JSPL Jindal Nagar & Jharsuguda Airport (JRG) cabs starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with ${BUSINESS_NAME}. One-way fares from Raigarh to Jharsuguda (${
    FARE_RAIGARH_JHARSUGUDA?.startingFareFormatted ?? ""
  }), Korba (${
    FARE_RAIGARH_KORBA?.startingFareFormatted ?? ""
  }) & Raipur (${
    FARE_RAIGARH_RAIPUR?.startingFareFormatted ?? ""
  }) with zero hidden charges. Call +91 98936 94232.`,
  keywords: [
    "Raigarh taxi service",
    "best taxi service in Raigarh",
    "Raigarh cab service",
    "Raigarh to Jharsuguda Airport taxi",
    "Raigarh to Korba taxi",
    "Raigarh to Bilaspur taxi",
    "Raigarh to Raipur taxi",
    "Raigarh to Mainpat cab",
    "Raigarh to Ambikapur taxi",
    "JSPL Jindal Nagar Raigarh cab",
    "Tamnar Gharghoda Punjipathra taxi",
    "Raigarh railway station cab",
    "Raigarh one way taxi",
    "Raigarh outstation cab",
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
    "geo.placename": "Raigarh, Jindal Nagar, Tamnar, Chhattisgarh, India",
    "geo.position": "21.8974;83.3950",
    ICBM: "21.8974, 83.3950",
  },
  openGraph: {
    title: `Raigarh Taxi Service @ ₹${SEDAN_RATE}/km | Jharsuguda Airport & Chhattisgarh Outstation Cabs - Khatu Rides`,
    description:
      "24/7 one-way, round-trip, Jharsuguda Airport (JRG) & JSPL/Tamnar corporate cabs from Raigarh to Korba, Bilaspur, Raipur & Mainpat with zero hidden charges.",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. Raigarh Taxi Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Raigarh Taxi Service | Jharsuguda Airport & Korba/Raipur Cabs - Khatu Rides",
    description: `Book 24/7 AC cabs starting @ ₹${SEDAN_RATE}/km from Raigarh to Jharsuguda Airport, Korba, Bilaspur, Raipur & Mainpat.`,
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
      name: `Raigarh Taxi Service @ ₹${SEDAN_RATE}/km | Jharsuguda Airport, Korba & Raipur Cabs`,
      description:
        "24/7 Raigarh taxi service, JSPL & Tamnar corporate cabs, Jharsuguda Airport (JRG) transfers, and one-way taxis across Chhattisgarh.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${PAGE_URL}#service`,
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
          name: "Taxi Service in Raigarh",
          item: `${SITE_URL}/taxi-service-in-raigarh`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Raigarh Cabs & Industrial Hub",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${PAGE_URL}#business`,
      name: "Khatu Rides Travels Co. - Raigarh & Eastern CG Taxi Hub",
      url: PAGE_URL,
      telephone: `+91-${RAIGARH_DESK_PHONE}`,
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
        streetAddress: "Raigarh Station Road, Kotra Road & JSPL Corridor",
        addressLocality: "Raigarh",
        addressRegion: "Chhattisgarh",
        postalCode: "496001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 21.8974,
        longitude: 83.395,
      },
      areaServed: [
        { "@type": "City", name: "Raigarh" },
        { "@type": "Place", name: "Raigarh Railway Station" },
        { "@type": "Place", name: "JSPL Jindal Nagar, Raigarh" },
        { "@type": "Place", name: "Tamnar, Raigarh" },
        { "@type": "Place", name: "Gharghoda, Raigarh" },
        { "@type": "Place", name: "Kharsia, Raigarh" },
        { "@type": "City", name: "Jharsuguda" },
        { "@type": "Place", name: "Veer Surendra Sai Airport, Jharsuguda" },
        { "@type": "City", name: "Korba" },
        { "@type": "City", name: "Bilaspur" },
        { "@type": "City", name: "Raipur" },
        { "@type": "City", name: "Ambikapur" },
        { "@type": "Place", name: "Mainpat, Surguja" },
        { "@type": "City", name: "Sambalpur" },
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
      name: "Raigarh Taxi, Jharsuguda Airport & Outstation Cab Service",
      serviceType: "Taxi & Outstation Cab Service",
      url: PAGE_URL,
      provider: {
        "@id": `${PAGE_URL}#business`,
      },
      areaServed: [
        { "@type": "City", name: "Raigarh" },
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

export default function RaigarhCabPage() {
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
                href="/taxi-service-in-raigarh"
                className="hover:text-amber-300 transition-colors"
              >
                Raigarh Taxi
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-amber-300">
                Raigarh Outstation &amp; Industrial Hub
              </span>
            </nav>

            {/* Headline & Trust Pills */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin text-amber-300"
                  style={{ animationDuration: "8s" }}
                />
                Raigarh Taxi Service • Starts @ ₹{SEDAN_RATE}/km • Jharsuguda Airport &amp; Korba
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Raigarh Taxi Service &amp;{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Instant Cab Fare Estimator
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                Book 24/7 one-way cabs starting @ ₹{SEDAN_RATE}/km (Dzire), ₹
                {ERTIGA_RATE}/km (Ertiga) &amp; ₹{CRYSTA_RATE}/km (Crysta),
                Jharsuguda Airport (JRG) transfers &amp; JSPL/Tamnar corporate
                taxis from Raigarh to Korba, Bilaspur, Raipur &amp; Mainpat.
              </p>

              {/* Quick Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <TrackedCallButton
                  href={`tel:+91${RAIGARH_DESK_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-xs font-black text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Raigarh–JRG Desk: {RAIGARH_DESK_DISPLAY}
                </TrackedCallButton>

                <TrackedCallButton
                  href={`tel:+91${RAIPUR_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-xs font-black text-white backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <Phone size={15} className="text-amber-300" />
                  Raipur Airport Desk: {RAIPUR_PHONE_DISPLAY}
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
                ["24×7", "JRG Airport & Station"],
                ["50+", "CG & Odisha Hubs"],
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
            MAJOR CHHATTISGARH & ODISHA HUBS FROM RAIGARH
        ===================================================== */}
        <section className="bg-[#fffaf5] py-14 sm:py-20" id="major-hubs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-800">
                <Route className="h-3.5 w-3.5" /> Raigarh Outstation Network
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Raigarh to{" "}
                <span className="text-orange-600">
                  Major Chhattisgarh Hubs &amp; Jharsuguda Airport
                </span>
              </h2>

              <p className="mt-3 text-sm font-medium leading-7 text-slate-600 sm:text-base">
                As Eastern Chhattisgarh&apos;s steel and power hub (JSPL Jindal
                Nagar, JPL Tamnar, Punjipathra), Raigarh connects directly to
                Jharsuguda Airport (JRG), Korba, Bilaspur, Raipur, Mainpat &amp;
                Ambikapur. Click any route or sub-hub below.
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
                            Raigarh → {hub.name}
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
                        Connected Sub-Hubs &amp; Industrial Belts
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
                        `Namaste Khatu Rides, mujhe Raigarh se ${hub.name} ke liye cab book karni hai${
                          hub.startingFare
                            ? ` (Starting @ ${hub.startingFare})`
                            : ""
                        }. Please available vehicles aur one-way/round-trip fare share karein.`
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
            SUB-HUBS & RAIGARH CORRIDOR COVERAGE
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
                    Raigarh &amp; Industrial Belt Coverage
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  Whether your trip starts at Raigarh Railway Station, JSPL
                  Jindal Nagar, JPL Tamnar, Punjipathra, Gharghoda, Kharsia,
                  or Sarangarh, we arrange doorstep pickup to any city or
                  airport.
                </p>

                <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/80 p-5">
                  <p className="text-xs font-black text-slate-950">
                    Need a pickup from a specific plant gate, colony, or hotel?
                  </p>
                  <p className="mt-1 text-xs font-medium leading-5 text-slate-600">
                    Send your exact pickup &amp; drop location on WhatsApp for
                    an instant fare quote.
                  </p>
                  <TrackedWhatsAppButton
                    href={heroWhatsApp}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-black text-white shadow-xs transition hover:bg-emerald-600"
                  >
                    <WhatsAppIcon size={16} />
                    Send Route on WhatsApp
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
                        <Route size={16} />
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
                    Raigarh to Jharsuguda (JRG) &amp; Raipur Airport Cabs
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    24/7 punctual airport drops and flight-tracked arrival
                    pickups between Raigarh (JSPL, City, Tamnar, Kharsia) and
                    Veer Surendra Sai Airport Jharsuguda (~75 km) or Raipur
                    Airport (~250 km).
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Raigarh → JRG Airport (~75 km)",
                      "JRG Airport → JSPL Raigarh",
                      "Raigarh → Raipur Airport",
                      "Early Morning Flight Drops",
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
                        "Namaste Khatu Rides, mujhe Raigarh se Jharsuguda Airport / Raipur Airport ke liye cab book karni hai. Please details share karein."
                      )}
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                    >
                      Book Airport Cab
                      <ArrowRight size={14} />
                    </TrackedWhatsAppButton>
                    <Link
                      href="/airport-taxi/raigarh-to-jharsuguda-airport"
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-bold text-white hover:bg-white/20"
                    >
                      Airport Routes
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
                    Raigarh &amp; Kharsia Railway Station Cab Service
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Instant train-arrival pickups from Raigarh Junction and
                    Kharsia Station to JSPL Jindal Nagar, Tamnar, Gharghoda,
                    Sarangarh, Korba, Champa &amp; Bilaspur 24/7.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Raigarh Station Pickup",
                      "Station → JSPL / Tamnar",
                      "Station → Gharghoda / Chhal",
                      "Kharsia Station Cab",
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
                      "Namaste Khatu Rides, mujhe Raigarh Railway Station se cab pickup chahiye. Please availability batayein."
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
            COMPLETE CAB SERVICES FROM RAIGARH
        ===================================================== */}
        <section className="bg-white py-14 sm:py-18" id="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Complete Mobility Solutions
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Taxi &amp; Car Rental Services{" "}
                <span className="text-orange-600">in Raigarh</span>
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-7 text-slate-600">
                Select the service tailored to your itinerary, passenger count,
                and corporate or family requirements.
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
            LOCAL RAIGARH PICKUP AREAS (16 COLONIES & HUBS)
        ===================================================== */}
        <section className="border-t border-slate-200 bg-[#fffaf5] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Doorstep Pickup Network
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Raigarh Local{" "}
                  <span className="text-orange-600">
                    Pickup Colonies &amp; Industrial Belts
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  We cover every residential colony, railway station, steel
                  plant township, and mining block across Raigarh district 24/7.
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
                      Share your Google Maps pin or plant gate for quick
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
                  <span className="text-orange-600">Raigarh Cab</span>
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
                      alt={`${vehicle.name} taxi service in Raigarh`}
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
                        `Namaste Khatu Rides Travels, mujhe Raigarh se ${vehicle.name} book karni hai. Please availability aur fare share karein.`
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
                Trusted Across Raigarh &amp; CG
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Why Travellers Choose{" "}
                <span className="text-orange-600">
                  Khatu Rides in Raigarh
                </span>
              </h2>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Verified Chauffeurs",
                  text: "Background-checked highway drivers familiar with JRG Airport, Korba, Bilaspur & Mainpat.",
                },
                {
                  icon: WalletCards,
                  title: "Zero Return Fare",
                  text: `Starts @ ₹${SEDAN_RATE}/km for one-way drops to Jharsuguda Airport, Korba, Bilaspur & Raipur.`,
                },
                {
                  icon: Clock3,
                  title: "24/7 Flight & Train Sync",
                  text: "On-time pickups for early-morning JRG flights & Raigarh Junction trains.",
                },
                {
                  icon: Zap,
                  title: "GST Corporate Billing",
                  text: "GST invoices for JSPL Patrapali, JPL Tamnar, Punjipathra & mining contractors.",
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
                  What Our Raigarh &amp; Chhattisgarh Passengers Say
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
                Raigarh Taxi &amp; Outstation Cab FAQs
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-600">
                Everything you need to know about booking one-way cabs,
                Jharsuguda Airport (JRG) drops, JSPL corporate rentals, and
                Mainpat tour cabs from Raigarh.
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
                Book Your Raigarh Taxi in Under 2 Minutes
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-300">
                Jharsuguda Airport (JRG), Korba, Bilaspur, Raipur, Mainpat,
                Ambikapur, Sambalpur, or JSPL Jindal Nagar — call or WhatsApp our
                24/7 dispatch desk now.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <TrackedCallButton
                  href={`tel:+91${RAIGARH_DESK_PHONE}`}
                  className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-orange-500 px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-orange-600"
                >
                  <Phone size={18} fill="currentColor" />
                  Call {RAIGARH_DESK_DISPLAY}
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