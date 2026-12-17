// app/cabs/ambikapur/page.tsx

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
  Navigation,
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
import { getRouteFareSummary, formatINR } from "@/lib/routeFareHelper";

/* =========================================================
   SITE & AMBIKAPUR HUB CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/cabs/ambikapur`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";

// Korba Head Office handles North CG (Ambikapur, Surguja, Korba, Bilaspur, Ranchi, Varanasi)
const AMBIKAPUR_DESK_PHONE = "9893694232";
const AMBIKAPUR_DESK_DISPLAY = "+91 98936 94232";
const RAIPUR_PHONE = "9244137353";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const WHATSAPP = "919893694232";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const SEDAN_RATE = ENGINE_VEHICLES.sedan.oneWayB2CRate;
const ERTIGA_RATE = ENGINE_VEHICLES.ertiga.oneWayB2CRate;
const CRYSTA_RATE = ENGINE_VEHICLES.crysta.oneWayB2CRate;

// Live Central Fare Engine Computation for Top Ambikapur Corridors
const FARE_AMBIKAPUR_KORBA = getRouteFareSummary(
  "ambikapur",
  "korba",
  "Ambikapur",
  "Korba"
);
const FARE_AMBIKAPUR_BILASPUR = getRouteFareSummary(
  "ambikapur",
  "bilaspur",
  "Ambikapur",
  "Bilaspur"
);
const FARE_AMBIKAPUR_RAIPUR = getRouteFareSummary(
  "ambikapur",
  "raipur",
  "Ambikapur",
  "Raipur"
);
const FARE_AMBIKAPUR_MAINPAT = getRouteFareSummary(
  "ambikapur",
  "mainpat",
  "Ambikapur",
  "Mainpat"
);
const FARE_AMBIKAPUR_RAIGARH = getRouteFareSummary(
  "ambikapur",
  "raigarh",
  "Ambikapur",
  "Raigarh"
);
const FARE_AMBIKAPUR_VARANASI = getRouteFareSummary(
  "ambikapur",
  "varanasi",
  "Ambikapur",
  "Varanasi"
);
const FARE_AMBIKAPUR_RANCHI = getRouteFareSummary(
  "ambikapur",
  "ranchi",
  "Ambikapur",
  "Ranchi"
);
const FARE_AMBIKAPUR_GARHWA = getRouteFareSummary(
  "ambikapur",
  "garhwa",
  "Ambikapur",
  "Garhwa"
);

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Namaste Khatu Rides Travels Co., I want to book a taxi from Ambikapur. Please share available vehicles and one-way/round-trip fare.";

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
   MAJOR CHHATTISGARH & INTERSTATE HUBS CONNECTED FROM AMBIKAPUR
========================================================= */

