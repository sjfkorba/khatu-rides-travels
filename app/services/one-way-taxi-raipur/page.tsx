// app/cabs/raipur/page.tsx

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
import Footer from "@/components/Footer";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import { VEHICLES as ENGINE_VEHICLES } from "@/lib/fareCalculator"; // <-- Yahan apni central fare engine file ka exact path rakhein
import { getRouteFareSummary } from "@/lib/routeFareHelper";

/* =========================================================
   SITE & RAIPUR HUB CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/cabs/raipur`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";

const RAIPUR_PHONE = "9244137353";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const KORBA_PHONE = "9893694232";
const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const WHATSAPP = "919244137353";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const SEDAN_RATE = ENGINE_VEHICLES.sedan.oneWayB2CRate;
const ERTIGA_RATE = ENGINE_VEHICLES.ertiga.oneWayB2CRate;
const CRYSTA_RATE = ENGINE_VEHICLES.crysta.oneWayB2CRate;

// Live Central Fare Engine Computation for Major Raipur Corridors
const FARE_RAIPUR_BILASPUR = getRouteFareSummary(
  "raipur",
  "bilaspur",
  "Raipur",
  "Bilaspur"
);
const FARE_RAIPUR_KORBA = getRouteFareSummary(
  "raipur",
  "korba",
  "Raipur",
  "Korba"
);
const FARE_RAIPUR_RAIGARH = getRouteFareSummary(
  "raipur",
  "raigarh",
  "Raipur",
  "Raigarh"
);
const FARE_RAIPUR_AMBIKAPUR = getRouteFareSummary(
  "raipur",
  "ambikapur",
  "Raipur",
  "Ambikapur"
);
const FARE_RAIPUR_JAGDALPUR = getRouteFareSummary(
  "raipur",
  "jagdalpur",
  "Raipur",
  "Jagdalpur"
);
const FARE_RAIPUR_BHILAI = getRouteFareSummary(
  "raipur",
  "bhilai",
  "Raipur",
  "Bhilai"
);
const FARE_RAIPUR_RAJNANDGAON = getRouteFareSummary(
  "raipur",
  "rajnandgaon",
  "Raipur",
  "Rajnandgaon"
);
const FARE_RAIPUR_DHAMTARI = getRouteFareSummary(
  "raipur",
  "dhamtari",
  "Raipur",
  "Dhamtari"
);

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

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
   MAJOR CHHATTISGARH & INTERSTATE HUBS CONNECTED FROM RAIPUR
========================================================= */

