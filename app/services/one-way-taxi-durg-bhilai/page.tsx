// app/cabs/durg-bhilai/page.tsx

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
   SITE & DURG-BHILAI HUB CONFIGURATION (SYNCED WITH app/layout.tsx)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/cabs/durg-bhilai`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";

// Raipur Airport & Central CG Hub Desk handles Durg, Bhilai, Raipur, Rajnandgaon & Jagdalpur
const DURG_BHILAI_DESK_PHONE = "9244137353";
const DURG_BHILAI_DESK_DISPLAY = "+91 92441 37353";
const KORBA_PHONE = "9893694232";
const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const WHATSAPP = "919244137353";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const SEDAN_RATE = ENGINE_VEHICLES.sedan.oneWayB2CRate;
const ERTIGA_RATE = ENGINE_VEHICLES.ertiga.oneWayB2CRate;
const CRYSTA_RATE = ENGINE_VEHICLES.crysta.oneWayB2CRate;

// Live Central Fare Engine Computation for Top Durg-Bhilai Corridors
const FARE_BHILAI_RAIPUR = getRouteFareSummary(
  "bhilai",
  "raipur",
  "Bhilai",
  "Raipur"
);
const FARE_BHILAI_AIRPORT = getRouteFareSummary(
  "bhilai",
  "raipur-airport",
  "Bhilai",
  "Raipur Airport"
);
const FARE_BHILAI_KORBA = getRouteFareSummary(
  "bhilai",
  "korba",
  "Bhilai",
  "Korba"
);
const FARE_BHILAI_NAGPUR = getRouteFareSummary(
  "bhilai",
  "nagpur",
  "Bhilai",
  "Nagpur"
);
const FARE_BHILAI_GARHWA = getRouteFareSummary(
  "bhilai",
  "garhwa",
  "Bhilai",
  "Garhwa"
);

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

const DEFAULT_WHATSAPP_MESSAGE =
  "Namaste Khatu Rides Travels Co., mujhe Durg-Bhilai se taxi book karni hai. Please available vehicles aur one-way/round-trip fare details share karein.";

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
   MAJOR CHHATTISGARH & INTERSTATE HUBS CONNECTED FROM DURG-BHILAI
========================================================= */

const MAJOR_HUBS = [
  {
    name: "Raipur & Mana Airport",
    slug: "raipur",
    distance: FARE_BHILAI_AIRPORT
      ? `${FARE_BHILAI_AIRPORT.distanceLabel} • ${FARE_BHILAI_AIRPORT.durationLabel}`
      : "~35 - 52 km • ~45 - 65 mins",
    startingFare:
      FARE_BHILAI_RAIPUR?.startingFareFormatted ??
      FARE_BHILAI_AIRPORT?.startingFareFormatted ??
      null,
    highway: "via NH-53 (Kumhari & Tatibandh)",
    region: "Capital & Airport Corridor",
    routeHref: "/cab-service/bhilai-to-raipur",
    description:
      "Rapid 24/7 Durg & Bhilai to Swami Vivekananda Airport (Mana), Raipur Junction, AIIMS Tatibandh & Nava Raipur Mantralaya one-way and round-trip cabs.",
    subHubs: [
      {
        label: "Raipur Airport",
        href: "/airport-taxi/bhilai-to-raipur-airport",
      },
      {
        label: "Durg → Airport",
        href: "/airport-taxi/durg-to-raipur-airport",
      },
      { label: "Naya Raipur", href: "/taxi-service-in-naya-raipur" },
      { label: "Raipur Taxi", href: "/taxi-service-in-raipur" },
    ],
  },
  {
    name: "Bilaspur & High Court",
    slug: "bilaspur",
    distance: "~155 - 165 km • ~3 hrs",
    startingFare: null,
    highway: "via Raipur Bypass & NH-130",
    region: "Judicial & Railway Hub",
    routeHref: "/cab-service/bhilai-to-bilaspur",
    description:
      "Comfortable Durg-Bhilai to Bilaspur one-way & same-day return cabs for Chhattisgarh High Court (Bodri), Bilaspur Junction, Uslapur & Apollo Hospital.",
    subHubs: [
      { label: "Bilaspur City", href: "/taxi-service-in-bilaspur" },
      { label: "Uslapur Station", href: "/taxi-service-in-uslapur" },
      { label: "Bemetara", href: "/taxi-service-in-bemetara" },
      { label: "Mungeli", href: "/taxi-service-in-mungeli" },
    ],
  },
  {
    name: "Korba & BALCO Belt",
    slug: "korba",
    distance: FARE_BHILAI_KORBA
      ? `${FARE_BHILAI_KORBA.distanceLabel} • ${FARE_BHILAI_KORBA.durationLabel}`
      : "~240 - 245 km • ~5 hrs",
    startingFare: FARE_BHILAI_KORBA?.startingFareFormatted ?? null,
    highway: "via Bilaspur NH-130 & Champa",
    region: "Power & Industrial Corridor",
    routeHref: "/cab-service/bhilai-to-korba",
    description:
      "Direct Durg-Bhilai to Korba one-way cab with zero return fare for NTPC Jamnipali, Vedanta BALCO, SECL Dipka/Gevra/Kusmunda & Bus Stand Road.",
    subHubs: [
      { label: "Korba Taxi", href: "/taxi-service-in-korba" },
      { label: "BALCO", href: "/taxi-service-in-balco" },
      { label: "Dipka", href: "/taxi-service-in-dipka" },
      { label: "Gevra", href: "/taxi-service-in-gevra" },
      { label: "Champa", href: "/taxi-service-in-champa" },
    ],
  },
  {
    name: "Rajnandgaon & Dongargarh",
    slug: "rajnandgaon",
    distance: "~32 - 68 km • ~45 - 85 mins",
    startingFare: null,
    highway: "via NH-53 (Pulgaon & Somni)",
    region: "Western CG & Temple Circuit",
    routeHref: "/cab-service/durg-to-rajnandgaon",
    description:
      "Fast Durg & Bhilai to Rajnandgaon and Maa Bamleshwari Temple (Dongargarh) darshan round-trip & one-way cabs.",
    subHubs: [
      { label: "Rajnandgaon", href: "/taxi-service-in-rajnandgaon" },
      { label: "Dongargarh", href: "/taxi-service-in-dongargarh" },
      { label: "Balod", href: "/taxi-service-in-balod" },
    ],
  },
  {
    name: "Nagpur & Gondia (MH)",
    slug: "nagpur",
    distance: FARE_BHILAI_NAGPUR
      ? `${FARE_BHILAI_NAGPUR.distanceLabel} • ${FARE_BHILAI_NAGPUR.durationLabel}`
      : "~245 km • ~4.5 - 5 hrs",
    startingFare: FARE_BHILAI_NAGPUR?.startingFareFormatted ?? null,
    highway: "via Rajnandgaon, Deori & NH-53",
    region: "Maharashtra Interstate Highway",
    routeHref: "/outstation-cabs/bhilai-to-nagpur",
    description:
      "Direct interstate one-way & round-trip AC cabs from Durg & Bhilai to Nagpur Airport (Dr. Babasaheb Ambedkar), Nagpur Station, AIIMS Nagpur & Gondia.",
    subHubs: [
      { label: "Nagpur Outstation", href: "/outstation-cabs/durg-to-nagpur" },
      { label: "Gondia", href: "/outstation-cabs/bhilai-to-gondia" },
      { label: "Jabalpur", href: "/outstation-cabs/bhilai-to-jabalpur" },
    ],
  },
  {
    name: "Kawardha & Bhoramdeo",
    slug: "kawardha",
    distance: "~115 - 135 km • ~2.5 hrs",
    startingFare: null,
    highway: "via Bemetara & Kawardha Road",
    region: "Weekend Heritage & Temple Tour",
    routeHref: "/tourist-taxi/bhilai-to-bhoramdeo",
    description:
      "Same-day family tour & pilgrimage cabs from Durg-Bhilai to Kawardha, Bhoramdeo Temple, Saroda Dadar & Chilpi Valley.",
    subHubs: [
      { label: "Bhoramdeo Tour", href: "/tourist-taxi/bhilai-to-bhoramdeo" },
      { label: "Kawardha", href: "/taxi-service-in-kawardha" },
      { label: "Bemetara", href: "/taxi-service-in-bemetara" },
    ],
  },
  {
    name: "Jagdalpur & Bastar",
    slug: "jagdalpur",
    distance: "~325 km • ~6.5 hrs",
    startingFare: null,
    highway: "via Dhamtari, Kanker & Keshkal (NH-30)",
    region: "Bastar & Chitrakote Gateway",
    routeHref: "/cab-service/bhilai-to-jagdalpur",
    description:
      "Outstation AC SUVs & sedans from Durg-Bhilai to Kanker, Kondagaon, Jagdalpur, NMDC Nagarnar, Chitrakote & Tirathgarh Waterfalls.",
    subHubs: [
      { label: "Dhamtari", href: "/taxi-service-in-dhamtari" },
      { label: "Kanker", href: "/taxi-service-in-kanker" },
      { label: "Kondagaon", href: "/taxi-service-in-kondagaon" },
      { label: "Jagdalpur", href: "/taxi-service-in-jagdalpur" },
    ],
  },
  {
    name: "Raigarh, Sambalpur & Jharsuguda",
    slug: "raigarh",
    distance: "~285 - 350 km • ~5.5 - 6.5 hrs",
    startingFare: null,
    highway: "via Raipur, Saraipali & NH-53",
    region: "Eastern Industrial & Odisha Belt",
    routeHref: "/cab-service/bhilai-to-raigarh",
    description:
      "Long-distance one-way & round-trip cabs from Durg-Bhilai to JSPL Raigarh, Bargarh, Sambalpur & Jharsuguda Airport.",
    subHubs: [
      { label: "Raigarh", href: "/taxi-service-in-raigarh" },
      { label: "Sambalpur", href: "/taxi-service-in-sambalpur" },
      { label: "Jharsuguda", href: "/taxi-service-in-jharsuguda" },
    ],
  },
  {
    name: "Ambikapur & Mainpat",
    slug: "ambikapur",
    distance: FARE_BHILAI_GARHWA
      ? `${FARE_BHILAI_GARHWA.distanceLabel} • ${FARE_BHILAI_GARHWA.durationLabel}`
      : "~375 km • ~7.5 hrs",
    startingFare: FARE_BHILAI_GARHWA?.startingFareFormatted ?? null,
    highway: "via Bilaspur, Katghora & NH-130",
    region: "North CG & Hill Station Tour",
    routeHref: "/cab-service/bhilai-to-ambikapur",
    description:
      "Multi-day family tour packages & one-way cabs from Durg-Bhilai to Mainpat Hill Station, Ambikapur & Garhwa.",
    subHubs: [
      { label: "Ambikapur", href: "/taxi-service-in-ambikapur" },
      { label: "Mainpat", href: "/taxi-service-in-mainpat" },
      { label: "Garhwa", href: "/outstation-cabs/bhilai-to-garhwa" },
    ],
  },
];

/* =========================================================
   DURG-BHILAI SUB-HUB & LOCAL COVERAGE
========================================================= */

const SUB_HUBS = [
  {
    name: "Bhilai Steel Plant & Sectors",
    places:
      "BSP Main Gate & Plant • Sector 1 to Sector 10 • Civic Centre • Maroda • Bhilai Nagar Station • Hospital Sector",
  },
  {
    name: "Supela, Nehru Nagar & Smriti Nagar",
    places:
      "Supela Chowk • Nehru Nagar East & West • Smriti Nagar • Junwani • Surya Treasure Island Mall • Kohka",
  },
  {
    name: "Power House, Charoda & Kumhari",
    places:
      "Power House Railway Station • Bhilai-3 • Charoda • Kumhari Toll Plaza • Khursipar • Chhaoni",
  },
  {
    name: "Central Durg City & Junction",
    places:
      "Durg Railway Junction • Pulgaon Chowk • Padmanabhpur • Malviya Nagar • Station Road • Indira Market",
  },
  {
    name: "South Durg, Risali & Borai",
    places:
      "Risali Sector • Borsi • Utai • Borai Industrial Area • Anjora • Nagpura Jain Temple • Dhamdha Road",
  },
  {
    name: "Educational & Institutional Hubs",
    places:
      "IIT Bhilai (Kutelabhata) • CSVTU Newai • BIT Durg • Rungta College • Shankaracharya Technical Campus Junwani",
  },
];

/* =========================================================
   SERVICES (LINKED TO DEDICATED SERVICE PAGES)
========================================================= */

const SERVICES = [
  {
    icon: Route,
    title: "One-Way Taxi Service",
    href: "/one-way-taxi/bhilai",
    description: `Pay strictly for one side from Durg & Bhilai starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with zero return fare.`,
  },
  {
    icon: Plane,
    title: "Raipur Airport Taxi (Mana)",
    href: "/airport-taxi/bhilai-to-raipur-airport",
    description:
      "24/7 punctual airport pickups & drops between Durg-Bhilai and Swami Vivekananda Airport (Mana) for early-morning & late-night flights.",
  },
  {
    icon: Car,
    title: "Local Hourly Car Rental",
    href: "/car-rental/bhilai",
    description:
      "Book 4hr/40km, 8hr/80km & 12hr/120km chauffeur-driven AC cabs across Durg & Bhilai for BSP visits, weddings & shopping.",
  },
  {
    icon: TrainFront,
    title: "Durg & Power House Station Cab",
    href: "/taxi-service-in-durg",
    description:
      "Instant doorstep pickups from Durg Junction, Bhilai Power House & Bhilai Nagar Station to any sector, hotel, or outstation city.",
  },
  {
    icon: Building2,
    title: "Corporate, BSP & Borai Fleet",
    href: "/corporate-taxi/bhilai",
    description:
      "GST-compliant invoicing and monthly car attachments for Bhilai Steel Plant (BSP) vendors, Hathkhoj, Borai & IIT Bhilai.",
  },
  {
    icon: Factory,
    title: "Interstate Outstation Cabs",
    href: "/outstation-cabs/bhilai-to-nagpur",
    description:
      "All-India commercial permit AC sedans & SUVs from Durg-Bhilai to Nagpur, Gondia, Jabalpur, Sambalpur, Bastar & Mainpat.",
  },
];

/* =========================================================
   TRAVEL INTENTS & LOCAL AREAS
========================================================= */

const TRAVEL_INTENTS = [
  { label: "Bhilai Taxi Service", href: "/taxi-service-in-bhilai" },
  { label: "Durg Taxi Service", href: "/taxi-service-in-durg" },
  { label: "Bhilai to Raipur Cab", href: "/cab-service/bhilai-to-raipur" },
  { label: "Durg to Raipur Taxi", href: "/cab-service/durg-to-raipur" },
  {
    label: "Bhilai to Raipur Airport",
    href: "/airport-taxi/bhilai-to-raipur-airport",
  },
  {
    label: "Durg to Raipur Airport",
    href: "/airport-taxi/durg-to-raipur-airport",
  },
  { label: "Bhilai to Bilaspur Taxi", href: "/cab-service/bhilai-to-bilaspur" },
  { label: "Bhilai to Korba Cab", href: "/cab-service/bhilai-to-korba" },
  { label: "Bhilai to Nagpur Cab", href: "/outstation-cabs/bhilai-to-nagpur" },
  { label: "Local Hourly Rental", href: "/car-rental/bhilai" },
  { label: "Corporate B2B Taxi", href: "/corporate-taxi/bhilai" },
];

const LOCAL_AREAS = [
  "Durg Railway Junction",
  "Supela Bhilai",
  "Civic Centre Bhilai",
  "Nehru Nagar Bhilai",
  "Power House Station",
  "Smriti Nagar & Junwani",
  "Risali Sector",
  "BSP Township Sectors 1-10",
  "Bhilai-3 & Charoda",
  "Kumhari",
  "Padmanabhpur Durg",
  "Pulgaon Chowk Durg",
  "Malviya Nagar Durg",
  "Borsi & Utai",
  "IIT Bhilai Kutelabhata",
  "Borai Industrial Area",
  "Hathkhoj Industrial Area",
  "Anjora & Nagpura",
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
      "BSP & Corporate VIP",
    ],
  },
];

/* =========================================================
   HIGH-CTR AEO & GEO FAQs (8 DETAILED QUESTIONS)
========================================================= */

const FAQS = [
  {
    q: "How much is the taxi fare from Durg & Bhilai to Raipur and Swami Vivekananda Airport (Mana)?",
    a: `Durg and Bhilai to Raipur city is about 35–42 km (~45–60 mins, starting @ ${
      FARE_BHILAI_RAIPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }) and to Swami Vivekananda Airport (Mana) is about 48–55 km via NH-53 (starting @ ${
      FARE_BHILAI_AIRPORT?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }). Khatu Rides Travels Co. offers 24/7 one-way drops and round-trip cabs in Swift Dzire, Ertiga, and Innova Crysta with zero hidden charges.`,
  },
  {
    q: "Do you provide 24/7 early morning & late-night airport pickups for Durg and Bhilai?",
    a: "Yes! Our Raipur Airport & Durg-Bhilai dispatch desk operates 24/7 for early-morning departures and late-night flight arrivals at Mana Airport with doorstep pickup across Supela, Nehru Nagar, Civic Centre, Risali, Smriti Nagar, Padmanabhpur, and Durg Junction.",
  },
  {
    q: "Can I book a one-way taxi from Bhilai or Durg to Bilaspur, Korba, or Rajnandgaon?",
    a: `Yes. We specialize in zero-return-fare one-way drops from Durg-Bhilai to Rajnandgaon (~32 km), Dongargarh (~68 km), Bilaspur (~155 km), Korba (~240 km, starting @ ${
      FARE_BHILAI_KORBA?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }), and Raigarh (~285 km).`,
  },
  {
    q: "Do you provide interstate cabs from Durg-Bhilai to Nagpur, Gondia, or Jabalpur?",
    a: `Yes! Nagpur is about 245 km (~4.5–5 hours) from Durg-Bhilai via NH-53 (starting @ ${
      FARE_BHILAI_NAGPUR?.startingFareFormatted ?? `₹${SEDAN_RATE}/km`
    }). All our commercial vehicles carry valid interstate permits for Maharashtra (Nagpur, Gondia) and Madhya Pradesh (Jabalpur, Amarkantak) with transparent toll & tax quotes.`,
  },
  {
    q: "Do you offer local hourly cab rental in Durg and Bhilai (4hr/40km & 8hr/80km)?",
    a: "Yes. Keep an AC sedan or SUV with driver in Durg-Bhilai for 4 Hours / 40 Km, 8 Hours / 80 Km, or 12 Hours / 120 Km for Bhilai Steel Plant (BSP) official visits, IIT Bhilai, weddings, and family functions.",
  },
  {
    q: "Which localities in Durg and Bhilai are covered for doorstep pickup?",
    a: "We cover Durg Junction, Pulgaon, Padmanabhpur, Malviya Nagar, Borsi, Supela, Nehru Nagar, Civic Centre, Power House, Risali, Smriti Nagar, Junwani, Sector 1–10, Bhilai-3, Charoda, Kumhari, and IIT Bhilai 24/7.",
  },
  {
    q: "Can I book a same-day weekend cab from Durg-Bhilai to Dongargarh or Bhoramdeo Temple?",
    a: "Yes! Same-day round-trip packages are available for Maa Bamleshwari Temple Dongargarh (~68 km) and Bhoramdeo Temple Kawardha (~130 km) in Dzire, Ertiga, and Innova Crysta.",
  },
  {
    q: "Is GST billing and monthly car rental available for corporate & BSP vendors in Bhilai-Durg?",
    a: "Yes, we provide GST-compliant invoices and monthly commercial vehicle attachments for Bhilai Steel Plant (BSP) contractors, Hathkhoj & Borai industrial units, banks, and corporate visitors.",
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
          href={`tel:+91${DURG_BHILAI_DESK_PHONE}`}
          className="flex h-11 items-center gap-2.5 rounded-xl bg-orange-500 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
            <Phone size={15} fill="currentColor" />
          </span>
          <div className="text-left leading-tight">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-100">
              Durg-Bhilai Desk
            </span>
            <span>{DURG_BHILAI_DESK_PHONE}</span>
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
  title: `Durg Bhilai Taxi Service @ ₹${SEDAN_RATE}/km | Raipur Airport, Bilaspur & Nagpur Cabs`,
  description: `Book 24/7 Durg & Bhilai Taxi Service and Raipur Airport (Mana) cabs starting @ ₹${SEDAN_RATE}/km (Dzire), ₹${ERTIGA_RATE}/km (Ertiga) & ₹${CRYSTA_RATE}/km (Crysta) with ${BUSINESS_NAME}. One-way fares from Bhilai-Durg to Raipur (${
    FARE_BHILAI_RAIPUR?.startingFareFormatted ?? ""
  }), Korba (${
    FARE_BHILAI_KORBA?.startingFareFormatted ?? ""
  }) & Nagpur (${
    FARE_BHILAI_NAGPUR?.startingFareFormatted ?? ""
  }) with zero hidden charges. Call +91 92441 37353.`,
  keywords: [
    "Durg Bhilai taxi service",
    "Bhilai taxi service",
    "Durg taxi service",
    "best taxi service in Bhilai",
    "best taxi service in Durg",
    "Bhilai to Raipur taxi",
    "Durg to Raipur taxi",
    "Bhilai to Raipur Airport cab",
    "Durg to Raipur Airport taxi",
    "Bhilai to Bilaspur taxi",
    "Bhilai to Korba cab",
    "Bhilai to Nagpur taxi",
    "Durg to Rajnandgaon Dongargarh cab",
    "Supela Nehru Nagar Civic Centre Bhilai taxi",
    "Durg railway station cab booking",
    "Bhilai corporate cab BSP",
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
    "geo.placename": "Bhilai, Durg, Supela, Nehru Nagar, Chhattisgarh, India",
    "geo.position": "21.1938;81.3509",
    ICBM: "21.1938, 81.3509",
  },
  openGraph: {
    title: `Durg Bhilai Taxi Service @ ₹${SEDAN_RATE}/km | Raipur Airport & Outstation Cabs - Khatu Rides`,
    description:
      "24/7 one-way, round-trip, Mana Airport & corporate cabs from Durg and Bhilai to Raipur, Bilaspur, Korba, Rajnandgaon & Nagpur with zero hidden charges.",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. Durg Bhilai Taxi Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Durg Bhilai Taxi Service | Raipur Airport & Outstation Cabs - Khatu Rides",
    description: `Book 24/7 AC cabs starting @ ₹${SEDAN_RATE}/km from Durg and Bhilai to Raipur Airport, Bilaspur, Korba & Nagpur.`,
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
      name: `Durg Bhilai Taxi Service @ ₹${SEDAN_RATE}/km | Raipur Airport, Bilaspur & Nagpur Cabs`,
      description:
        "24/7 Durg and Bhilai taxi service, Swami Vivekananda Airport (Mana) transfers, corporate BSP cabs, and one-way outstation taxis.",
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
          name: "Taxi Service in Bhilai",
          item: `${SITE_URL}/taxi-service-in-bhilai`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Durg-Bhilai Cabs & Twin-City Hub",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${PAGE_URL}#business`,
      name: "Khatu Rides Travels Co. - Durg & Bhilai Taxi Hub",
      url: PAGE_URL,
      telephone: `+91-${DURG_BHILAI_DESK_PHONE}`,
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
        streetAddress: "Supela, Nehru Nagar & Durg Station NH-53 Corridor",
        addressLocality: "Bhilai",
        addressRegion: "Chhattisgarh",
        postalCode: "490020",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 21.1938,
        longitude: 81.3509,
      },
      areaServed: [
        { "@type": "City", name: "Bhilai" },
        { "@type": "City", name: "Durg" },
        { "@type": "Place", name: "Supela, Bhilai" },
        { "@type": "Place", name: "Nehru Nagar, Bhilai" },
        { "@type": "Place", name: "Civic Centre, Bhilai" },
        { "@type": "Place", name: "Power House, Bhilai" },
        { "@type": "Place", name: "Risali, Bhilai" },
        { "@type": "Place", name: "Durg Railway Junction" },
        { "@type": "Place", name: "Padmanabhpur, Durg" },
        { "@type": "City", name: "Raipur" },
        { "@type": "Place", name: "Swami Vivekananda Airport, Mana, Raipur" },
        { "@type": "City", name: "Rajnandgaon" },
        { "@type": "Place", name: "Dongargarh" },
        { "@type": "City", name: "Bilaspur" },
        { "@type": "City", name: "Korba" },
        { "@type": "City", name: "Nagpur" },
        { "@type": "City", name: "Kawardha" },
        { "@type": "Place", name: "Bhoramdeo" },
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
      name: "Durg Bhilai Taxi, Raipur Airport & Outstation Cab Service",
      serviceType: "Taxi & Outstation Cab Service",
      url: PAGE_URL,
      provider: {
        "@id": `${PAGE_URL}#business`,
      },
      areaServed: [
        { "@type": "City", name: "Durg" },
        { "@type": "City", name: "Bhilai" },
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

export default function DurgBhilaiCabPage() {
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
                href="/taxi-service-in-bhilai"
                className="hover:text-amber-300 transition-colors"
              >
                Bhilai Taxi
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-amber-300">
                Durg-Bhilai Twin-City Cab Hub
              </span>
            </nav>

            {/* Headline & Trust Pills */}
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin text-amber-300"
                  style={{ animationDuration: "8s" }}
                />
                Durg-Bhilai Taxi Service • Starts @ ₹{SEDAN_RATE}/km • Mana Airport &amp; Nagpur
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Durg-Bhilai Taxi Service &amp;{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Instant Cab Fare Estimator
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                Book 24/7 one-way cabs starting @ ₹{SEDAN_RATE}/km (Dzire), ₹
                {ERTIGA_RATE}/km (Ertiga) &amp; ₹{CRYSTA_RATE}/km (Crysta) from
                Durg and Bhilai to Raipur Airport, Bilaspur, Korba, Rajnandgaon
                &amp; Nagpur.
              </p>

              {/* Quick Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <TrackedCallButton
                  href={`tel:+91${DURG_BHILAI_DESK_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-xs font-black text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Durg-Bhilai Desk: {DURG_BHILAI_DESK_DISPLAY}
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
            MAJOR CHHATTISGARH & INTERSTATE HUBS FROM DURG-BHILAI
        ===================================================== */}
        <section className="bg-[#fffaf5] py-14 sm:py-20" id="major-hubs">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-800">
                <Route className="h-3.5 w-3.5" /> Durg-Bhilai Outstation Network
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Durg &amp; Bhilai to{" "}
                <span className="text-orange-600">
                  Major Chhattisgarh Hubs &amp; Interstate Corridors
                </span>
              </h2>

              <p className="mt-3 text-sm font-medium leading-7 text-slate-600 sm:text-base">
                As Chhattisgarh&apos;s Steel &amp; Education Twin-City (Bhilai
                Steel Plant, IIT Bhilai, Durg Junction), Durg-Bhilai connects
                directly to Raipur Airport, Bilaspur, Korba, Rajnandgaon, and
                Nagpur. Click any route or sub-hub below for instant cab
                details.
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
                            Bhilai / Durg → {hub.name}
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
                        `Namaste Khatu Rides, mujhe Durg-Bhilai se ${hub.name} ke liye cab book karni hai${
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
            SUB-HUBS & DURG-BHILAI CORRIDOR COVERAGE
        ===================================================== */}
        <section className="border-y border-slate-200 bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Hyper-Local Connectivity
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Beyond Twin-City Limits:{" "}
                  <span className="text-orange-600">
                    Durg-Bhilai Sub-Hub Coverage
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  Whether your ride starts at Supela, Nehru Nagar, Civic
                  Centre, Risali, Bhilai Steel Plant (BSP), IIT Bhilai, Borai
                  Industrial Area, or Durg Railway Junction, we provide 24/7
                  doorstep pickup to any destination.
                </p>

                <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/80 p-5">
                  <p className="text-xs font-black text-slate-950">
                    Need a pickup from a specific sector, plant gate, or hostel?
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
                    Durg &amp; Bhilai to Raipur Airport (Mana) Cab
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    24/7 punctual airport drops and arrival pickups between
                    Swami Vivekananda Airport (Mana, Raipur) and Bhilai / Durg
                    via NH-53 with zero late-night surge surprises.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Bhilai → Raipur Airport",
                      "Durg → Raipur Airport",
                      "Mana Airport Pickup",
                      "Early Morning Flight Drop",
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
                        "Namaste Khatu Rides, mujhe Durg-Bhilai se Raipur Airport (Mana) ke liye cab book karni hai. Please details share karein."
                      )}
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 text-xs font-black text-slate-950 transition hover:bg-amber-300"
                    >
                      Book Airport Cab
                      <ArrowRight size={14} />
                    </TrackedWhatsAppButton>
                    <Link
                      href="/airport-taxi/bhilai-to-raipur-airport"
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
                    Durg Junction &amp; Bhilai Power House Station Cab
                  </h2>

                  <p className="mt-3 text-sm font-medium leading-6 text-slate-300">
                    Instant train-arrival pickups from Durg Railway Junction,
                    Bhilai Power House, and Bhilai Nagar Station to any sector,
                    IIT Bhilai, hotel, or outstation destination.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      "Durg Junction Pickup",
                      "Power House Station Cab",
                      "Bhilai Nagar Station",
                      "Station → Outstation Drop",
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
                      "Namaste Khatu Rides, mujhe Durg Junction / Bhilai Power House Station se cab pickup chahiye. Please availability batayein."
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
            COMPLETE CAB SERVICES FROM DURG-BHILAI
        ===================================================== */}
        <section className="bg-white py-14 sm:py-18" id="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                Complete Mobility Solutions
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Taxi &amp; Car Rental Services{" "}
                <span className="text-orange-600">in Durg &amp; Bhilai</span>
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
            LOCAL DURG-BHILAI PICKUP AREAS (18 COLONIES & HUBS)
        ===================================================== */}
        <section className="border-t border-slate-200 bg-[#fffaf5] py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  Doorstep Pickup Network
                </span>

                <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Durg-Bhilai Local{" "}
                  <span className="text-orange-600">
                    Pickup Colonies &amp; Sectors
                  </span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                  We cover every residential sector, railway station, college
                  campus, hospital, and industrial area across Durg and Bhilai
                  24/7.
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
                      Share your Google Maps pin or sector landmark for quick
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
                  <span className="text-orange-600">Durg-Bhilai Cab</span>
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
                      alt={`${vehicle.name} taxi service in Durg Bhilai`}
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
                        `Namaste Khatu Rides Travels, mujhe Durg-Bhilai se ${vehicle.name} book karni hai. Please availability aur fare share karein.`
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
                Trusted Across Twin-City &amp; CG
              </span>

              <h2 className="mt-2.5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Why Travellers Choose{" "}
                <span className="text-orange-600">
                  Khatu Rides in Durg &amp; Bhilai
                </span>
              </h2>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Verified Chauffeurs",
                  text: "Background-checked, polite highway drivers familiar with NH-53, Mana Airport & CG routes.",
                },
                {
                  icon: WalletCards,
                  title: "Zero Return Fare",
                  text: `Starts @ ₹${SEDAN_RATE}/km for one-way drops to Raipur Airport, Bilaspur, Korba, Rajnandgaon & Nagpur.`,
                },
                {
                  icon: Clock3,
                  title: "24/7 Flight & Train Sync",
                  text: "On-time pickups at Durg Junction, Power House Station & Swami Vivekananda Airport.",
                },
                {
                  icon: Zap,
                  title: "GST Corporate Billing",
                  text: "GST invoices for BSP contractors, Hathkhoj & Borai units, IIT Bhilai & corporates.",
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
                  What Our Durg-Bhilai &amp; Chhattisgarh Passengers Say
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
                Durg-Bhilai Taxi &amp; Outstation Cab FAQs
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-600">
                Everything you need to know about booking one-way cabs, Mana
                Airport pickups, hourly rentals, and outstation taxis from Durg
                and Bhilai.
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
                Book Your Durg-Bhilai Taxi in Under 2 Minutes
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-300">
                Raipur Airport, Bilaspur, Korba, Rajnandgaon, Dongargarh,
                Nagpur, Bhoramdeo, or Durg Junction — call or WhatsApp our 24/7
                dispatch desk now.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <TrackedCallButton
                  href={`tel:+91${DURG_BHILAI_DESK_PHONE}`}
                  className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-orange-500 px-7 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-orange-600"
                >
                  <Phone size={18} fill="currentColor" />
                  Call {DURG_BHILAI_DESK_DISPLAY}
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