const MAJOR_HUBS = [
  {
    name: "Korba",
    slug: "korba",
    distance: FARE_AMBIKAPUR_KORBA
      ? `${FARE_AMBIKAPUR_KORBA.distanceLabel} • ${FARE_AMBIKAPUR_KORBA.durationLabel}`
      : "~185 km • ~4 hrs",
    startingFare: FARE_AMBIKAPUR_KORBA?.startingFareFormatted ?? null,
    highway: "via NH-130 (Udaipur & Katghora)",
    region: "Power & Coal Hub of CG",
    routeHref: "/cab-service/ambikapur-to-korba",
    description:
      "Most booked Ambikapur to Korba one-way cab with zero return fare for Bus Stand Road, BALCO Township, NTPC Jamnipali, Dipka, Gevra & Kusmunda.",
    subHubs: [
      { label: "Katghora", href: "/taxi-service-in-katghora" },
      { label: "Dipka", href: "/taxi-service-in-dipka" },
      { label: "Gevra", href: "/taxi-service-in-gevra" },
      { label: "Kusmunda", href: "/taxi-service-in-kusmunda" },
      { label: "BALCO", href: "/taxi-service-in-balco" },
      { label: "Champa", href: "/taxi-service-in-champa" },
    ],
  },
  {
    name: "Raipur & Mana Airport",
    slug: "raipur",
    distance: FARE_AMBIKAPUR_RAIPUR
      ? `${FARE_AMBIKAPUR_RAIPUR.distanceLabel} • ${FARE_AMBIKAPUR_RAIPUR.durationLabel}`
      : "~340 km • ~6.5 hrs",
    startingFare: FARE_AMBIKAPUR_RAIPUR?.startingFareFormatted ?? null,
    highway: "via NH-130 (Katghora & Bilaspur)",
    region: "Capital & Airport Corridor",
    routeHref: "/cab-service/ambikapur-to-raipur",
    description:
      "Direct 24/7 Ambikapur to Raipur & Swami Vivekananda Airport (Mana) cab service for early-morning flights, AIIMS visits, Mantralaya & business trips.",
    subHubs: [
      {
        label: "Raipur Airport",
        href: "/airport-taxi/ambikapur-to-raipur-airport",
      },
      { label: "Naya Raipur", href: "/taxi-service-in-naya-raipur" },
      { label: "Bhilai", href: "/taxi-service-in-bhilai" },
      { label: "Durg", href: "/taxi-service-in-durg" },
      { label: "Rajnandgaon", href: "/taxi-service-in-rajnandgaon" },
    ],
  },
  {
    name: "Bilaspur",
    slug: "bilaspur",
    distance: FARE_AMBIKAPUR_BILASPUR
      ? `${FARE_AMBIKAPUR_BILASPUR.distanceLabel} • ${FARE_AMBIKAPUR_BILASPUR.durationLabel}`
      : "~225 km • ~4.5 hrs",
    startingFare: FARE_AMBIKAPUR_BILASPUR?.startingFareFormatted ?? null,
    highway: "via NH-130 (Udaipur & Pali)",
    region: "High Court & Railway Hub",
    routeHref: "/cab-service/ambikapur-to-bilaspur",
    description:
      "Punctual Ambikapur to Bilaspur one-way & round-trip taxi for Bilaspur Junction, Uslapur Station, Chhattisgarh High Court (Bodri) & Apollo Hospital.",
    subHubs: [
      { label: "Bilaspur City", href: "/taxi-service-in-bilaspur" },
      { label: "Uslapur Station", href: "/taxi-service-in-uslapur" },
      { label: "Ratanpur", href: "/taxi-service-in-ratanpur" },
      { label: "Pendra", href: "/taxi-service-in-pendra" },
      { label: "Amarkantak", href: "/taxi-service-in-amarkantak" },
    ],
  },
  {
    name: "Mainpat Hill Station",
    slug: "mainpat",
    distance: FARE_AMBIKAPUR_MAINPAT
      ? `${FARE_AMBIKAPUR_MAINPAT.distanceLabel} • ${FARE_AMBIKAPUR_MAINPAT.durationLabel}`
      : "~50 - 55 km • ~1.2 hrs",
    startingFare: FARE_AMBIKAPUR_MAINPAT?.startingFareFormatted ?? null,
    highway: "via Darima & Kamleshwarpur",
    region: "Shimla of Chhattisgarh",
    routeHref: "/tour-packages/ambikapur-to-mainpat-tour",
    description:
      "Same-day sightseeing & 2-3 day weekend tour cabs from Ambikapur to Mainpat covering Ulta Pani, Tiger Point, Fish Point, Jaljali & Buddhist Monastery.",
    subHubs: [
      { label: "Mainpat Taxi", href: "/taxi-service-in-mainpat" },
      { label: "Lakhanpur", href: "/taxi-service-in-lakhanpur" },
      {
        label: "Korba to Mainpat",
        href: "/tour-packages/korba-to-mainpat-tour",
      },
    ],
  },
  {
    name: "Raigarh & Jharsuguda",
    slug: "raigarh",
    distance: FARE_AMBIKAPUR_RAIGARH
      ? `${FARE_AMBIKAPUR_RAIGARH.distanceLabel} • ${FARE_AMBIKAPUR_RAIGARH.durationLabel}`
      : "~215 km • ~4.5 hrs",
    startingFare: FARE_AMBIKAPUR_RAIGARH?.startingFareFormatted ?? null,
    highway: "via Sitapur & Pathalgaon",
    region: "Eastern Industrial & Odisha Belt",
    routeHref: "/cab-service/ambikapur-to-raigarh",
    description:
      "Reliable Ambikapur to Raigarh cab for JSPL Jindal Nagar, Pathalgaon, Gharghoda, and onward Veer Surendra Sai Airport (Jharsuguda) transfers.",
    subHubs: [
      { label: "Pathalgaon", href: "/taxi-service-in-pathalgaon" },
      { label: "Jashpur", href: "/taxi-service-in-jashpur" },
      { label: "Gharghoda", href: "/taxi-service-in-gharghoda" },
      {
        label: "Jharsuguda Airport",
        href: "/airport-taxi/ambikapur-to-jharsuguda-airport",
      },
      { label: "Sambalpur", href: "/taxi-service-in-sambalpur" },
    ],
  },
  {
    name: "Varanasi, Prayagraj & Ayodhya",
    slug: "varanasi",
    distance: FARE_AMBIKAPUR_VARANASI
      ? `${FARE_AMBIKAPUR_VARANASI.distanceLabel} • ${FARE_AMBIKAPUR_VARANASI.durationLabel}`
      : "~335 km • ~7.5 hrs",
    startingFare: FARE_AMBIKAPUR_VARANASI?.startingFareFormatted ?? null,
    highway: "via Wadrafnagar & Renukoot",
    region: "UP Pilgrimage & Airport Corridor",
    routeHref: "/outstation-cabs/ambikapur-to-varanasi",
    description:
      "Direct interstate AC cabs from Ambikapur to Varanasi (Babatpur Airport & Kashi Vishwanath), Renukoot, Sonbhadra, Prayagraj & Ayodhya Ram Mandir.",
    subHubs: [
      { label: "Wadrafnagar", href: "/taxi-service-in-wadrafnagar" },
      { label: "Renukoot", href: "/taxi-service-in-renukoot" },
      { label: "Sonbhadra", href: "/taxi-service-in-sonbhadra" },
      { label: "Prayagraj", href: "/outstation-cabs/ambikapur-to-prayagraj" },
      { label: "Ayodhya", href: "/outstation-cabs/ambikapur-to-ayodhya" },
    ],
  },
  {
    name: "Ranchi, Garhwa & Patna",
    slug: "ranchi",
    distance: FARE_AMBIKAPUR_RANCHI
      ? `${FARE_AMBIKAPUR_RANCHI.distanceLabel} • ${FARE_AMBIKAPUR_RANCHI.durationLabel}`
      : "~150 - 315 km • ~3.5 - 7 hrs",
    startingFare:
      FARE_AMBIKAPUR_GARHWA?.startingFareFormatted ??
      FARE_AMBIKAPUR_RANCHI?.startingFareFormatted ??
      null,
    highway: "via Ramanujganj / Gumla NH-43",
    region: "Jharkhand & Bihar Corridor",
    routeHref: "/outstation-cabs/ambikapur-to-ranchi",
    description:
      "Interstate one-way & round-trip cabs from Ambikapur to Ramanujganj, Garhwa, Daltonganj, Birsa Munda Airport (Ranchi), Sasaram, Gaya & Patna.",
    subHubs: [
      { label: "Balrampur", href: "/taxi-service-in-balrampur" },
      { label: "Ramanujganj", href: "/taxi-service-in-ramanujganj" },
      { label: "Garhwa", href: "/outstation-cabs/ambikapur-to-garhwa" },
      {
        label: "Daltonganj",
        href: "/outstation-cabs/ambikapur-to-daltonganj",
      },
      { label: "Patna", href: "/outstation-cabs/ambikapur-to-patna" },
    ],
  },
  {
    name: "Surajpur, Bishrampur & Koriya",
    slug: "surajpur",
    distance: "~35 - 110 km • ~1 - 2.5 hrs",
    startingFare: null,
    highway: "via NH-43 Surguja Belt",
    region: "Surguja & SECL Coal Belt",
    routeHref: "/cab-service/ambikapur-to-surajpur",
    description:
      "Quick local & outstation cabs from Ambikapur to Surajpur, SECL Bishrampur, Baikunthpur (Koriya), and Manendragarh.",
    subHubs: [
      { label: "Surajpur", href: "/taxi-service-in-surajpur" },
      { label: "Bishrampur", href: "/taxi-service-in-bishrampur" },
      { label: "Baikunthpur", href: "/taxi-service-in-baikunthpur" },
      { label: "Manendragarh", href: "/taxi-service-in-manendragarh" },
    ],
  },
  {
    name: "Amarkantak Pilgrimage",
    slug: "amarkantak",
    distance: "~215 km • ~4.5 hrs",
    startingFare: null,
    highway: "via Manendragarh / Pendra",
    region: "Narmada Udgam Tour",
    routeHref: "/tourist-taxi/ambikapur-to-amarkantak",
    description:
      "Comfortable family tour cabs from Ambikapur to Amarkantak for Narmada Kund, Kapildhara Waterfall, Sonmuda & Mai Ki Bagiya.",
    subHubs: [
      { label: "Amarkantak Taxi", href: "/taxi-service-in-amarkantak" },
      { label: "Gaurela", href: "/taxi-service-in-gaurela" },
      { label: "Pendra", href: "/taxi-service-in-pendra" },
    ],
  },
];