const MAJOR_HUBS = [
  {
    name: "Bilaspur",
    slug: "bilaspur",
    distance: FARE_RAIPUR_BILASPUR
      ? `${FARE_RAIPUR_BILASPUR.distanceLabel} • ${FARE_RAIPUR_BILASPUR.durationLabel}`
      : "~120 - 125 km • ~2 - 2.5 hrs",
    startingFare: FARE_RAIPUR_BILASPUR?.startingFareFormatted ?? null,
    highway: "via NH-130 (Simga)",
    region: "North-Central Chhattisgarh",
    routeHref: "/cab-service/raipur-to-bilaspur",
    description:
      "Fastest one-way & round-trip Raipur to Bilaspur taxi service for High Court (Bodri), Uslapur & Bilaspur Junction, Apollo Hospital, and onward North CG travel.",
    subHubs: [
      { label: "Bilaspur City", href: "/taxi-service-in-bilaspur" },
      { label: "Uslapur Station", href: "/taxi-service-in-uslapur" },
      { label: "Ratanpur", href: "/taxi-service-in-ratanpur" },
      { label: "Mungeli", href: "/taxi-service-in-mungeli" },
      { label: "Pendra Road", href: "/taxi-service-in-pendra" },
      { label: "Gaurela", href: "/taxi-service-in-gaurela" },
      { label: "Janjgir", href: "/taxi-service-in-janjgir" },
    ],
  },
  {
    name: "Korba",
    slug: "korba",
    distance: FARE_RAIPUR_KORBA
      ? `${FARE_RAIPUR_KORBA.distanceLabel} • ${FARE_RAIPUR_KORBA.durationLabel}`
      : "~200 - 210 km • ~4 - 4.5 hrs",
    startingFare: FARE_RAIPUR_KORBA?.startingFareFormatted ?? null,
    highway: "via Bilaspur & Champa",
    region: "Power & Coal Capital of CG",
    routeHref: "/cab-service/raipur-to-korba",
    description:
      "Direct Raipur & Mana Airport to Korba cab service with zero return fare for NTPC Jamnipali, Vedanta BALCO, SECL Gevra/Dipka/Kusmunda, and Bus Stand Road.",
    subHubs: [
      { label: "Katghora", href: "/taxi-service-in-katghora" },
      { label: "Dipka", href: "/taxi-service-in-dipka" },
      { label: "Gevra", href: "/taxi-service-in-gevra" },
      { label: "Kusmunda", href: "/taxi-service-in-kusmunda" },
      { label: "BALCO Township", href: "/taxi-service-in-balco" },
      { label: "NTPC Jamnipali", href: "/taxi-service-in-jamnipali" },
      { label: "Champa", href: "/taxi-service-in-champa" },
    ],
  },
  {
    name: "Raigarh",
    slug: "raigarh",
    distance: FARE_RAIPUR_RAIGARH
      ? `${FARE_RAIPUR_RAIGARH.distanceLabel} • ${FARE_RAIPUR_RAIGARH.durationLabel}`
      : "~250 km • ~5 hrs",
    startingFare: FARE_RAIPUR_RAIGARH?.startingFareFormatted ?? null,
    highway: "via NH-53 (Saraipali)",
    region: "Eastern Industrial Gateway",
    routeHref: "/cab-service/raipur-to-raigarh",
    description:
      "Reliable Raipur to Raigarh one-way cab for JSPL Jindal Nagar, Tamnar power belt, Gharghoda, and onward Odisha border connectivity toward Jharsuguda.",
    subHubs: [
      { label: "Kharsia", href: "/taxi-service-in-kharsia" },
      { label: "Tamnar", href: "/taxi-service-in-tamnar" },
      { label: "Gharghoda", href: "/taxi-service-in-gharghoda" },
      { label: "Jharsuguda", href: "/taxi-service-in-jharsuguda" },
      { label: "Sambalpur", href: "/taxi-service-in-sambalpur" },
      { label: "Sakti", href: "/taxi-service-in-sakti" },
    ],
  },
  {
    name: "Ambikapur",
    slug: "ambikapur",
    distance: FARE_RAIPUR_AMBIKAPUR
      ? `${FARE_RAIPUR_AMBIKAPUR.distanceLabel} • ${FARE_RAIPUR_AMBIKAPUR.durationLabel}`
      : "~338 km • ~6.5 - 7 hrs",
    startingFare: FARE_RAIPUR_AMBIKAPUR?.startingFareFormatted ?? null,
    highway: "via NH-130 (Katghora)",
    region: "Surguja & Mainpat Hub",
    routeHref: "/cab-service/raipur-to-ambikapur",
    description:
      "Comfortable long-distance AC cabs from Raipur to Ambikapur, Mainpat Hill Station, Surajpur, Bishrampur, and onward UP/Jharkhand border routes.",
    subHubs: [
      { label: "Mainpat", href: "/taxi-service-in-mainpat" },
      { label: "Surajpur", href: "/taxi-service-in-surajpur" },
      { label: "Bishrampur", href: "/taxi-service-in-bishrampur" },
      { label: "Lakhanpur", href: "/taxi-service-in-lakhanpur" },
      { label: "Baikunthpur", href: "/taxi-service-in-baikunthpur" },
      { label: "Manendragarh", href: "/taxi-service-in-manendragarh" },
    ],
  },
  {
    name: "Jagdalpur",
    slug: "jagdalpur",
    distance: FARE_RAIPUR_JAGDALPUR
      ? `${FARE_RAIPUR_JAGDALPUR.distanceLabel} • ${FARE_RAIPUR_JAGDALPUR.durationLabel}`
      : "~300 km • ~6 - 6.5 hrs",
    startingFare: FARE_RAIPUR_JAGDALPUR?.startingFareFormatted ?? null,
    highway: "via NH-30 (Keshkal)",
    region: "Bastar & Chitrakote Gateway",
    routeHref: "/cab-service/raipur-to-jagdalpur",
    description:
      "Raipur to Jagdalpur & Bastar tour cabs for NMDC Nagarnar Steel Plant, Chitrakote & Tirathgarh Waterfalls, Dantewada, and southern CG districts.",
    subHubs: [
      { label: "Kanker", href: "/taxi-service-in-kanker" },
      { label: "Kondagaon", href: "/taxi-service-in-kondagaon" },
      { label: "Dantewada", href: "/taxi-service-in-dantewada" },
      { label: "Chitrakote", href: "/taxi-service-in-chitrakote" },
      { label: "Narayanpur", href: "/taxi-service-in-narayanpur" },
      { label: "Bastar", href: "/taxi-service-in-bastar" },
    ],
  },
  {
    name: "Durg & Bhilai",
    slug: "bhilai",
    distance: FARE_RAIPUR_BHILAI
      ? `${FARE_RAIPUR_BHILAI.distanceLabel} • ${FARE_RAIPUR_BHILAI.durationLabel}`
      : "~35 - 42 km • ~45 - 60 mins",
    startingFare: FARE_RAIPUR_BHILAI?.startingFareFormatted ?? null,
    highway: "via NH-53 (Tatibandh)",
    region: "Twin-City Steel Corridor",
    routeHref: "/cab-service/raipur-to-bhilai",
    description:
      "24/7 rapid cab transfers between Raipur Airport, Raipur Junction, Bhilai Steel Plant (BSP), Civic Centre, Supela, Nehru Nagar, and Durg Junction.",
    subHubs: [
      { label: "Durg Junction", href: "/taxi-service-in-durg" },
      { label: "Bhilai Nagar", href: "/taxi-service-in-bhilai" },
      { label: "Bemetara", href: "/taxi-service-in-bemetara" },
      { label: "Balod", href: "/taxi-service-in-balod" },
      { label: "Kawardha", href: "/taxi-service-in-kawardha" },
      { label: "Bhoramdeo", href: "/taxi-service-in-bhoramdeo" },
    ],
  },
  {
    name: "Rajnandgaon",
    slug: "rajnandgaon",
    distance: FARE_RAIPUR_RAJNANDGAON
      ? `${FARE_RAIPUR_RAJNANDGAON.distanceLabel} • ${FARE_RAIPUR_RAJNANDGAON.durationLabel}`
      : "~75 km • ~1.5 hrs",
    startingFare: FARE_RAIPUR_RAJNANDGAON?.startingFareFormatted ?? null,
    highway: "via NH-53 (Durg Bypass)",
    region: "Western CG & Dongargarh",
    routeHref: "/cab-service/raipur-to-rajnandgaon",
    description:
      "Direct Raipur to Rajnandgaon & Maa Bamleshwari Temple (Dongargarh) round-trip and one-way taxis, plus onward Nagpur NH-53 highway cabs.",
    subHubs: [
      { label: "Rajnandgaon", href: "/taxi-service-in-rajnandgaon" },
      { label: "Dongargarh", href: "/taxi-service-in-dongargarh" },
      { label: "Gondia", href: "/taxi-service-in-gondia" },
      { label: "Nagpur", href: "/taxi-service-in-nagpur" },
    ],
  },
  {
    name: "Dhamtari",
    slug: "dhamtari",
    distance: FARE_RAIPUR_DHAMTARI
      ? `${FARE_RAIPUR_DHAMTARI.distanceLabel} • ${FARE_RAIPUR_DHAMTARI.durationLabel}`
      : "~80 km • ~1.5 - 2 hrs",
    startingFare: FARE_RAIPUR_DHAMTARI?.startingFareFormatted ?? null,
    highway: "via NH-30 (Abhanpur)",
    region: "Gangrel Dam & South-Central",
    routeHref: "/cab-service/raipur-to-dhamtari",
    description:
      "Affordable Raipur to Dhamtari & Gangrel Dam weekend cabs, business taxis, and smooth connectivity toward Gariaband and Kanker.",
    subHubs: [
      { label: "Dhamtari", href: "/taxi-service-in-dhamtari" },
      { label: "Gangrel Dam", href: "/taxi-service-in-gangrel-dam" },
      { label: "Gariaband", href: "/taxi-service-in-gariaband" },
    ],
  },
  {
    name: "Mahasamund",
    slug: "mahasamund",
    distance: "~58 km • ~1.2 hrs",
    startingFare: null,
    highway: "via NH-53 (Arang)",
    region: "Sirpur & Odisha Border Belt",
    routeHref: "/cab-service/raipur-to-mahasamund",
    description:
      "Point-to-point Raipur to Mahasamund, Sirpur heritage circuit, Saraipali, and Bargarh–Sambalpur highway taxi service.",
    subHubs: [
      { label: "Mahasamund", href: "/taxi-service-in-mahasamund" },
      { label: "Sirpur", href: "/taxi-service-in-sirpur" },
      { label: "Bargarh", href: "/taxi-service-in-bargarh" },
      { label: "Sambalpur", href: "/taxi-service-in-sambalpur" },
    ],
  },
];

