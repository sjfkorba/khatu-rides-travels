// app/cabs/korba/page.tsx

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
   SITE & KORBA HEAD OFFICE CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/cabs/korba`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";

// Korba Head Office (Bus Stand Road) Dedicated GBP Number
const KORBA_DESK_PHONE = "9893694232";
const KORBA_DESK_DISPLAY = "+91 98936 94232";
const RAIPUR_PHONE = "9244137353";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const WHATSAPP = "919893694232";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const SEDAN_RATE = ENGINE_VEHICLES.sedan.oneWayB2CRate;
const ERTIGA_RATE = ENGINE_VEHICLES.ertiga.oneWayB2CRate;
const CRYSTA_RATE = ENGINE_VEHICLES.crysta.oneWayB2CRate;

// Live Central Fare Engine Computation for All 9 Major Korba Corridors
const FARE_KORBA_RAIPUR = getRouteFareSummary(
  "korba",
  "raipur",
  "Korba",
  "Raipur"
);
const FARE_KORBA_BILASPUR = getRouteFareSummary(
  "korba",
  "bilaspur",
  "Korba",
  "Bilaspur"
);
const FARE_KORBA_MAINPAT = getRouteFareSummary(
  "korba",
  "mainpat",
  "Korba",
  "Mainpat"
);
const FARE_KORBA_AMARKANTAK = getRouteFareSummary(
  "korba",
  "amarkantak",
  "Korba",
  "Amarkantak"
);
const FARE_KORBA_RAIGARH = getRouteFareSummary(
  "korba",
  "raigarh",
  "Korba",
  "Raigarh"
);
const FARE_KORBA_AMBIKAPUR = getRouteFareSummary(
  "korba",
  "ambikapur",
  "Korba",
  "Ambikapur"
);
const FARE_KORBA_DIPKA = getRouteFareSummary(
  "korba",
  "dipka",
  "Korba",
  "Dipka"
);
const FARE_KORBA_RANCHI = getRouteFareSummary(
  "korba",
  "ranchi",
  "Korba",
  "Ranchi"
);
const FARE_KORBA_VARANASI = getRouteFareSummary(
  "korba",
  "varanasi",
  "Korba",
  "Varanasi"
);

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Namaste Khatu Rides Travels Co., mujhe Korba se taxi book karni hai. Please vehicle availability aur one-way/round-trip fare share karein.";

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
   MAJOR CHHATTISGARH & INTERSTATE HUBS CONNECTED FROM KORBA
========================================================= */

const MAJOR_HUBS = [
  {
    name: "Raipur & Mana Airport",
    slug: "raipur",
    distance: FARE_KORBA_RAIPUR
      ? `${FARE_KORBA_RAIPUR.distanceLabel} • ${FARE_KORBA_RAIPUR.durationLabel}`
      : "~200 - 210 km • ~4 - 4.5 hrs",
    startingFare: FARE_KORBA_RAIPUR?.startingFareFormatted ?? null,
    highway: "via Champa, Bilaspur & NH-130",
    region: "Capital & Airport Corridor",
    routeHref: "/cab-service/korba-to-raipur",
    description:
      "Most booked Korba to Raipur & Swami Vivekananda Airport (Mana) one-way cab with zero return fare for flights, AIIMS visits, Mantralaya & business trips.",
    subHubs: [
      {
        label: "Korba → Raipur Airport",
        href: "/airport-taxi/korba-to-raipur-airport",
      },
      { label: "Naya Raipur", href: "/taxi-service-in-naya-raipur" },
      { label: "Bhilai", href: "/taxi-service-in-bhilai" },
      { label: "Durg", href: "/taxi-service-in-durg" },
    ],
  },
  {
    name: "Bilaspur & Uslapur",
    slug: "bilaspur",
    distance: FARE_KORBA_BILASPUR
      ? `${FARE_KORBA_BILASPUR.distanceLabel} • ${FARE_KORBA_BILASPUR.durationLabel}`
      : "~95 - 105 km • ~2 - 2.5 hrs",
    startingFare: FARE_KORBA_BILASPUR?.startingFareFormatted ?? null,
    highway: "via Pali–Katghora or Champa–Akaltara",
    region: "High Court & SECR Railway Hub",
    routeHref: "/cab-service/korba-to-bilaspur",
    description:
      "Fast 24/7 Korba to Bilaspur Junction, Uslapur Railway Station, Chakarbhata Airport, Chhattisgarh High Court (Bodri) & Apollo Hospital one-way cabs.",
    subHubs: [
      { label: "Uslapur Station", href: "/taxi-service-in-uslapur" },
      {
        label: "Bilaspur Airport",
        href: "/airport-taxi/korba-to-bilaspur-airport",
      },
      { label: "Akaltara", href: "/taxi-service-in-akaltara" },
      { label: "Ratanpur", href: "/taxi-service-in-ratanpur" },
    ],
  },
  {
    name: "Mainpat Hill Station",
    slug: "mainpat",
    distance: FARE_KORBA_MAINPAT
      ? `${FARE_KORBA_MAINPAT.distanceLabel} • ${FARE_KORBA_MAINPAT.durationLabel}`
      : "~165 km • ~3.5 - 4 hrs",
    startingFare: FARE_KORBA_MAINPAT?.startingFareFormatted ?? null,
    highway: "via Katghora, Pasan & Udaipur",
    region: "Shimla of Chhattisgarh • Weekend Tour",
    routeHref: "/tour-packages/korba-to-mainpat-tour",
    description:
      "Same-day & weekend sightseeing tour cabs from Korba to Mainpat covering Ulta Pani, Tiger Point, Fish Point, Jaljali & Tibetan Monastery.",
    subHubs: [
      { label: "Mainpat Taxi", href: "/taxi-service-in-mainpat" },
      { label: "Katghora", href: "/taxi-service-in-katghora" },
      { label: "Lakhanpur", href: "/taxi-service-in-lakhanpur" },
    ],
  },
  {
    name: "Amarkantak Pilgrimage",
    slug: "amarkantak",
    distance: FARE_KORBA_AMARKANTAK
      ? `${FARE_KORBA_AMARKANTAK.distanceLabel} • ${FARE_KORBA_AMARKANTAK.durationLabel}`
      : "~145 km • ~3.5 hrs",
    startingFare: FARE_KORBA_AMARKANTAK?.startingFareFormatted ?? null,
    highway: "via Katghora, Pali & Pendra Road",
    region: "Narmada Udgam Tour",
    routeHref: "/tour-packages/korba-to-amarkantak-tour",
    description:
      "Same-day round-trip & one-way pilgrimage cabs from Korba to Amarkantak (Narmada Kund, Kapildhara, Sonmuda & Mai Ki Bagiya) with hill drivers.",
    subHubs: [
      { label: "Amarkantak Taxi", href: "/taxi-service-in-amarkantak" },
      { label: "Pendra", href: "/taxi-service-in-pendra" },
      { label: "Gaurela", href: "/taxi-service-in-gaurela" },
    ],
  },
  {
    name: "Raigarh & Jharsuguda Airport",
    slug: "raigarh",
    distance: FARE_KORBA_RAIGARH
      ? `${FARE_KORBA_RAIGARH.distanceLabel} • ${FARE_KORBA_RAIGARH.durationLabel}`
      : "~115 - 180 km • ~2.5 - 4 hrs",
    startingFare: FARE_KORBA_RAIGARH?.startingFareFormatted ?? null,
    highway: "via Champa, Sakti & Kharsia (NH-49)",
    region: "Eastern Industrial & Odisha Airport",
    routeHref: "/cab-service/korba-to-raigarh",
    description:
      "Direct Korba to Raigarh (JSPL Jindal Nagar) and Veer Surendra Sai Airport Jharsuguda (JRG) one-way cabs for flights & corporate visits.",
    subHubs: [
      {
        label: "Jharsuguda Airport",
        href: "/airport-taxi/korba-to-jharsuguda-airport",
      },
      { label: "Champa", href: "/taxi-service-in-champa" },
      { label: "Janjgir", href: "/taxi-service-in-janjgir" },
      { label: "Sakti", href: "/taxi-service-in-sakti" },
      { label: "Kharsia", href: "/taxi-service-in-kharsia" },
    ],
  },
  {
    name: "Ambikapur & Surguja",
    slug: "ambikapur",
    distance: FARE_KORBA_AMBIKAPUR
      ? `${FARE_KORBA_AMBIKAPUR.distanceLabel} • ${FARE_KORBA_AMBIKAPUR.durationLabel}`
      : "~185 km • ~4 hrs",
    startingFare: FARE_KORBA_AMBIKAPUR?.startingFareFormatted ?? null,
    highway: "via Katghora, Pasan & Udaipur (NH-130)",
    region: "Northern Chhattisgarh Hub",
    routeHref: "/cab-service/korba-to-ambikapur",
    description:
      "Punctual Korba to Ambikapur, Darima Airport, Surajpur & SECL Bishrampur one-way and round-trip AC cabs.",
    subHubs: [
      { label: "Ambikapur Taxi", href: "/taxi-service-in-ambikapur" },
      { label: "Surajpur", href: "/taxi-service-in-surajpur" },
      { label: "Bishrampur", href: "/taxi-service-in-bishrampur" },
    ],
  },
  {
    name: "Dipka, Gevra, Kusmunda & Katghora",
    slug: "dipka",
    distance: FARE_KORBA_DIPKA
      ? `${FARE_KORBA_DIPKA.distanceLabel} • ${FARE_KORBA_DIPKA.durationLabel}`
      : "~25 - 45 km • ~40 - 60 mins",
    startingFare: FARE_KORBA_DIPKA?.startingFareFormatted ?? null,
    highway: "via Darri & Korba Industrial Belt",
    region: "SECL Coalfield & Local Belt",
    routeHref: "/cab-service/korba-to-dipka",
    description:
      "24/7 rapid local & PSU shift cabs from Korba city & Railway Station to SECL Dipka, Gevra, Kusmunda, Katghora, Chhuri & Pali.",
    subHubs: [
      { label: "Dipka Taxi", href: "/taxi-service-in-dipka" },
      { label: "Gevra Cab", href: "/taxi-service-in-gevra" },
      { label: "Kusmunda", href: "/taxi-service-in-kusmunda" },
      { label: "Katghora", href: "/taxi-service-in-katghora" },
      { label: "BALCO", href: "/taxi-service-in-balco" },
    ],
  },
  {
    name: "Ranchi, Garhwa & Jharkhand",
    slug: "ranchi",
    distance: FARE_KORBA_RANCHI
      ? `${FARE_KORBA_RANCHI.distanceLabel} • ${FARE_KORBA_RANCHI.durationLabel}`
      : "~310 - 430 km • ~7 - 9 hrs",
    startingFare: FARE_KORBA_RANCHI?.startingFareFormatted ?? null,
    highway: "via Katghora, Ambikapur & Gumla / Ramanujganj",
    region: "Jharkhand Interstate Corridor",
    routeHref: "/outstation-cabs/korba-to-ranchi",
    description:
      "Interstate commercial-permit AC cabs from Korba to Birsa Munda Airport (Ranchi), Garhwa, Daltonganj & Deoghar.",
    subHubs: [
      { label: "Korba → Ranchi", href: "/outstation-cabs/korba-to-ranchi" },
      { label: "Korba → Garhwa", href: "/outstation-cabs/korba-to-garhwa" },
      { label: "Ramanujganj", href: "/taxi-service-in-ramanujganj" },
    ],
  },
  {
    name: "Varanasi, Prayagraj & Ayodhya",
    slug: "varanasi",
    distance: FARE_KORBA_VARANASI
      ? `${FARE_KORBA_VARANASI.distanceLabel} • ${FARE_KORBA_VARANASI.durationLabel}`
      : "~500 - 680 km • Overnight / Multi-Day",
    startingFare: FARE_KORBA_VARANASI?.startingFareFormatted ?? null,
    highway: "via Ambikapur, Renukoot & Robertsganj",
    region: "UP Pilgrimage & Interstate",
    routeHref: "/outstation-cabs/korba-to-varanasi",
    description:
      "Comfortable multi-day pilgrimage & outstation cabs from Korba to Kashi Vishwanath (Varanasi), Prayagraj Sangam & Ayodhya Ram Mandir.",
    subHubs: [
      {
        label: "Korba → Varanasi",
        href: "/outstation-cabs/korba-to-varanasi",
      },
      {
        label: "Korba → Prayagraj",
        href: "/outstation-cabs/korba-to-prayagraj",
      },
      { label: "Korba → Ayodhya", href: "/outstation-cabs/korba-to-ayodhya" },
    ],
  },
];

/* =========================================================
   KORBA SUB-HUB & INDUSTRIAL PSU COVERAGE
========================================================= */

const SUB_HUBS = [
  {
    name: "Central Korba & Bus Stand Hub",
    places:
      "Bus Stand Road (Head Office) • Transport Nagar • Kosabadi • MP Nagar • Niharika Chowk • Ghantaghar • Power House Road • Rampur",
  },
  {
    name: "BALCO & NTPC Power Belt",
    places:
      "Vedanta BALCO Plant & Sector 1-5 Township • Parsabhatha • Risdi • NTPC Jamnipali • Sada Colony • Darri • CSEB East & West",
  },
  {
    name: "SECL Coalfield Corridor",
    places:
      "SECL Korba Area • Manikpur Colliery • Kusmunda • Gevra Project • Urja Nagar • Dipka Colony • Pragati Nagar • Banki Mongra",
  },
  {
    name: "Railway Stations & Highway Exits",
    places:
      "Korba Railway Station • Gevra Road Station • Urga • Champa Junction • Katghora • Chhuri • Pali • Kartala • LANCO Pathadi",
  },
  {
    name: "Korba Local Tourism & Waterfalls",
    places:
      "Sarvamangala Mandir • Satrenga Boat Club & Resort • Bukka Waterfall • Kendai Waterfall • Devpahari • Chaiturgarh Fort",
  },
  {
    name: "Corporate & PSU Monthly Fleet",
    places:
      "NTPC Jamnipali • BALCO Township • SECL Gevra/Dipka/Kusmunda • CSEB • LANCO • CSPGCL Marwa-Madwa Champa",
  },
];

/* =========================================================
   SERVICES (LINKED TO DEDICATED SERVICE PAGES)
========================================================= */

const SERVICES = [
  {
    icon: Route,
    title: "One-Way Taxi Service",
    href: "/one-way-taxi/korba",
    description: `Pay strictly for one side from Korba starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with zero return fare.`,
  },
  {
    icon: Plane,
    title: "Raipur & Jharsuguda Airport Cab",
    href: "/airport-taxi/korba-to-raipur-airport",
    description:
      "24/7 punctual airport drops & flight-tracked pickups for Swami Vivekananda Airport (Raipur), Jharsuguda (JRG) & Chakarbhata.",
  },
  {
    icon: Car,
    title: "Local Hourly & Satrenga Cabs",
    href: "/car-rental/korba",
    description:
      "Book 4hr/40km, 8hr/80km & 12hr/120km AC cabs in Korba for PSU plant visits, local errands, weddings & Satrenga–Kendai sightseeing.",
  },
  {
    icon: Building2,
    title: "NTPC, BALCO & SECL Corporate Fleet",
    href: "/corporate-taxi/korba",
    description:
      "GST-compliant invoicing and monthly commercial car attachments for NTPC Jamnipali, BALCO, SECL, CSEB & LANCO contractors.",
  },
  {
    icon: TrainFront,
    title: "Korba, Champa & Uslapur Station Cab",
    href: "/taxi-service-in-korba",
    description:
      "Instant doorstep pickups & drops for Korba Station, Champa Junction, Bilaspur Junction & Uslapur Railway Station 24/7.",
  },
  {
    icon: Factory,
    title: "Mainpat, Amarkantak & Interstate Tours",
    href: "/tour-packages",
    description:
      "Family & pilgrimage cab packages from Korba to Mainpat, Amarkantak, Varanasi, Ayodhya, Prayagraj & Ranchi.",
  },
];

/* =========================================================
   TRAVEL INTENTS & LOCAL AREAS
========================================================= */

const TRAVEL_INTENTS = [
  { label: "Korba Taxi Service", href: "/taxi-service-in-korba" },
  { label: "Korba One-Way Cab", href: "/one-way-taxi/korba" },
  { label: "Korba to Raipur Taxi", href: "/cab-service/korba-to-raipur" },
  {
    label: "Korba to Raipur Airport",
    href: "/airport-taxi/korba-to-raipur-airport",
  },
  { label: "Korba to Bilaspur Cab", href: "/cab-service/korba-to-bilaspur" },
  {
    label: "Korba to Mainpat Tour",
    href: "/tour-packages/korba-to-mainpat-tour",
  },
  {
    label: "Korba to Amarkantak Cab",
    href: "/tour-packages/korba-to-amarkantak-tour",
  },
  {
    label: "Korba to Jharsuguda Airport",
    href: "/airport-taxi/korba-to-jharsuguda-airport",
  },
  { label: "Local Hourly Rental", href: "/car-rental/korba" },
  { label: "NTPC / BALCO Corporate Taxi", href: "/corporate-taxi/korba" },
  { label: "Wedding Car Rental", href: "/wedding-taxi/korba" },
];

const LOCAL_AREAS = [
  "Bus Stand Road Korba",
  "Transport Nagar",
  "Kosabadi Korba",
  "MP Nagar",
  "Niharika Chowk",
  "Ghantaghar",
  "Power House Road",
  "Rampur",
  "Korba Railway Station",
  "BALCO Nagar & Township",
  "NTPC Jamnipali",
  "Darri & CSEB Colony",
  "Dipka & Gevra",
  "Kusmunda & Manikpur",
  "Katghora & Chhuri",
  "Urga & Sarvamangala",
  "Champa & Janjgir",
  "Satrenga & Kendai",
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
      "NTPC / BALCO VIP",
    ],
  },
];

/* =========================================================
   HIGH-CTR AEO & GEO FAQs (8 DETAILED QUESTIONS)
========================================================= */

const FAQS = [
  {
    q: "How much is the one-way taxi fare from Korba to Raipur, Mana Airport, and Bilaspur?",
    a: `At Khatu Rides Travels Co. (Bus Stand Road, Korba), you pay strictly for a single-side drop with zero return fare (including 10% B2C online discount): Korba to Bilaspur (~100 km) starts @ ${
      FARE_KORBA_BILASPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } and Korba to Raipur (~205 km) starts @ ${
      FARE_KORBA_RAIPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } in Maruti Swift Dzire, with Ertiga and Innova Crysta available 24/7 — call +91 98936 94232.`,
  },
  {
    q: "What is the distance and taxi fare from Korba to Mainpat (कोरबा से मैनपाट की दूरी कितनी है)?",
    a: `The road distance from Korba to Mainpat is about 165 km via Katghora–Pasan–Udaipur (~3.5 to 4 hours drive), starting @ ${
      FARE_KORBA_MAINPAT?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } one-way. We offer single-side drops as well as same-day and 2-day weekend Mainpat sightseeing packages in clean AC sedans and SUVs.`,
  },
  {
    q: "Do you provide 24/7 pickup across BALCO, NTPC Jamnipali, Dipka, Gevra, and Kusmunda?",
    a: "Yes! Our Korba head office provides 24/7 doorstep pickup across Bus Stand Road, Transport Nagar, Kosabadi, MP Nagar, Niharika, Ghantaghar, Power House Road, Rampur, Korba Railway Station, BALCO Township, NTPC Jamnipali, Darri, Dipka, Gevra, Kusmunda, Katghora, and Chhuri.",
  },
  {
    q: "Can I book a taxi from Korba to Jharsuguda Airport (JRG) or Raigarh?",
    a: `Yes! Korba to Raigarh (~120 km, ~2.5 hours) starts @ ${
      FARE_KORBA_RAIGARH?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } and Korba to Veer Surendra Sai Airport Jharsuguda (~180 km, ~4 hours) operates daily via Kharsia & Raigarh with valid Odisha–Chhattisgarh commercial permits.`,
  },
  {
    q: "Do you offer same-day round-trip cabs from Korba to Amarkantak or Satrenga?",
    a: `Yes! Korba to Amarkantak (~145 km, ~3.5 hours via Katghora–Pendra) starts @ ${
      FARE_KORBA_AMARKANTAK?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    } one-way, with same-day darshan packages also available. We also offer local full-day sightseeing cabs for Satrenga, Bukka Waterfall, Kendai Waterfall, and Devpahari.`,
  },
  {
    q: "Do you offer corporate & monthly car rentals with GST billing for NTPC, BALCO, SECL, and CSEB?",
    a: "Yes. Khatu Rides Travels Co. is a registered commercial cab provider supplying verified Dzire, Ertiga, and Innova Crysta vehicles on daily and monthly contracts with GST invoices for NTPC Jamnipali, BALCO, SECL, CSEB, and LANCO.",
  },
  {
    q: "Can I book an interstate cab from Korba to Ranchi, Garhwa, Varanasi, Prayagraj, or Ayodhya?",
    a: `Yes! We run direct interstate cabs from Korba via Katghora & Ambikapur to Ranchi (~430 km, starting @ ${
      FARE_KORBA_RANCHI?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }), Garhwa (~310 km), Varanasi (~505 km, starting @ ${
      FARE_KORBA_VARANASI?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }), Prayagraj (~590 km), and Ayodhya (~685 km).`,
  },
  {
    q: "How can I book a 24/7 taxi in Korba immediately?",
    a: "Call our Korba Head Office desk at +91 98936 94232 or tap the WhatsApp button on this page with your pickup colony, destination, and travel time for instant driver & vehicle confirmation.",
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
          href={`tel:+91${KORBA_DESK_PHONE}`}
          className="flex h-11 items-center gap-2.5 rounded-xl bg-orange-500 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <Phone size={15} fill="currentColor" />
          </span>
          <div className="text-left leading-tight">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-100">
              Korba Head Office
            </span>
            <span>{KORBA_DESK_PHONE}</span>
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
  title: `Korba Taxi Service @ ₹${SEDAN_RATE}/km | Raipur Airport, Bilaspur & Mainpat Cabs`,
  description: `Book 24/7 Korba Taxi Service from Bus Stand Road, BALCO, NTPC Jamnipali & Korba Station starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with ${BUSINESS_NAME}. One-way fares from Korba to Bilaspur (${
    FARE_KORBA_BILASPUR?.startingFareFormatted ?? ""
  }), Raipur (${
    FARE_KORBA_RAIPUR?.startingFareFormatted ?? ""
  }) & Mainpat (${
    FARE_KORBA_MAINPAT?.startingFareFormatted ?? ""
  }) with zero hidden charges. Call +91 98936 94232.`,
  keywords: [
    "Korba taxi service",
    "best taxi service in Korba",
    "Korba cab service",
    "Korba taxi contact number",
    "Korba to Raipur taxi",
    "Korba to Raipur Airport cab",
    "Korba to Bilaspur taxi",
    "Korba to Mainpat cab",
    "Korba to Amarkantak taxi",
    "Korba to Raigarh cab",
    "Korba to Jharsuguda Airport taxi",
    "Korba to Ambikapur taxi",
    "BALCO NTPC Jamnipali Korba taxi",
    "Dipka Gevra Kusmunda cab service",
    "Korba railway station taxi",
    "Korba one way taxi",
    BUSINESS_NAME,
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-IN": PAGE_URL,
    },
  },
  openGraph: {
    title: `Korba Taxi Service @ ₹${SEDAN_RATE}/km | Raipur Airport, Bilaspur & Mainpat Cabs - Khatu Rides`,
    description:
      "24/7 one-way, round-trip, Raipur & Jharsuguda Airport, NTPC/BALCO corporate & Mainpat tour cabs from Korba with zero hidden charges.",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. Korba Head Office Taxi Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Korba Taxi Service | Raipur Airport, Bilaspur & Mainpat Cabs - Khatu Rides",
    description: `Book 24/7 AC cabs starting @ ₹${SEDAN_RATE}/km from Korba to Raipur Airport, Bilaspur, Mainpat, Amarkantak & Raigarh.`,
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
      name: `Korba Taxi Service @ ₹${SEDAN_RATE}/km | Raipur Airport, Bilaspur & Mainpat Cabs`,
      description:
        "24/7 Korba taxi service from Bus Stand Road, BALCO, NTPC Jamnipali, Dipka & Korba Station for Raipur Airport, Bilaspur, Mainpat & Amarkantak.",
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
          name: "Taxi Service in Korba",
          item: `${SITE_URL}/taxi-service-in-korba`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Korba Cabs & Head Office Hub",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${PAGE_URL}#business`,
      name: "Khatu Rides Travels Co. - Korba Head Office Taxi Hub",
      url: PAGE_URL,
      telephone: `+91-${KORBA_DESK_PHONE}`,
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
        streetAddress: "Bus Stand Road",
        addressLocality: "Korba",
        addressRegion: "Chhattisgarh",
        postalCode: "495684",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 22.3595,
        longitude: 82.7501,
      },
      areaServed: [
        { "@type": "City", name: "Korba" },
        { "@type": "Place", name: "Bus Stand Road, Korba" },
        { "@type": "Place", name: "Transport Nagar, Korba" },
        { "@type": "Place", name: "Kosabadi, Korba" },
        { "@type": "Place", name: "MP Nagar, Korba" },
        { "@type": "Place", name: "BALCO Nagar, Korba" },
        { "@type": "Place", name: "NTPC Jamnipali, Korba" },
        { "@type": "Place", name: "Dipka, Korba" },
        { "@type": "Place", name: "Gevra, Korba" },
        { "@type": "Place", name: "Kusmunda, Korba" },
        { "@type": "Place", name: "Katghora, Korba" },
        { "@type": "City", name: "Champa" },
        { "@type": "City", name: "Bilaspur" },
        { "@type": "City", name: "Raipur" },
        { "@type": "Place", name: "Swami Vivekananda Airport, Mana, Raipur" },
        { "@type": "Place", name: "Mainpat, Surguja" },
        { "@type": "Place", name: "Amarkantak" },
        { "@type": "City", name: "Raigarh" },
        { "@type": "City", name: "Ambikapur" },
        { "@type": "City", name: "Jharsuguda" },
        { "@type": "City", name: "Ranchi" },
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
      name: "Korba Taxi, Airport Transfer & Outstation Cab Service",
      serviceType: "Taxi & Outstation Cab Service",
      url: PAGE_URL,
      provider: {
        "@id": `${PAGE_URL}#business`,
      },
      areaServed: [
        { "@type": "City", name: "Korba" },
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

export default function KorbaCabPage() {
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
                href="/taxi-service-in-korba"
                className="hover:text-amber-300 transition-colors"
              >
                Korba Taxi
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-amber-300">
                Korba Head Office &amp; Outstation Hub
              </span>
            </nav>

            {/* Headline & Trust Pills */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin text-amber-300"
                  style={{ animationDuration: "8s" }}
                />
                Korba Head Office • Starts @ ₹{SEDAN_RATE}/km • Raipur Airport &amp; Mainpat
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Korba Taxi Service &amp;{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Instant Cab Fare Estimator
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                Book 24/7 one-way cabs starting @ ₹{SEDAN_RATE}/km (Dzire), ₹
                {ERTIGA_RATE}/km (Ertiga) &amp; ₹{CRYSTA_RATE}/km (Crysta) from
                Korba (Bus Stand Road, BALCO, NTPC Jamnipali, Dipka) to Raipur
                Airport, Bilaspur, Mainpat, Amarkantak, Raigarh &amp; Jharsuguda.
              </p>

              {/* Quick Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <TrackedCallButton
                  href={`tel:+91${KORBA_DESK_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-xs font-black text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Korba Head Office: {KORBA_DESK_DISPLAY}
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
                ["4.9 ★", "72+ Google Reviews"],
                [`₹${SEDAN_RATE}/km`, "Starting One-Way Rate"],
                ["24×7", "Korba & Airport Dispatch"],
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
            MAJOR CHHATTISGARH & INTERSTATE HUBS FROM KORBA
        ===================================================== */}
        <section className="bg-[#fffaf5] py-14 sm:py-20" id="major-hubs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-800">
                <Route className="h-3.5 w-3.5" /> Korba Outstation Network
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Korba to{" "}
                <span className="text-orange-600">
                  Major Chhattisgarh Hubs, Hill Stations &amp; Airports
                </span>
              </h2>

              <p className="mt-3 text-sm font-medium leading-7 text-slate-600 sm:text-base">
                Headquartered at Bus Stand Road, Korba, Khatu Rides Travels Co.
                connects Chhattisgarh&apos;s Power &amp; Coal Capital with
                Raipur Airport, Bilaspur, Mainpat, Amarkantak, Raigarh,
                Ambikapur, Jharsuguda &amp; interstate hubs.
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
                            Korba → {hub.name}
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
                        `Namaste Khatu Rides, mujhe Korba se ${hub.name} ke liye cab book karni hai${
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
            SUB-HUBS & KORBA INDUSTRIAL CORRIDOR COVERAGE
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
                    Korba &amp; PSU Belt Coverage
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  Whether your trip starts at Bus Stand Road, Transport Nagar,
                  Kosabadi, BALCO Township, NTPC Jamnipali, SECL Dipka–Gevra–Kusmunda,
                  or Korba Railway Station, we arrange instant doorstep pickup
                  to any city or airport.
                </p>

                <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/80 p-5">
                  <p className="text-xs font-black text-slate-950">
                    Need a pickup from a specific colony, guest house, or plant gate?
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
                    Korba to Raipur, Jharsuguda &amp; Bilaspur Airport Cabs
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    24/7 punctual airport drops and flight-tracked arrival
                    pickups between Korba (BALCO, NTPC, Dipka, City) and Swami
                    Vivekananda Airport (Raipur), Jharsuguda (JRG), and
                    Chakarbhata Airport (Bilaspur).
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Korba → Raipur Airport (~215 km)",
                      "Korba → Jharsuguda Airport (~180 km)",
                      "Korba → Chakarbhata Airport",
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
                        "Namaste Khatu Rides, mujhe Korba se Airport transfer cab book karni hai. Please flight pickup/drop details share karein."
                      )}
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                    >
                      Book Airport Cab
                      <ArrowRight size={14} />
                    </TrackedWhatsAppButton>
                    <Link
                      href="/airport-taxi/korba-to-raipur-airport"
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
                    Korba Station, Champa, Bilaspur &amp; Uslapur Transfers
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Doorstep pickup &amp; drop for Korba Railway Station, Gevra
                    Road Station, Champa Junction (~42 km), Bilaspur Junction (~95
                    km), and Uslapur Station (~102 km) 24/7.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Korba Station Pickup/Drop",
                      "Korba → Champa Junction",
                      "Korba → Bilaspur Junction",
                      "Korba → Uslapur Station",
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
                      "Namaste Khatu Rides, mujhe Korba se railway station transfer cab book karni hai. Please availability batayein."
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
            COMPLETE CAB SERVICES FROM KORBA
        ===================================================== */}
        <section className="bg-white py-14 sm:py-18" id="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Complete Mobility Solutions
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Taxi &amp; Car Rental Services{" "}
                <span className="text-orange-600">in Korba, Chhattisgarh</span>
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
            LOCAL KORBA PICKUP AREAS (18 COLONIES & HUBS)
        ===================================================== */}
        <section className="border-t border-slate-200 bg-[#fffaf5] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Doorstep Pickup Network
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Korba Local{" "}
                  <span className="text-orange-600">
                    Pickup Colonies &amp; Industrial Areas
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  We cover every residential colony, market chowk, railway
                  station, PSU township, and tourist point across Korba
                  district 24/7.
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
                      Share your Google Maps pin or colony gate for quick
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
                  <span className="text-orange-600">Korba Cab</span>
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
                      alt={`${vehicle.name} taxi service in Korba`}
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
                        `Namaste Khatu Rides Travels, mujhe Korba se ${vehicle.name} book karni hai. Please availability aur fare share karein.`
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
                Trusted Across Korba &amp; CG
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Why Travellers Choose{" "}
                <span className="text-orange-600">
                  Khatu Rides in Korba
                </span>
              </h2>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Korba Head Office",
                  text: "Local dispatch at Bus Stand Road, Korba with verified, polite highway & ghat chauffeurs.",
                },
                {
                  icon: WalletCards,
                  title: "Zero Return Fare",
                  text: `Starts @ ₹${SEDAN_RATE}/km for one-way drops to Raipur Airport, Bilaspur, Raigarh & Ambikapur.`,
                },
                {
                  icon: Clock3,
                  title: "24/7 Flight & Train Sync",
                  text: "On-time pickups for early-morning Raipur/Jharsuguda flights & Champa/Uslapur trains.",
                },
                {
                  icon: Zap,
                  title: "GST Corporate Billing",
                  text: "GST invoices for NTPC Jamnipali, BALCO, SECL, CSEB & LANCO contractors.",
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
                  What Our Korba &amp; Chhattisgarh Passengers Say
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
                  4.9 / 5 (72+ Google Reviews)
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
                Korba Taxi &amp; Outstation Cab FAQs
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-600">
                Everything you need to know about booking one-way cabs, Raipur
                Airport drops, Mainpat &amp; Amarkantak tour cabs, and PSU
                corporate rentals from Korba.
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
                Book Your Korba Taxi in Under 2 Minutes
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-300">
                Raipur Airport, Bilaspur, Uslapur, Mainpat, Amarkantak,
                Raigarh, Ambikapur, Jharsuguda, or Ranchi — call or WhatsApp our
                Korba Head Office desk now.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <TrackedCallButton
                  href={`tel:+91${KORBA_DESK_PHONE}`}
                  className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-orange-500 px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-orange-600"
                >
                  <Phone size={18} fill="currentColor" />
                  Call {KORBA_DESK_DISPLAY}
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