/* =========================================================
   AMBIKAPUR SUB-HUB & LOCAL COVERAGE
========================================================= */

const SUB_HUBS = [
  {
    name: "Central Ambikapur City",
    places:
      "Gandhi Chowk • Ghadi Chowk • Sadar Road • Devi Ganj Road • Bramha Road • Mahamaya Chowk • Sangam Chowk",
  },
  {
    name: "Darima Airport & Station",
    places:
      "Maa Mahamaya Airport (Darima) • Ambikapur Railway Station • Pratiksha Bus Stand • Kamalpur • Ajirma",
  },
  {
    name: "Highway Exit Corridors",
    places:
      "Bilaspur Road (Udaipur / Katghora Exit) • Banaras Road (Wadrafnagar / UP Exit) • Manendragarh Road • Raigarh Road",
  },
  {
    name: "Residential & Institutional",
    places:
      "Gandhinagar • Namnakala • Darri Para • Bishunpur • Kedarpur • Rajmohini Devi Medical College • Ring Road",
  },
  {
    name: "SECL & Surajpur Belt",
    places:
      "Surajpur District HQ • SECL Bishrampur Colony • Bhatgaon • Pratappur • Jainagar • Pilkha",
  },
  {
    name: "Tourism & Weekend Gateways",
    places:
      "Mainpat (Kamleshwarpur / Tiger Point / Ulta Pani) • Tattapani Hot Spring (Balrampur) • Dipadih • Ramgarh Hill",
  },
];