/* =========================================================
   RAIPUR SUB-HUB & LOCAL COVERAGE
========================================================= */

const SUB_HUBS = [
  {
    name: "Central Raipur City",
    places:
      "Raipur Railway Station • Telibandha Marine Drive • Shankar Nagar • Pandri • Tatibandh • Devendra Nagar • Kota • Civil Lines",
  },
  {
    name: "Mana Airport & Nava Raipur",
    places:
      "Swami Vivekananda Airport (RPR) • Naya Raipur Atal Nagar • Mahanadi & Indravati Bhawan (Mantralaya) • Jungle Safari • IIIT",
  },
  {
    name: "Urla & Siltara Industrial Belt",
    places:
      "Urla Industrial Area • Siltara Phase 1 & 2 • Birgaon • Tilda • Mandir Hasaud • Kumhari • Borai & Bhilai Industrial Corridor",
  },
  {
    name: "Baloda Bazar & Bhatapara",
    places:
      "Baloda Bazar Cement Belt • Bhatapara Junction • Simga • Kasdol • Palari • Kharora Highway Connectivity",
  },
  {
    name: "Medical & Educational Hubs",
    places:
      "AIIMS Raipur Tatibandh • MMI Narayana • Ramkrishna CARE • NH-MMI • Pt. Ravishankar Shukla University • NIT Raipur",
  },
  {
    name: "ISBT & Highway Transit Points",
    places:
      "Bhatagaon ISBT Bus Terminal • Ring Road No. 1 & 2 • VIP Road Hotels • Magneto & Ambience Mall • Saddu & Mowa",
  },
];

/* =========================================================
   SERVICES (LINKED TO DEDICATED SERVICE PAGES)
========================================================= */

const SERVICES = [
  {
    icon: Route,
    title: "One-Way Taxi Service",
    href: "/one-way-taxi/raipur",
    description: `Pay strictly for one side from Raipur starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with zero return fare.`,
  },
  {
    icon: Plane,
    title: "Raipur Airport Taxi (Mana)",
    href: "/airport-taxi/raipur-airport-to-korba",
    description:
      "24/7 flight-tracked pickups and on-time drops at Swami Vivekananda Airport (Mana) for all Chhattisgarh & interstate cities.",
  },
  {
    icon: Car,
    title: "Local Hourly Car Rental",
    href: "/car-rental/raipur",
    description:
      "Book 4hr/40km, 8hr/80km & 12hr/120km chauffeur-driven AC cabs in Raipur for corporate meetings, hospital visits & shopping.",
  },
  {
    icon: TrainFront,
    title: "Railway Station Transfer",
    href: "/taxi-service-in-raipur",
    description:
      "Instant doorstep cabs from Raipur Junction & Durg Station to hotels, Nava Raipur, AIIMS, and outstation hubs.",
  },
  {
    icon: Building2,
    title: "Corporate & PSU Cab Fleet",
    href: "/corporate-taxi/raipur",
    description:
      "100% GST-compliant invoicing and monthly car attachments for Siltara, Urla, Mantralaya, banks, and corporate visitors.",
  },
  {
    icon: Factory,
    title: "Outstation & Tour Packages",
    href: "/tour-packages",
    description:
      "Multi-day family & pilgrimage cabs from Raipur to Mainpat, Bastar-Chitrakote, Amarkantak, Ujjain, Ayodhya & Varanasi.",
  },
];

/* =========================================================
   TRAVEL INTENTS & LOCAL AREAS
========================================================= */

const TRAVEL_INTENTS = [
  { label: "Raipur Taxi Service", href: "/taxi-service-in-raipur" },
  { label: "Raipur One-Way Cab", href: "/one-way-taxi/raipur" },
  {
    label: "Raipur Airport Taxi",
    href: "/airport-taxi/raipur-airport-to-bilaspur",
  },
  { label: "Raipur to Korba Cab", href: "/cab-service/raipur-to-korba" },
  { label: "Raipur to Bilaspur Taxi", href: "/cab-service/raipur-to-bilaspur" },
  {
    label: "Raipur to Jagdalpur Cab",
    href: "/cab-service/raipur-to-jagdalpur",
  },
  {
    label: "Raipur to Ambikapur Taxi",
    href: "/cab-service/raipur-to-ambikapur",
  },
  { label: "Raipur to Bhilai Cab", href: "/cab-service/raipur-to-bhilai" },
  { label: "Local Hourly Rental", href: "/car-rental/raipur" },
  { label: "Corporate B2B Taxi", href: "/corporate-taxi/raipur" },
  { label: "Wedding Car Rental", href: "/wedding-taxi/raipur" },
];

const LOCAL_AREAS = [
  "Swami Vivekananda Airport (Mana)",
  "Raipur Railway Station",
  "Telibandha Marine Drive",
  "Tatibandh Chowk & AIIMS",
  "Shankar Nagar",
  "VIP Road Hotels",
  "Pandri Market",
  "Bhatagaon ISBT",
  "Devendra Nagar",
  "Civil Lines & Ghadi Chowk",
  "Kota & Amanaka",
  "Mowa & Saddu",
  "Avanti Vihar",
  "Nava Raipur Atal Nagar",
  "Mantralaya Mahanadi Bhawan",
  "Mandir Hasaud",
  "Urla Industrial Area",
  "Siltara Industrial Area",
  "Birgaon",
  "DDU Nagar & Sundar Nagar",
  "Bhanpuri & Khamtarai",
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
      "Family & Outstation",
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
      "Corporate & Long Tour",
    ],
  },
];

/* =========================================================
   HIGH-CTR AEO & GEO FAQs (10 TARGETED QUERIES)
========================================================= */