/* =========================================================
   SERVICES (LINKED TO DEDICATED SERVICE PAGES)
========================================================= */

const SERVICES = [
  {
    icon: Route,
    title: "One-Way Taxi Service",
    href: "/one-way-taxi/ambikapur",
    description: `Pay strictly for one side from Ambikapur starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with zero return fare.`,
  },
  {
    icon: Plane,
    title: "Airport Transfers (Darima / RPR / JRG)",
    href: "/airport-taxi/ambikapur-to-raipur-airport",
    description:
      "Pre-booked airport pickups & drops for Maa Mahamaya Airport (Darima), Swami Vivekananda Airport (Raipur) & Jharsuguda Airport.",
  },
  {
    icon: Car,
    title: "Local Hourly & Mainpat Cabs",
    href: "/car-rental/ambikapur",
    description:
      "Book 4hr/40km, 8hr/80km & 12hr/120km chauffeur-driven AC cabs in Ambikapur for city errands, weddings & Mainpat day tours.",
  },
  {
    icon: TrainFront,
    title: "Railway Station Transfer",
    href: "/routes/ambikapur-to-railway-station-cab",
    description:
      "24/7 doorstep pickup & drop for Ambikapur Railway Station, Bishrampur, Anuppur, Bilaspur Junction & Uslapur.",
  },
  {
    icon: Building2,
    title: "Corporate & SECL Fleet",
    href: "/corporate-taxi/ambikapur",
    description:
      "GST-compliant billing and monthly car attachments for SECL Bishrampur/Bhatgaon, banks, EPC firms & government tours.",
  },
  {
    icon: Factory,
    title: "Interstate Outstation Cabs",
    href: "/outstation-cabs/ambikapur-to-varanasi",
    description:
      "All-India commercial permit AC sedans & SUVs for Varanasi, Ayodhya, Prayagraj, Renukoot, Garhwa, Ranchi & Patna.",
  },
];

/* =========================================================
   TRAVEL INTENTS & LOCAL AREAS
========================================================= */

const TRAVEL_INTENTS = [
  { label: "Ambikapur Taxi Service", href: "/taxi-service-in-ambikapur" },
  { label: "Ambikapur One-Way Cab", href: "/one-way-taxi/ambikapur" },
  { label: "Ambikapur to Korba Taxi", href: "/cab-service/ambikapur-to-korba" },
  {
    label: "Ambikapur to Raipur Cab",
    href: "/cab-service/ambikapur-to-raipur",
  },
  {
    label: "Ambikapur to Bilaspur Taxi",
    href: "/cab-service/ambikapur-to-bilaspur",
  },
  {
    label: "Ambikapur to Mainpat Tour",
    href: "/tour-packages/ambikapur-to-mainpat-tour",
  },
  {
    label: "Ambikapur to Varanasi Cab",
    href: "/outstation-cabs/ambikapur-to-varanasi",
  },
  {
    label: "Ambikapur to Ranchi Taxi",
    href: "/outstation-cabs/ambikapur-to-ranchi",
  },
  {
    label: "Darima Airport Cab",
    href: "/airport-taxi/ambikapur-airport-to-surajpur",
  },
  { label: "Local Hourly Rental", href: "/car-rental/ambikapur" },
  { label: "Corporate B2B Taxi", href: "/corporate-taxi/ambikapur" },
];