const FAQS = [
  {
    q: "How much is the one-way taxi fare from Raipur to Bilaspur, Korba, and Bhilai?",
    a: `With Khatu Rides Travels Co., you pay strictly for a single-side drop with zero return fare (including 10% B2C online discount): Raipur to Bhilai (~35 km) starts @ ${
      FARE_RAIPUR_BHILAI?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }, Raipur to Bilaspur (~122 km) starts @ ${
      FARE_RAIPUR_BILASPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }, and Raipur to Korba (~205 km) starts @ ${
      FARE_RAIPUR_KORBA?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } in Maruti Swift Dzire, with Ertiga and Innova Crysta available 24/7.`,
  },
  {
    q: "Do you provide 24/7 pickup from Swami Vivekananda Airport (Mana), Raipur?",
    a: "Yes! Our Raipur Airport hub operates 24/7 for early-morning and late-night flight arrivals at Swami Vivekananda Airport (RPR). Share your flight number and arrival time for direct terminal gate pickup to Raipur city, Bhilai, Bilaspur, Korba, Raigarh, Jagdalpur, or Sambalpur.",
  },
  {
    q: "Can I book a Raipur to Korba cab with doorstep drop in BALCO, NTPC Jamnipali, or Dipka?",
    a: `Yes. Our Raipur to Korba taxi (~205 km, starting @ ${
      FARE_RAIPUR_KORBA?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }) covers Bus Stand Road, Transport Nagar, Kosabadi, MP Nagar, BALCO Township, NTPC Jamnipali, Darri, Katghora, Dipka, Gevra, and Kusmunda with zero hidden charges.`,
  },
  {
    q: "Do you provide Raipur to Bilaspur and Raipur to Raigarh one-way cabs?",
    a: `Yes. Daily one-way and round-trip cabs run between Raipur and Bilaspur (starting @ ${
      FARE_RAIPUR_BILASPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }, High Court Bodri, Uslapur, Vyapar Vihar) as well as Raipur to Raigarh (starting @ ${
      FARE_RAIPUR_RAIGARH?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }, JSPL Jindal Nagar, Tamnar, Gharghoda).`,
  },
  {
    q: "Can I book a Raipur to Ambikapur or Raipur to Mainpat tour taxi?",
    a: `Yes. We offer comfortable highway sedans and SUVs from Raipur to Ambikapur (~338 km, starting @ ${
      FARE_RAIPUR_AMBIKAPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }), Mainpat Hill Station (~370 km), Surajpur, and Bishrampur for both one-way drops and 2–4 day sightseeing packages.`,
  },
  {
    q: "Do you offer Raipur to Jagdalpur and Bastar Chitrakote Waterfall cab packages?",
    a: `Yes. Raipur to Jagdalpur (~300 km via NH-30, starting @ ${
      FARE_RAIPUR_JAGDALPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }) is one of our flagship routes for NMDC Nagarnar visitors and families touring Chitrakote Waterfall, Tirathgarh, Kanker, Kondagaon, and Dantewada.`,
  },
  {
    q: "Can travellers coming to Chhattisgarh from Delhi, Mumbai, Kolkata, Bangalore, or Hyderabad pre-book a cab at Raipur Airport?",
    a: "Absolutely. Inbound travellers arriving at Raipur Airport from anywhere in India can pre-book a verified chauffeur-driven car for multi-day Chhattisgarh darshan, corporate plant visits, or direct intercity drops.",
  },
  {
    q: "Do you provide local hourly car rental in Raipur (4hr/40km & 8hr/80km)?",
    a: "Yes. Keep an AC Dzire, Ertiga, or Innova Crysta with driver in Raipur for 4 Hours / 40 Km, 8 Hours / 80 Km, or 12 Hours / 120 Km for Nava Raipur Mantralaya meetings, AIIMS hospital visits, and local shopping.",
  },
  {
    q: "Is GST billing available for corporate & industrial cab bookings in Raipur?",
    a: "Yes, we provide GST-compliant invoices and monthly car attachments for companies in Siltara, Urla, Nava Raipur, banks, and PSU contractors.",
  },
  {
    q: "Can I book an interstate taxi from Raipur to Nagpur, Sambalpur, Jharsuguda, Ranchi, Varanasi, or Ayodhya?",
    a: "Yes. All our commercial vehicles carry valid interstate permits for Maharashtra (Nagpur, Gondia), Odisha (Sambalpur, Jharsuguda, Bargarh), Jharkhand (Ranchi, Garhwa), Madhya Pradesh (Amarkantak, Jabalpur, Ujjain), and Uttar Pradesh (Varanasi, Ayodhya, Prayagraj).",
  },
];

/* =========================================================
   MOBILE EXPANDABLE FLOATING ACTIONS (WHATSAPP + CALL)
========================================================= */

function ExpandableFloatingActions() {
  const message = waLink(
    "Hello Khatu Rides, I want to book a cab from Raipur. Please share available vehicle options and fare."
  );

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

      <div className="absolute bottom-16 right-0 flex w-48 flex-col gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-2xl backdrop-blur-xl">
        <a
          href={`tel:+91${RAIPUR_PHONE}`}
          className="flex h-11 items-center gap-2.5 rounded-xl bg-orange-500 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <Phone size={15} fill="currentColor" />
          </span>
          <div className="leading-tight">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-100">
              Raipur Desk
            </span>
            <span>{RAIPUR_PHONE}</span>
          </div>
        </a>

        <a
          href={message}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center gap-2.5 rounded-xl bg-[#25D366] px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <WhatsAppIcon size={17} />
          </span>
          <div className="leading-tight">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-100">
              Instant Quote
            </span>
            <span>WhatsApp</span>
          </div>
        </a>
      </div>
    </details>
  );
}

/* =========================================================
   SEO, AEO & GEO METADATA (NON-WWW CANONICAL + STARTING FARE)
========================================================= */

export const metadata: Metadata = {
  title: `Raipur Taxi Service @ ₹${SEDAN_RATE}/km | Mana Airport & One-Way Outstation Cabs`,
  description: `Book 24/7 Raipur Taxi Service & Swami Vivekananda Airport (Mana) cabs starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with ${BUSINESS_NAME}. One-way fares from Raipur to Bilaspur (${
    FARE_RAIPUR_BILASPUR?.startingFareFormatted ?? ""
  }), Korba (${
    FARE_RAIPUR_KORBA?.startingFareFormatted ?? ""
  }) & Jagdalpur (${
    FARE_RAIPUR_JAGDALPUR?.startingFareFormatted ?? ""
  }) with zero hidden charges. Call +91 92441 37353.`,
  keywords: [
    "Raipur taxi service",
    "best taxi service in Raipur",
    "Raipur cab service",
    "Raipur taxi booking",
    "Raipur airport taxi",
    "Swami Vivekananda Airport Mana cab",
    "Raipur one way cab",
    "Raipur outstation taxi",
    "Raipur to Bilaspur taxi",
    "Raipur to Korba taxi",
    "Raipur to Raigarh taxi",
    "Raipur to Ambikapur taxi",
    "Raipur to Jagdalpur taxi",
    "Raipur to Durg Bhilai taxi",
    "Raipur to Rajnandgaon taxi",
    "Raipur to Dhamtari taxi",
    "Raipur to Sambalpur cab",
    "Raipur railway station taxi",
    "Telibandha Tatibandh Shankar Nagar VIP Road Raipur cab",
    "Nava Raipur Atal Nagar taxi service",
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
    "geo.placename": "Raipur, Mana Airport, Nava Raipur, Chhattisgarh, India",
    "geo.position": "21.2514;81.6296",
    ICBM: "21.2514, 81.6296",
  },
  openGraph: {
    title: `Raipur Taxi Service @ ₹${SEDAN_RATE}/km | Mana Airport & Chhattisgarh Outstation Cabs - Khatu Rides`,
    description:
      "24/7 one-way, round-trip, Mana Airport & railway station cabs from Raipur to Bilaspur, Korba, Raigarh, Ambikapur, Jagdalpur & Bhilai with zero hidden charges.",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. Raipur Taxi Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Raipur Taxi Service | Mana Airport & One-Way Cabs - Khatu Rides`,
    description: `Book 24/7 AC cabs starting @ ₹${SEDAN_RATE}/km from Raipur to Bilaspur, Korba, Raigarh, Ambikapur, Jagdalpur & Bhilai.`,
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
      name: `Raipur Taxi Service @ ₹${SEDAN_RATE}/km | Mana Airport & One-Way Outstation Cabs`,
      description:
        "24/7 Raipur taxi service, Swami Vivekananda Airport (Mana) transfers, and one-way outstation cabs across Chhattisgarh.",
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
          name: "Taxi Service in Raipur",
          item: `${SITE_URL}/taxi-service-in-raipur`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Raipur Cabs & Outstation Hub",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${PAGE_URL}#business`,
      name: "Khatu Rides Travels Co. - Raipur Taxi & Airport Hub",
      url: PAGE_URL,
      telephone: `+91-${RAIPUR_PHONE}`,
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
        streetAddress: "Mana Airport & Station Road Hub",
        addressLocality: "Raipur",
        addressRegion: "Chhattisgarh",
        postalCode: "492001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 21.2514,
        longitude: 81.6296,
      },
      areaServed: [
        { "@type": "City", name: "Raipur" },
        { "@type": "Place", name: "Swami Vivekananda Airport, Mana, Raipur" },
        { "@type": "Place", name: "Nava Raipur Atal Nagar" },
        { "@type": "Place", name: "Telibandha, Raipur" },
        { "@type": "Place", name: "Tatibandh, Raipur" },
        { "@type": "Place", name: "Shankar Nagar, Raipur" },
        { "@type": "Place", name: "VIP Road, Raipur" },
        { "@type": "City", name: "Bilaspur" },
        { "@type": "City", name: "Korba" },
        { "@type": "City", name: "Raigarh" },
        { "@type": "City", name: "Ambikapur" },
        { "@type": "City", name: "Jagdalpur" },
        { "@type": "City", name: "Durg" },
        { "@type": "City", name: "Bhilai" },
        { "@type": "City", name: "Rajnandgaon" },
        { "@type": "City", name: "Dhamtari" },
        { "@type": "City", name: "Mahasamund" },
        { "@type": "City", name: "Sambalpur" },
        { "@type": "City", name: "Jharsuguda" },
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
      name: "Raipur Taxi, Mana Airport & Outstation Cab Service",
      serviceType: "Taxi & Outstation Cab Service",
      url: PAGE_URL,
      provider: {
        "@id": `${PAGE_URL}#business`,
      },
      areaServed: [
        { "@type": "City", name: "Raipur" },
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

export default function RaipurCabPage() {
  const heroWhatsApp = waLink(
    "Hello Khatu Rides, I need a cab from Raipur to a Chhattisgarh destination. Please share available vehicle options and fare."
  );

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
                href="/taxi-service-in-raipur"
                className="hover:text-amber-300 transition-colors"
              >
                Raipur Taxi
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-amber-300">
                Raipur Outstation &amp; Airport Hub
              </span>
            </nav>

            {/* Headline & Trust Pills */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin text-amber-300"
                  style={{ animationDuration: "8s" }}
                />
                Raipur Taxi Service • Starts @ ₹{SEDAN_RATE}/km • Mana Airport &amp; All CG
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Raipur Taxi Service &amp;{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Instant Cab Fare Estimator
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                Book 24/7 one-way cabs starting @ ₹{SEDAN_RATE}/km (Dzire), ₹
                {ERTIGA_RATE}/km (Ertiga) &amp; ₹{CRYSTA_RATE}/km (Crysta),
                round trips &amp; Swami Vivekananda Airport (Mana) pickups from
                Raipur to Bilaspur, Korba, Raigarh, Ambikapur, Jagdalpur &amp;
                Durg-Bhilai.
              </p>

              {/* Quick Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={`tel:+91${RAIPUR_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-xs font-black text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Raipur Desk: {RAIPUR_PHONE_DISPLAY}
                </a>
                <a
                  href={`tel:+91${KORBA_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-xs font-black text-white backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <Phone size={15} className="text-amber-300" />
                  Korba Desk: {KORBA_PHONE_DISPLAY}
                </a>
                <a
                  href={heroWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-black text-white shadow-lg shadow-emerald-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  <WhatsAppIcon size={17} />
                  WhatsApp Booking
                </a>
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
                ["24×7", "Mana Airport & Station"],
                ["50+", "CG & Interstate Hubs"],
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
            MAJOR CHHATTISGARH HUBS CONNECTED FROM RAIPUR
        ===================================================== */}
        <section className="bg-[#fffaf5] py-14 sm:py-20" id="major-hubs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-800">
                <Route className="h-3.5 w-3.5" /> Raipur Outstation Network
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Raipur to{" "}
                <span className="text-orange-600">
                  Major Chhattisgarh Hubs &amp; Sub-Districts
                </span>
              </h2>

              <p className="mt-3 text-sm font-medium leading-7 text-slate-600 sm:text-base">
                As Chhattisgarh&apos;s central aviation, railway, medical, and
                commercial capital, Raipur connects directly to every major city
                and industrial township. Click any route or sub-hub below for
                instant cab details.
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
                            className="mt-0.5 block text-xl font-black text-slate-950 hover:text-orange-600 transition-colors"
                          >
                            Raipur → {hub.name}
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
                      <span className="rounded-lg bg-orange-50 px-2.5 py-1 text-orange-800 border border-orange-200/70">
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
                    <a
                      href={waLink(
                        `Hello Khatu Rides, I need a cab from Raipur to ${hub.name}${
                          hub.startingFare
                            ? ` (Starting @ ${hub.startingFare})`
                            : ""
                        }. Please share available vehicles and one-way/round-trip fare.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-orange-500 text-xs font-black text-white shadow-xs transition hover:bg-orange-600"
                    >
                      Book {hub.name}
                      <ArrowRight size={13} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            SUB-HUBS & CORRIDOR COVERAGE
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
                    Raipur Sub-Hub Coverage
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  Whether your trip starts at Swami Vivekananda Airport (Mana),
                  Nava Raipur Mantralaya, AIIMS Tatibandh, or Siltara–Urla
                  industrial belt, we arrange doorstep pickup to any district,
                  town, plant gate, or railway station across Chhattisgarh.
                </p>

                <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/80 p-5">
                  <p className="text-xs font-black text-slate-950">
                    Need a pickup from a specific colony, hotel, or plant gate?
                  </p>
                  <p className="mt-1 text-xs font-medium leading-5 text-slate-600">
                    Send your exact pickup &amp; drop location on WhatsApp for
                    an instant quote.
                  </p>
                  <a
                    href={heroWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-black text-white shadow-xs transition hover:bg-emerald-600"
                  >
                    <WhatsAppIcon size={16} />
                    Send Route on WhatsApp
                  </a>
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
              {/* MANA AIRPORT */}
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
                    Swami Vivekananda Airport (Mana) Pickup &amp; Drop
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Arriving at Raipur Airport from Delhi, Mumbai, Kolkata,
                    Bangalore, Hyderabad, or Pune? Pre-book a punctual AC cab
                    for Raipur city, Bhilai, Bilaspur, Korba, Raigarh, or
                    Jagdalpur.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Terminal Arrival Pickup",
                      "On-Time Flight Drop",
                      "Raipur Airport → Korba",
                      "Raipur Airport → Bilaspur",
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
                    <a
                      href={waLink(
                        "Hello Khatu Rides, I need a Raipur Airport (Mana) cab. Please share vehicle availability and fare."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                    >
                      Book Airport Cab
                      <ArrowRight size={14} />
                    </a>
                    <Link
                      href="/airport-taxi/raipur-airport-to-korba"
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
                    Raipur Junction &amp; Inter-Station Cab Service
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Doorstep pickup from Raipur Railway Station (Platform 1 /
                    Gudhiyari side) and direct transfers to Bilaspur Junction,
                    Uslapur, Durg, Bhilai Power House, Korba &amp; Jharsuguda.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Raipur Junction Pickup",
                      "Bilaspur & Uslapur Drop",
                      "Durg & Bhilai Station",
                      "Korba & Champa Transfer",
                    ].map((item) => (
                      <div
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-3 text-[11px] font-bold text-slate-200"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <a
                    href={waLink(
                      "Hello Khatu Rides, I need a railway station cab from Raipur Junction. Please share availability."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 text-xs font-black text-white transition hover:bg-emerald-600"
                  >
                    Book Station Transfer
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            COMPLETE CAB SERVICES FROM RAIPUR
        ===================================================== */}
        <section className="bg-white py-14 sm:py-18" id="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Complete Mobility Solutions
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Taxi &amp; Car Rental Services{" "}
                <span className="text-orange-600">in Raipur</span>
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
            LOCAL RAIPUR PICKUP AREAS (21+ COLONIES & HUBS)
        ===================================================== */}
        <section className="border-t border-slate-200 bg-[#fffaf5] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Doorstep Pickup Network
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Raipur Local{" "}
                  <span className="text-orange-600">
                    Pickup Colonies &amp; Hubs
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  We cover every residential colony, commercial market, hospital,
                  hotel, and industrial belt across Raipur and Nava Raipur Atal
                  Nagar 24/7.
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
                  <span className="text-orange-600">Raipur Cab</span>
                </h2>
              </div>

              <a
                href={heroWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-xs font-black text-white transition hover:bg-slate-800"
              >
                Check Live Car Availability
                <ArrowRight size={14} />
              </a>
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
                      alt={`${vehicle.name} taxi service in Raipur`}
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

                    <a
                      href={waLink(
                        `Hello Khatu Rides, I need a ${vehicle.name} from Raipur. Please share availability and fare.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-xs font-black text-white transition hover:bg-emerald-600"
                    >
                      <WhatsAppIcon size={17} />
                      Book{" "}
                      {vehicle.name
                        .replace("Maruti Suzuki ", "")
                        .replace("Toyota ", "")}
                    </a>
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
                Trusted Across Chhattisgarh
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Why Travellers Choose{" "}
                <span className="text-orange-600">Khatu Rides in Raipur</span>
              </h2>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Verified Chauffeurs",
                  text: "Background-checked, polite highway drivers familiar with all CG & interstate routes.",
                },
                {
                  icon: WalletCards,
                  title: "Transparent Fares",
                  text: `Starts @ ₹${SEDAN_RATE}/km with clear fixed one-way quotes upfront with zero hidden toll or night surprises.`,
                },
                {
                  icon: Clock3,
                  title: "24/7 Punctual Pickup",
                  text: "Dedicated Raipur & Korba dispatch desks for early-morning flights & late-night trains.",
                },
                {
                  icon: Zap,
                  title: "GST Corporate Billing",
                  text: "Proper GST invoices for business travellers, PSU officials, and corporate accounts.",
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
                  What Our Raipur &amp; Chhattisgarh Passengers Say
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
            HIGH-CTR AEO & GEO FAQs (10 TARGETED QUERIES)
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
                Raipur Taxi &amp; Outstation Cab FAQs
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-600">
                Everything you need to know about booking one-way cabs, Mana
                Airport pickups, hourly rentals, and intercity taxis from
                Raipur.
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
                Book Your Raipur Taxi in Under 2 Minutes
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-300">
                Bilaspur, Korba, Raigarh, Ambikapur, Jagdalpur, Durg-Bhilai,
                Rajnandgaon, Dhamtari, Mahasamund, or Swami Vivekananda Airport
                — call or WhatsApp our 24/7 dispatch desk now.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={`tel:+91${RAIPUR_PHONE}`}
                  className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-orange-500 px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-orange-600"
                >
                  <Phone size={18} fill="currentColor" />
                  Call {RAIPUR_PHONE_DISPLAY}
                </a>

                <a
                  href={heroWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-emerald-600"
                >
                  <WhatsAppIcon size={20} />
                  WhatsApp Booking
                </a>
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