const LOCAL_AREAS = [
  "Maa Mahamaya Airport (Darima)",
  "Ambikapur Railway Station",
  "Gandhi Chowk",
  "Ghadi Chowk",
  "Pratiksha Bus Stand",
  "Gandhinagar Ambikapur",
  "Banaras Road",
  "Manendragarh Road",
  "Bilaspur Road",
  "Raigarh Road",
  "Darri Para",
  "Sadar Road & Bramha Road",
  "Namnakala",
  "Bishunpur",
  "Kedarpur & Ring Road",
  "Medical College Ambikapur",
  "Surajpur & Bishrampur",
  "Mainpat Kamleshwarpur",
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
      "One-Way & Airport",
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
      "Interstate & Corporate",
    ],
  },
];

/* =========================================================
   HIGH-CTR AEO & GEO FAQs (8 DETAILED QUESTIONS)
========================================================= */

const FAQS = [
  {
    q: "How much is the one-way taxi fare from Ambikapur to Korba, Bilaspur, and Raipur?",
    a: `With Khatu Rides Travels Co., you pay strictly for a single-side drop with zero return fare (including 10% B2C online discount): Ambikapur to Korba (~182 km) starts @ ${
      FARE_AMBIKAPUR_KORBA?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }, Ambikapur to Bilaspur (~222 km) starts @ ${
      FARE_AMBIKAPUR_BILASPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }, and Ambikapur to Raipur / Mana Airport (~338 km) starts @ ${
      FARE_AMBIKAPUR_RAIPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } in Maruti Swift Dzire, with Ertiga and Innova Crysta also available 24/7.`,
  },
  {
    q: "Do you provide same-day and multi-day Mainpat sightseeing cabs from Ambikapur?",
    a: `Yes! Mainpat is about 50–55 km (~1.2 to 1.5 hours) from Ambikapur (starting @ ${
      FARE_AMBIKAPUR_MAINPAT?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } one-way). We offer full-day Mainpat sightseeing packages and 2-to-3 day weekend tours covering Ulta Pani, Tiger Point, Fish Point, Jaljali, Mehta Point, and the Tibetan Monastery in clean AC sedans and SUVs.`,
  },
  {
    q: "Can I book a cab from Ambikapur to Varanasi, Prayagraj, or Ayodhya?",
    a: `Yes. Ambikapur to Varanasi (~332 km via Wadrafnagar & Renukoot, starting @ ${
      FARE_AMBIKAPUR_VARANASI?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }), Prayagraj (~418 km), and Ayodhya Ram Mandir (~510 km) are among our most popular interstate routes with verified commercial-permit vehicles and experienced highway drivers.`,
  },
  {
    q: "Do you offer Ambikapur to Garhwa, Daltonganj, Ranchi, and Patna cabs?",
    a: `Yes. We provide direct one-way and round-trip cabs from Ambikapur via Balrampur and Ramanujganj to Garhwa (~150 km, starting @ ${
      FARE_AMBIKAPUR_GARHWA?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }), Daltonganj (~190 km), Birsa Munda Airport Ranchi (~315 km, starting @ ${
      FARE_AMBIKAPUR_RANCHI?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }), Sasaram, Gaya, and Patna.`,
  },
  {
    q: "Do you provide pickup & drop at Maa Mahamaya Airport (Darima), Ambikapur?",
    a: "Yes! We offer 24/7 flight-aligned pickups and drops at Maa Mahamaya Airport (Darima) for Ambikapur city, Surajpur, Bishrampur, Baikunthpur, Balrampur, Jashpur, and Mainpat.",
  },
  {
    q: "Which localities in Ambikapur are covered for doorstep cab pickup?",
    a: "We cover Gandhi Chowk, Ghadi Chowk, Pratiksha Bus Stand, Ambikapur Railway Station, Gandhinagar, Banaras Road, Manendragarh Road, Bilaspur Road, Raigarh Road, Darri Para, Namnakala, Bishunpur, and Medical College Road 24/7.",
  },
  {
    q: "Can I book an Ambikapur to Raigarh or Jharsuguda Airport taxi?",
    a: `Yes. Direct cabs operate daily from Ambikapur via Sitapur and Pathalgaon to Raigarh (~212 km, starting @ ${
      FARE_AMBIKAPUR_RAIGARH?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }) and Veer Surendra Sai Airport Jharsuguda (~285 km).`,
  },
  {
    q: "Is GST billing and monthly car rental available for corporate & SECL travel in Ambikapur?",
    a: "Yes, we provide GST-compliant invoices and monthly commercial vehicle attachments for SECL Bishrampur/Bhatgaon, banks, EPC contractors, and corporate visitors in Surguja.",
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
          href={`tel:+91${AMBIKAPUR_DESK_PHONE}`}
          className="flex h-11 items-center gap-2.5 rounded-xl bg-orange-500 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <Phone size={15} fill="currentColor" />
          </span>
          <div className="text-left leading-tight">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-100">
              North CG Desk
            </span>
            <span>{AMBIKAPUR_DESK_PHONE}</span>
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
  title: `Ambikapur Taxi Service @ ₹${SEDAN_RATE}/km | Mainpat, Korba, Raipur & Varanasi Cabs`,
  description: `Book 24/7 Ambikapur Taxi Service & Darima Airport cabs starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with ${BUSINESS_NAME}. One-way fares from Ambikapur to Korba (${
    FARE_AMBIKAPUR_KORBA?.startingFareFormatted ?? ""
  }), Bilaspur (${
    FARE_AMBIKAPUR_BILASPUR?.startingFareFormatted ?? ""
  }) & Raipur (${
    FARE_AMBIKAPUR_RAIPUR?.startingFareFormatted ?? ""
  }) with zero hidden charges. Call +91 98936 94232.`,
  keywords: [
    "Ambikapur taxi service",
    "best taxi service in Ambikapur",
    "Ambikapur cab service",
    "Ambikapur taxi booking",
    "Ambikapur to Korba taxi",
    "Ambikapur to Raipur taxi",
    "Ambikapur to Bilaspur taxi",
    "Ambikapur to Mainpat cab",
    "Ambikapur to Raigarh taxi",
    "Ambikapur to Varanasi taxi",
    "Ambikapur to Ayodhya Prayagraj cab",
    "Ambikapur to Ranchi taxi",
    "Ambikapur to Garhwa cab",
    "Darima Airport Ambikapur taxi",
    "Ambikapur railway station cab",
    "Ambikapur one way taxi",
    "Ambikapur outstation cab",
    "Surajpur Bishrampur taxi service",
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
    "geo.placename": "Ambikapur, Surguja, Mainpat, Chhattisgarh, India",
    "geo.position": "23.1186;83.1954",
    ICBM: "23.1186, 83.1954",
  },
  openGraph: {
    title: `Ambikapur Taxi Service @ ₹${SEDAN_RATE}/km | Mainpat, Korba, Raipur & Interstate Cabs - Khatu Rides`,
    description:
      "24/7 one-way, round-trip, Darima Airport & Mainpat sightseeing cabs from Ambikapur to Korba, Raipur, Bilaspur, Raigarh, Varanasi & Ranchi with zero hidden charges.",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. Ambikapur Taxi Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ambikapur Taxi Service | Mainpat, Korba & Raipur Cabs - Khatu Rides",
    description: `Book 24/7 AC cabs starting @ ₹${SEDAN_RATE}/km from Ambikapur to Korba, Raipur, Bilaspur, Mainpat, Varanasi & Ranchi.`,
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
      name: `Ambikapur Taxi Service @ ₹${SEDAN_RATE}/km | Mainpat, Korba, Raipur & Varanasi Cabs`,
      description:
        "24/7 Ambikapur taxi service, Darima Airport transfers, Mainpat tour packages, and one-way outstation cabs across Chhattisgarh, UP, Jharkhand & Bihar.",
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
          name: "Taxi Service in Ambikapur",
          item: `${SITE_URL}/taxi-service-in-ambikapur`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Ambikapur Cabs & Surguja Hub",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${PAGE_URL}#business`,
      name: "Khatu Rides Travels Co. - Ambikapur & Surguja Taxi Hub",
      url: PAGE_URL,
      telephone: `+91-${AMBIKAPUR_DESK_PHONE}`,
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
        streetAddress: "Ambikapur Bus Stand & Darima Airport Corridor",
        addressLocality: "Ambikapur",
        addressRegion: "Chhattisgarh",
        postalCode: "497001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 23.1186,
        longitude: 83.1954,
      },
      areaServed: [
        { "@type": "City", name: "Ambikapur" },
        { "@type": "Place", name: "Maa Mahamaya Airport, Darima, Ambikapur" },
        { "@type": "Place", name: "Gandhi Chowk, Ambikapur" },
        { "@type": "Place", name: "Pratiksha Bus Stand, Ambikapur" },
        { "@type": "Place", name: "Mainpat, Surguja" },
        { "@type": "City", name: "Surajpur" },
        { "@type": "Place", name: "Bishrampur" },
        { "@type": "City", name: "Baikunthpur" },
        { "@type": "City", name: "Korba" },
        { "@type": "City", name: "Bilaspur" },
        { "@type": "City", name: "Raipur" },
        { "@type": "City", name: "Raigarh" },
        { "@type": "City", name: "Jashpur" },
        { "@type": "City", name: "Varanasi" },
        { "@type": "City", name: "Prayagraj" },
        { "@type": "City", name: "Ayodhya" },
        { "@type": "City", name: "Ranchi" },
        { "@type": "City", name: "Garhwa" },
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
      name: "Ambikapur Taxi, Mainpat Tour & Outstation Cab Service",
      serviceType: "Taxi & Outstation Cab Service",
      url: PAGE_URL,
      provider: {
        "@id": `${PAGE_URL}#business`,
      },
      areaServed: [
        { "@type": "City", name: "Ambikapur" },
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

export default function AmbikapurCabPage() {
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
                href="/taxi-service-in-ambikapur"
                className="hover:text-amber-300 transition-colors"
              >
                Ambikapur Taxi
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-amber-300">
                Ambikapur &amp; Surguja Outstation Hub
              </span>
            </nav>

            {/* Headline & Trust Pills */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin text-amber-300"
                  style={{ animationDuration: "8s" }}
                />
                Ambikapur Taxi Service • Starts @ ₹{SEDAN_RATE}/km • Mainpat, Korba &amp; Raipur
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Ambikapur Taxi Service &amp;{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Instant Cab Fare Estimator
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                Book 24/7 one-way cabs starting @ ₹{SEDAN_RATE}/km (Dzire), ₹
                {ERTIGA_RATE}/km (Ertiga) &amp; ₹{CRYSTA_RATE}/km (Crysta) from
                Ambikapur to Korba, Raipur, Bilaspur, Mainpat, Raigarh,
                Varanasi, Ayodhya, Ranchi &amp; Garhwa.
              </p>

              {/* Quick Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <TrackedCallButton
                  href={`tel:+91${AMBIKAPUR_DESK_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-xs font-black text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Ambikapur Desk: {AMBIKAPUR_DESK_DISPLAY}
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
                ["24×7", "Darima Airport & Station"],
                ["40+", "CG, UP & Jharkhand Hubs"],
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
            MAJOR CHHATTISGARH & INTERSTATE HUBS FROM AMBIKAPUR
        ===================================================== */}
        <section className="bg-[#fffaf5] py-14 sm:py-20" id="major-hubs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-800">
                <Route className="h-3.5 w-3.5" /> Surguja &amp; Interstate Network
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Ambikapur to{" "}
                <span className="text-orange-600">
                  Major Chhattisgarh, UP &amp; Jharkhand Hubs
                </span>
              </h2>

              <p className="mt-3 text-sm font-medium leading-7 text-slate-600 sm:text-base">
                As Northern Chhattisgarh&apos;s primary gateway connecting
                Surguja with Korba, Bilaspur, Raipur, Uttar Pradesh, Jharkhand,
                and Bihar, Ambikapur offers seamless 24/7 one-way and
                round-trip cab connectivity.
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
                            Ambikapur → {hub.name}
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
                        Connected Sub-Hubs &amp; Corridors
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
                        `Namaste Khatu Rides, I need a cab from Ambikapur to ${hub.name}${
                          hub.startingFare
                            ? ` (Starting @ ${hub.startingFare})`
                            : ""
                        }. Please share available vehicles and one-way/round-trip fare.`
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
            SUB-HUBS & SURGUJA CORRIDOR COVERAGE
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
                    Ambikapur &amp; Surguja Coverage
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  Whether you are landing at Maa Mahamaya Airport (Darima),
                  boarding at Ambikapur Railway Station, visiting SECL
                  Bishrampur, or planning a family weekend in Mainpat, we
                  arrange punctual doorstep cabs across every Surguja hub.
                </p>

                <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/80 p-5">
                  <p className="text-xs font-black text-slate-950">
                    Need a pickup from a specific colony, hotel, or SECL area?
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
                    Darima Airport (ABK) &amp; Raipur / Ranchi Airport Transfers
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Pre-book punctual cabs for Maa Mahamaya Airport (Darima,
                    Ambikapur) arrivals or direct highway transfers from
                    Ambikapur to Swami Vivekananda Airport (Raipur), Ranchi
                    (IXR), and Varanasi (VNS) Airports.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Darima Airport Pickup",
                      "Ambikapur → Raipur Airport",
                      "Ambikapur → Ranchi Airport",
                      "Ambikapur → Varanasi Airport",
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
                        "Namaste Khatu Rides, I need an airport transfer cab from Ambikapur. Please share availability and fare."
                      )}
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                    >
                      Book Airport Cab
                      <ArrowRight size={14} />
                    </TrackedWhatsAppButton>
                    <Link
                      href="/airport-taxi/ambikapur-to-raipur-airport"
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
                    Ambikapur Station &amp; Connecting Railhead Cabs
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Doorstep pickup &amp; drop at Ambikapur Railway Station and
                    Bishrampur, plus direct intercity transfers to major express
                    railheads like Bilaspur Junction, Uslapur, Anuppur, Korba &amp;
                    Garhwa Road.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Ambikapur Station Pickup",
                      "Ambikapur → Bilaspur Junction",
                      "Ambikapur → Korba Station",
                      "Ambikapur → Garhwa Road",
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
                      "Namaste Khatu Rides, I need a railway station transfer cab from Ambikapur. Please share availability."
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
            COMPLETE CAB SERVICES FROM AMBIKAPUR
        ===================================================== */}
        <section className="bg-white py-14 sm:py-18" id="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Complete Mobility Solutions
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Taxi &amp; Car Rental Services{" "}
                <span className="text-orange-600">in Ambikapur</span>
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
            LOCAL AMBIKAPUR PICKUP AREAS (18 COLONIES & HUBS)
        ===================================================== */}
        <section className="border-t border-slate-200 bg-[#fffaf5] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Doorstep Pickup Network
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Ambikapur Local{" "}
                  <span className="text-orange-600">
                    Pickup Colonies &amp; Hubs
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  We cover every residential colony, market chowk, hospital,
                  bus stand, railway station, and highway exit across Ambikapur
                  and Surguja 24/7.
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
                      Share your Google Maps pin or landmark for quick dispatch.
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
                  <span className="text-orange-600">Ambikapur Cab</span>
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
                      alt={`${vehicle.name} taxi service in Ambikapur`}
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
                        `Namaste Khatu Rides Travels, I want to book a ${vehicle.name} from Ambikapur. Please share availability and fare.`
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
                Trusted Across Surguja &amp; CG
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Why Travellers Choose{" "}
                <span className="text-orange-600">
                  Khatu Rides in Ambikapur
                </span>
              </h2>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Experienced Hill Drivers",
                  text: "Verified chauffeurs experienced on Mainpat ghat roads, NH-130 & UP/Jharkhand highways.",
                },
                {
                  icon: WalletCards,
                  title: "Transparent Fares",
                  text: `Starts @ ₹${SEDAN_RATE}/km with clear fixed one-way quotes upfront and zero hidden surprises.`,
                },
                {
                  icon: Clock3,
                  title: "24/7 Punctual Pickup",
                  text: "Dedicated North CG dispatch desk for early-morning flights & late-night trains.",
                },
                {
                  icon: Zap,
                  title: "GST Corporate Billing",
                  text: "Proper GST invoices for business travellers, SECL officials, and corporate accounts.",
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
                  What Our Ambikapur &amp; Chhattisgarh Passengers Say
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
                Ambikapur Taxi &amp; Outstation Cab FAQs
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-600">
                Everything you need to know about booking one-way cabs, Mainpat
                packages, Darima Airport pickups, and interstate taxis from
                Ambikapur.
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
                Book Your Ambikapur Taxi in Under 2 Minutes
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-300">
                Korba, Raipur, Bilaspur, Mainpat, Raigarh, Varanasi, Ayodhya,
                Ranchi, Garhwa, or Darima Airport — call or WhatsApp our 24/7
                dispatch desk now.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <TrackedCallButton
                  href={`tel:+91${AMBIKAPUR_DESK_PHONE}`}
                  className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-orange-500 px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-orange-600"
                >
                  <Phone size={18} fill="currentColor" />
                  Call {AMBIKAPUR_DESK_DISPLAY}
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