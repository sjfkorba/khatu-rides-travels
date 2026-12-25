// app/car-rental/[city]/page.tsx

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";

import RentalHero from "@/components/RentalHero";
import { calculateLocalFare, LOCAL_PACKAGES } from "@/lib/fareCalculator";
import { PHONE } from "@/components/data";
import Navbar from "@/components/landing/Navbar";
import FloatingContact from "@/components/FloatingContact";

import {
  Briefcase,
  ShoppingBag,
  Clock,
  ChevronRight,
  Search,
  MapPin,
  ArrowRight,
  PhoneCall,
  CarFront,
  Building2,
  ShieldCheck,
  CheckCircle2,
  IndianRupee,
  MessageCircle,
  Sparkles,
  CalendarCheck,
  FileCheck2,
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
   CENTRAL FARE ENGINE HELPER FOR LOCAL RENTAL PACKAGES
========================================================= */

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function getLocalRentalSummary() {
  const pkg4hr = calculateLocalFare({
    vehicleType: "sedan",
    packageType: "4hr40km",
    actualHours: 4,
    actualKilometers: 40,
  });

  const pkg8hr = calculateLocalFare({
    vehicleType: "sedan",
    packageType: "8hr80km",
    actualHours: 8,
    actualKilometers: 80,
  });

  const pkg12hr = calculateLocalFare({
    vehicleType: "sedan",
    packageType: "12hr120km",
    actualHours: 12,
    actualKilometers: 120,
  });

  const ertiga4hr = calculateLocalFare({
    vehicleType: "ertiga",
    packageType: "4hr40km",
    actualHours: 4,
    actualKilometers: 40,
  });

  const ertiga8hr = calculateLocalFare({
    vehicleType: "ertiga",
    packageType: "8hr80km",
    actualHours: 8,
    actualKilometers: 80,
  });

  const crysta4hr = calculateLocalFare({
    vehicleType: "crysta",
    packageType: "4hr40km",
    actualHours: 4,
    actualKilometers: 40,
  });

  const crysta8hr = calculateLocalFare({
    vehicleType: "crysta",
    packageType: "8hr80km",
    actualHours: 8,
    actualKilometers: 80,
  });

  const crysta12hr = calculateLocalFare({
    vehicleType: "crysta",
    packageType: "12hr120km",
    actualHours: 12,
    actualKilometers: 120,
  });

  return {
    startingFare: pkg4hr.finalFare,
    startingFareFormatted: formatINR(pkg4hr.finalFare),
    highFare: crysta12hr.finalFare,
    sedan: {
      pkg4hr: pkg4hr.finalFare,
      pkg8hr: pkg8hr.finalFare,
      pkg12hr: pkg12hr.finalFare,
      extraKm: LOCAL_PACKAGES.sedan["8hr80km"].b2cExtraKmRate,
      extraHr: LOCAL_PACKAGES.sedan["8hr80km"].b2cExtraHourRate,
    },
    ertiga: {
      pkg4hr: ertiga4hr.finalFare,
      pkg8hr: ertiga8hr.finalFare,
      extraKm: LOCAL_PACKAGES.ertiga["8hr80km"].b2cExtraKmRate,
      extraHr: LOCAL_PACKAGES.ertiga["8hr80km"].b2cExtraHourRate,
    },
    crysta: {
      pkg4hr: crysta4hr.finalFare,
      pkg8hr: crysta8hr.finalFare,
      pkg12hr: crysta12hr.finalFare,
      extraKm: LOCAL_PACKAGES.crysta["8hr80km"].b2cExtraKmRate,
      extraHr: LOCAL_PACKAGES.crysta["8hr80km"].b2cExtraHourRate,
    },
  };
}

/* =========================================================
   CITY MASTER DATA (28 SYNCED GBP LOCAL RENTAL HUBS)
========================================================= */

type CityInfo = {
  slug: string;
  name: string;
  state: string;
  regionCode: string;
  lat: string;
  lng: string;
  desk: "korba" | "raipur";
  localHighlight: string;
  landmarks: string[];
};

const CITIES: CityInfo[] = [
  {
    slug: "korba",
    name: "Korba",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.3595",
    lng: "82.7501",
    desk: "korba",
    localHighlight:
      "24/7 hourly cabs, PSU corporate monthly rentals (NTPC, BALCO, SECL), and local city sightseeing across Korba with direct owner dispatch.",
    landmarks: [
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
      "Darri",
      "CSEB Colony",
      "Satrenga & Sarvamangala",
    ],
  },
  {
    slug: "raipur",
    name: "Raipur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.2514",
    lng: "81.6296",
    desk: "raipur",
    localHighlight:
      "24/7 hourly car rentals from Swami Vivekananda Airport (Mana), Raipur Junction, VIP Road, Telibandha, and Nava Raipur Mantralaya for corporate meetings, hospital visits, and shopping.",
    landmarks: [
      "Swami Vivekananda Airport (Mana)",
      "Raipur Railway Station",
      "VIP Road",
      "Telibandha Marine Drive",
      "Pandri Cloth Market",
      "Shankar Nagar",
      "Tatibandh Chowk",
      "Bhatagaon ISBT",
      "AIIMS Raipur",
      "Nava Raipur Mantralaya",
      "Saddu & Mowa",
    ],
  },
  {
    slug: "naya-raipur",
    name: "Naya Raipur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.1620",
    lng: "81.7753",
    desk: "raipur",
    localHighlight:
      "Dedicated half-day and full-day AC cabs for Mantralaya (Mahanadi & Indravati Bhawan), government delegations, IIIT, Jungle Safari, and Mana Airport transfers.",
    landmarks: [
      "Atal Nagar",
      "Mahanadi Bhawan (Mantralaya)",
      "Indravati Bhawan",
      "Nandanvan Jungle Safari",
      "Mana Airport Road",
      "Sector 15 to 29",
    ],
  },
  {
    slug: "bilaspur",
    name: "Bilaspur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.0797",
    lng: "82.1409",
    desk: "korba",
    localHighlight:
      "Chauffeur-driven hourly cabs for Chhattisgarh High Court (Bodri), Bilaspur Junction, Uslapur Station, Apollo Hospital, and Vyapar Vihar business visits.",
    landmarks: [
      "Bilaspur Junction",
      "Uslapur Railway Station",
      "Chakarbhata Airport",
      "Chhattisgarh High Court (Bodri)",
      "Apollo Hospital",
      "Vyapar Vihar",
      "Nehru Chowk & Sarkanda",
      "NTPC Sipat",
    ],
  },
  {
    slug: "ambikapur",
    name: "Ambikapur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "23.1187",
    lng: "83.1954",
    desk: "korba",
    localHighlight:
      "Local city cabs and full-day packages in Ambikapur covering Darima Airport, Gandhi Chowk, Medical College, and nearby Mainpat sightseeing excursions.",
    landmarks: [
      "Ambikapur Railway Station",
      "Maa Mahamaya Airport (Darima)",
      "Gandhi Chowk",
      "Ghadi Chowk",
      "Pratiksha Bus Stand",
      "Banaras Road",
      "Medical College Ambikapur",
    ],
  },
  {
    slug: "raigarh",
    name: "Raigarh",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.8974",
    lng: "83.3950",
    desk: "korba",
    localHighlight:
      "Executive hourly and corporate car rentals for JSPL Jindal Nagar, Punjipathra industrial belt, Tamnar, Gharghoda, and Raigarh Railway Station.",
    landmarks: [
      "Raigarh Railway Station",
      "JSPL Jindal Nagar",
      "Tamnar",
      "Gharghoda",
      "Punjipathra",
      "Chakradhar Nagar",
    ],
  },
  {
    slug: "durg",
    name: "Durg",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.1904",
    lng: "81.2849",
    desk: "raipur",
    localHighlight:
      "Punctual 4hr/40km and 8hr/80km local cabs across Durg Junction, Pulgaon, Padmanabhpur, and the Durg–Bhilai industrial corridor.",
    landmarks: [
      "Durg Junction",
      "Malviya Nagar",
      "Padmanabhpur",
      "Pulgaon",
      "Borsi",
    ],
  },
  {
    slug: "bhilai",
    name: "Bhilai",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.1938",
    lng: "81.3509",
    desk: "raipur",
    localHighlight:
      "Hourly AC cabs for Bhilai Steel Plant (BSP) official visits, IIT Bhilai, Civic Centre, Supela, Nehru Nagar, and family functions.",
    landmarks: [
      "Bhilai Steel Plant (BSP)",
      "Civic Centre",
      "Supela",
      "Nehru Nagar",
      "IIT Bhilai",
      "Power House",
    ],
  },
  {
    slug: "jagdalpur",
    name: "Jagdalpur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "19.0861",
    lng: "82.0188",
    desk: "raipur",
    localHighlight:
      "Full-day AC cabs in Jagdalpur for Bastar administrative visits, Maa Danteshwari Temple, Dalpat Sagar, and Chitrakote Waterfall day tours.",
    landmarks: [
      "Jagdalpur Airport",
      "Jagdalpur Railway Station",
      "Dalpat Sagar",
      "Chitrakote Road",
      "Geedam Road",
    ],
  },
  {
    slug: "rajnandgaon",
    name: "Rajnandgaon",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.0972",
    lng: "81.0300",
    desk: "raipur",
    localHighlight:
      "Local hourly taxi service in Rajnandgaon for G.E. Road commercial visits, Medical College, and Dongargarh Bamleshwari Temple round trips.",
    landmarks: [
      "Rajnandgaon Railway Station",
      "Dongargarh Road",
      "G.E. Road",
      "Medical College",
    ],
  },
  {
    slug: "champa",
    name: "Champa",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.0354",
    lng: "82.6512",
    desk: "korba",
    localHighlight:
      "Instant local cab rentals from Champa Junction for industrial visits, Janjgir-Naila court work, and Korba–Champa corridor travel.",
    landmarks: [
      "Champa Junction",
      "Naila Janjgir Road",
      "Bhojpur",
      "Main Market",
    ],
  },
  {
    slug: "janjgir",
    name: "Janjgir",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.0097",
    lng: "82.5762",
    desk: "korba",
    localHighlight:
      "Half-day and full-day local taxis in Janjgir-Champa for district collectorate work, Naila Station pickups, and wedding guest transport.",
    landmarks: [
      "Naila Railway Station",
      "Kachahari Chowk",
      "Link Road",
      "Champa Road",
    ],
  },
  {
    slug: "kharsia",
    name: "Kharsia",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "21.9961",
    lng: "83.0974",
    desk: "korba",
    localHighlight:
      "Flexible hourly cab service in Kharsia for railway station transfers, local market errands, and Raigarh–Korba highway industrial visits.",
    landmarks: ["Kharsia Railway Station", "Main Market", "Raigarh Road"],
  },
  {
    slug: "katghora",
    name: "Katghora",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.5055",
    lng: "82.5484",
    desk: "korba",
    localHighlight:
      "Local and semi-outstation hourly cabs in Katghora serving Korba–Ambikapur highway transit, Kendai Waterfall, and nearby SECL areas.",
    landmarks: ["Katghora Bus Stand", "Ambikapur Highway", "Korba Road"],
  },
  {
    slug: "dipka",
    name: "Dipka",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.3335",
    lng: "82.5442",
    desk: "korba",
    localHighlight:
      "Dedicated SECL Dipka corporate and family cab rentals for mine inspections, Pragati Nagar pickups, and Korba–Katghora local errands.",
    landmarks: ["SECL Dipka Colony", "Pragati Nagar", "Gevra Road", "Urja Nagar"],
  },
  {
    slug: "gevra",
    name: "Gevra",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.3382",
    lng: "82.5835",
    desk: "korba",
    localHighlight:
      "24/7 hourly AC taxis for SECL Gevra project executives, Gevra Road Station pickups, and Dipka–Kusmunda industrial visits.",
    landmarks: ["SECL Gevra Area", "Gevra Road Station", "Dipka Chowk"],
  },
  {
    slug: "kusmunda",
    name: "Kusmunda",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.3330",
    lng: "82.6710",
    desk: "korba",
    localHighlight:
      "Reliable half-day and full-day cabs in Kusmunda for SECL colliery visits, Vikas Nagar pickups, and Korba city shopping.",
    landmarks: ["SECL Kusmunda Colony", "Vikas Nagar", "Korba Bypass"],
  },
  {
    slug: "balco",
    name: "Balco",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.4042",
    lng: "82.7351",
    desk: "korba",
    localHighlight:
      "Direct hourly & monthly corporate car rentals for BALCO Plant gates, Sector 1–5 Township, Parsabhatha, and Korba Railway Station drops.",
    landmarks: [
      "BALCO Plant Main Gate",
      "BALCO Township Sector 1 to 5",
      "Parsabhatha",
      "Risdi Chowk",
    ],
  },
  {
    slug: "uslapur",
    name: "Uslapur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.0945",
    lng: "82.1142",
    desk: "korba",
    localHighlight:
      "Hourly waiting cabs and city transfers from Uslapur Railway Station across Bilaspur, Mungeli Road, and High Court Bodri.",
    landmarks: ["Uslapur Railway Station", "Mungeli Road", "Nehru Chowk"],
  },
  {
    slug: "sakti",
    name: "Sakti",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.0270",
    lng: "82.9610",
    desk: "korba",
    localHighlight:
      "Local chauffeur-driven cabs in Sakti for district office visits, Sakti Railway Station pickups, and Champa–Raigarh highway travel.",
    landmarks: ["Sakti Railway Station", "Main Market", "Champa Road"],
  },
  {
    slug: "surajpur",
    name: "Surajpur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "23.2215",
    lng: "82.8660",
    desk: "korba",
    localHighlight:
      "Hourly car rentals in Surajpur for district administrative visits, Bishrampur SECL travel, and Ambikapur highway transfers.",
    landmarks: ["Surajpur Town", "Bishrampur Road", "Ambikapur Highway"],
  },
  {
    slug: "bishrampur",
    name: "Bishrampur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "23.1780",
    lng: "82.9890",
    desk: "korba",
    localHighlight:
      "Local AC cab service for SECL Bishrampur Colony, Bishrampur Railway Station, and Surajpur–Ambikapur corporate trips.",
    landmarks: ["SECL Bishrampur Colony", "Bishrampur Station", "Main Market"],
  },
  {
    slug: "garhwa",
    name: "Garhwa",
    state: "Jharkhand",
    regionCode: "IN-JH",
    lat: "24.1597",
    lng: "83.8065",
    desk: "korba",
    localHighlight:
      "Hourly AC cabs in Garhwa covering Garhwa Road Junction, Ranka More, Majhiaon More, and Nagar Untari Banshidhar Temple visits.",
    landmarks: [
      "Garhwa Road Junction",
      "Ranka More",
      "Majhiaon More",
      "Chinia More",
      "Garhwa Town",
      "Nagar Untari",
    ],
  },
  {
    slug: "daltonganj",
    name: "Daltonganj",
    state: "Jharkhand",
    regionCode: "IN-JH",
    lat: "24.0398",
    lng: "84.0650",
    desk: "korba",
    localHighlight:
      "Full-day and half-day cabs in Medininagar (Daltonganj) for railway station transfers, official work, and Betla National Park day trips.",
    landmarks: [
      "Daltonganj Railway Station",
      "Medininagar",
      "Chiyanki",
      "Betla Road",
    ],
  },
  {
    slug: "ranchi",
    name: "Ranchi",
    state: "Jharkhand",
    regionCode: "IN-JH",
    lat: "23.3441",
    lng: "85.3096",
    desk: "korba",
    localHighlight:
      "Hourly local cabs in Ranchi from Birsa Munda Airport (IXR), Ranchi & Hatia Stations, RIMS Hospital, Lalpur, and Kanke.",
    landmarks: [
      "Birsa Munda Airport (IXR)",
      "Ranchi Railway Station",
      "Hatia Station",
      "RIMS Hospital",
      "Lalpur",
      "Kanke",
    ],
  },
  {
    slug: "jharsuguda",
    name: "Jharsuguda",
    state: "Odisha",
    regionCode: "IN-OR",
    lat: "21.8554",
    lng: "84.0062",
    desk: "korba",
    localHighlight:
      "Executive hourly cabs in Jharsuguda for Veer Surendra Sai Airport (JRG), Vedanta Township, Brajrajnagar, and Belpahar industrial visits.",
    landmarks: [
      "Veer Surendra Sai Airport (JRG)",
      "Jharsuguda Junction",
      "Vedanta Township",
      "Brajrajnagar",
      "Belpahar",
      "Sarbahal",
    ],
  },
  {
    slug: "sambalpur",
    name: "Sambalpur",
    state: "Odisha",
    regionCode: "IN-OR",
    lat: "21.4669",
    lng: "83.9812",
    desk: "raipur",
    localHighlight:
      "Local hourly car rentals in Sambalpur for Burla medical/university visits, Ainthapali, Hirakud Dam sightseeing, and station transfers.",
    landmarks: [
      "Sambalpur Junction",
      "Burla",
      "Ainthapali",
      "Hirakud",
    ],
  },
  {
    slug: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    regionCode: "IN-UP",
    lat: "25.3176",
    lng: "82.9739",
    desk: "korba",
    localHighlight:
      "Full-day and half-day AC cabs in Varanasi for Kashi Vishwanath Darshan, Babatpur Airport (VNS), Cantt & DDU Station, and BHU Hospital.",
    landmarks: [
      "Babatpur Airport (VNS)",
      "Varanasi Cantt Station",
      "DDU (Mughalsarai) Junction",
      "BHU Hospital",
      "Kashi Vishwanath Corridor",
    ],
  },
];

/* =========================================================
   UTILITIES & CITY RESOLUTION (WITH LEGACY ALIASES)
========================================================= */

const CITY_ALIASES: Record<string, string> = {
  "nava-raipur": "naya-raipur",
  "atal-nagar": "naya-raipur",
  "korba-chhattisgarh": "korba",
  "raipur-chhattisgarh": "raipur",
  medininagar: "daltonganj",
};

function slugify(value: string) {
  const clean = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return CITY_ALIASES[clean] ?? clean;
}

function resolveCity(cityParam: string): CityInfo | null {
  const cleanSlug = slugify(decodeURIComponent(cityParam));
  return CITIES.find((c) => c.slug === cleanSlug) ?? null;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return CITIES.map((city) => ({ city: city.slug }));
}

function getNearbyCities(current: CityInfo) {
  const sameState = CITIES.filter(
    (c) => c.slug !== current.slug && c.state === current.state
  );
  const otherState = CITIES.filter(
    (c) => c.slug !== current.slug && c.state !== current.state
  );
  const pool = [...sameState, ...otherState];
  const idx = CITIES.findIndex((c) => c.slug === current.slug);
  const offset = idx >= 0 ? (idx * 3) % pool.length : 0;

  const result: CityInfo[] = [];
  for (let i = 0; i < 6 && i < pool.length; i++) {
    result.push(pool[(offset + i) % pool.length]);
  }
  return result;
}

/* =========================================================
   METADATA (SEO + AEO + GEO MASTER)
========================================================= */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: cityParam } = await params;
  const cityInfo = resolveCity(cityParam);

  if (!cityInfo) {
    return {
      title: "Local Car Rental & Hourly Cab Service",
      robots: { index: false, follow: true },
    };
  }

  const cityName = cityInfo.name;
  const phoneDisplay =
    cityInfo.desk === "korba" ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY;
  const fareSummary = getLocalRentalSummary();

  const title = `Car Rental in ${cityName} @ ${fareSummary.startingFareFormatted} | 4hr, 8hr & 12hr Taxi & Cab`;
  const fullTitle = `${title} | ${BUSINESS_NAME}`;
  const description = `Book car rental, taxi & cab with driver in ${cityName}, ${cityInfo.state} starting @ ${fareSummary.startingFareFormatted} (4hr/40km), ${formatINR(
    fareSummary.sedan.pkg8hr
  )} (8hr/80km) & ${formatINR(
    fareSummary.sedan.pkg12hr
  )} (12hr/120km) in AC Dzire, Ertiga & Crysta. Direct owner dispatch & GST billing. Call ${phoneDisplay}.`;
  const canonical = `${SITE_URL}/car-rental/${cityInfo.slug}`;

  const keywords = [
    `car rental ${cityName}`,
    `car rental in ${cityName} ${cityInfo.state}`,
    `car rental with driver in ${cityName}`,
    `local taxi in ${cityName}`,
    `one way taxi ${cityName}`,
    `local cab service ${cityName}`,
    `hourly cab ${cityName}`,
    `8 hours 80 km taxi ${cityName}`,
    `4 hours 40 km cab ${cityName}`,
    `12 hours 120 km car rental ${cityName}`,
    `full day cab ${cityName}`,
    `half day taxi ${cityName}`,
    `monthly corporate car rental ${cityName}`,
    `Swift Dzire rental ${cityName}`,
    `Ertiga 7 seater rental ${cityName}`,
    `Innova Crysta on rent in ${cityName}`,
    `pay after trip cab ${cityName}`,
    BUSINESS_NAME,
  ];

  return {
    title,
    description,
    keywords,
    category: "Car Rental, Taxi & Cab Service",
    alternates: {
      canonical,
      languages: {
        "en-IN": canonical,
      },
    },
    other: {
      "geo.region": cityInfo.regionCode,
      "geo.placename": `${cityName}, ${cityInfo.state}, India`,
      "geo.position": `${cityInfo.lat};${cityInfo.lng}`,
      ICBM: `${cityInfo.lat}, ${cityInfo.lng}`,
      "ai:entity": `${BUSINESS_NAME} — Car Rental, Taxi & Cab Service`,
      "ai:city": `${cityName}, ${cityInfo.state}`,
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
          alt: `Car Rental, Taxi & Hourly Cab Service in ${cityName} - ${BUSINESS_NAME}`,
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

export default async function CarRentalPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: cityParam } = await params;
  const cityInfo = resolveCity(cityParam);

  if (!cityInfo) {
    notFound();
  }

  if (cityParam !== cityInfo.slug) {
    permanentRedirect(`/car-rental/${cityInfo.slug}`);
  }

  const cityName = cityInfo.name;
  const canonical = `${SITE_URL}/car-rental/${cityInfo.slug}`;
  const nearbyCities = getNearbyCities(cityInfo);
  const fareSummary = getLocalRentalSummary();

  const activePhoneDisplay =
    cityInfo.desk === "korba" ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY;
  const activePhoneTel =
    cityInfo.desk === "korba" ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL;
  const activeWhatsapp =
    cityInfo.desk === "korba" ? KORBA_WHATSAPP : RAIPUR_WHATSAPP;

  const faqs = [
    {
      question: `What is the starting fare for car rental, taxi, and hourly cab packages in ${cityName}, ${cityInfo.state}?`,
      answer: `Direct answer: ${BUSINESS_NAME} offers chauffeur-driven local car rental & taxi packages in ${cityName} starting at ${formatINR(
        fareSummary.sedan.pkg4hr
      )} for Half Day (4 Hrs / 40 Km) in Swift Dzire (${formatINR(
        fareSummary.ertiga.pkg4hr
      )} Ertiga, ${formatINR(fareSummary.crysta.pkg4hr)} Crysta), ${formatINR(
        fareSummary.sedan.pkg8hr
      )} for Full Day (8 Hrs / 80 Km), and ${formatINR(
        fareSummary.sedan.pkg12hr
      )} for Extended Day (12 Hrs / 120 Km) with zero hidden charges.`,
    },
    {
      question: `Which areas in ${cityName} are covered for doorstep taxi and car rental pickup?`,
      answer: `We provide 24/7 doorstep pickup across ${cityInfo.landmarks.join(
        ", "
      )} and all surrounding residential and industrial colonies in ${cityName}. Call ${activePhoneDisplay} for quick dispatch.`,
    },
    {
      question: `What happens if I exceed the 8 Hours / 80 Kms limit in ${cityName}?`,
      answer: `Transparent extra rates apply only beyond the selected package limit: ₹${fareSummary.sedan.extraKm}/km & ₹${fareSummary.sedan.extraHr}/hr for Swift Dzire, ₹${fareSummary.ertiga.extraKm}/km & ₹${fareSummary.ertiga.extraHr}/hr for Maruti Ertiga, and ₹${fareSummary.crysta.extraKm}/km & ₹${fareSummary.crysta.extraHr}/hr for Toyota Innova Crysta.`,
    },
    {
      question: `Can I book a one-way outstation taxi outside ${cityName}?`,
      answer: `Yes. Hourly packages (4hr/40km, 8hr/80km, 12hr/120km) cover local travel within ${cityName}, while our one-way cab & airport taxi desks serve direct drops to Raipur, Korba, Bilaspur, Jharsuguda, Ambikapur, Ranchi, and Varanasi.`,
    },
    {
      question: `Do you provide monthly corporate car rentals with GST billing in ${cityName}?`,
      answer: `Yes. We deploy commercial sedans and SUVs on daily hourly packages as well as monthly corporate contracts with GST invoices for offices, PSU plants, hospital visits, and weddings in ${cityName}.`,
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `Car Rental in ${cityName} @ ${fareSummary.startingFareFormatted} | ${BUSINESS_NAME}`,
        description: `Book 4hr/40km, 8hr/80km, and 12hr/120km car rental, taxi & cab with driver in ${cityName}, ${cityInfo.state}.`,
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
            name: "Local Car Rental",
            item: `${SITE_URL}/car-rental`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${cityName} Car Rental`,
            item: canonical,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency", "TaxiService"],
        "@id": `${canonical}#localbusiness`,
        name: `${BUSINESS_NAME} - Car Rental & Taxi in ${cityName}`,
        url: canonical,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: activePhoneTel,
        email: "khaturides@gmail.com",
        priceRange: `${fareSummary.startingFareFormatted} - ${formatINR(
          fareSummary.highFare
        )}`,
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
            cityInfo.desk === "raipur"
              ? "Mana Airport & Station Road Hub"
              : "Bus Stand Road",
          addressLocality: cityInfo.desk === "raipur" ? "Raipur" : "Korba",
          addressRegion: "Chhattisgarh",
          postalCode: cityInfo.desk === "raipur" ? "492001" : "495684",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: Number(cityInfo.lat),
          longitude: Number(cityInfo.lng),
        },
        areaServed: [
          { "@type": "City", name: cityName },
          { "@type": "State", name: cityInfo.state },
          ...cityInfo.landmarks.map((area) => ({
            "@type": "Place",
            name: `${area}, ${cityName}`,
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
        serviceType: "Car Rental, Taxi & Hourly Cab with Driver",
        name: `Car Rental, Taxi & Hourly Cab in ${cityName}`,
        description: `Full-day, half-day, and extended hourly AC cab & car rental packages in ${cityName}, ${cityInfo.state} starting @ ${fareSummary.startingFareFormatted} (4hr/40km, 8hr/80km, and 12hr/120km) with verified drivers.`,
        url: canonical,
        provider: {
          "@id": `${canonical}#localbusiness`,
        },
        areaServed: [
          { "@type": "City", name: cityName },
          { "@type": "State", name: cityInfo.state },
          ...cityInfo.landmarks.map((area) => ({
            "@type": "Place",
            name: `${area}, ${cityName}`,
          })),
        ],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: String(fareSummary.startingFare),
          highPrice: String(fareSummary.highFare),
          availability: "https://schema.org/InStock",
          offerCount: "3",
          url: canonical,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${cityName} Hourly Car Rental & Taxi Packages`,
          itemListElement: [
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(fareSummary.sedan.pkg4hr),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Half Day Car Rental in ${cityName} (4 Hours / 40 Kms)`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(fareSummary.sedan.pkg8hr),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Full Day Car Rental in ${cityName} (8 Hours / 80 Kms)`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(fareSummary.sedan.pkg12hr),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Extended Day Car Rental in ${cityName} (12 Hours / 120 Kms)`,
              },
            },
          ],
        },
      },
      {
        "@type": "HowTo",
        "@id": `${canonical}#howto`,
        name: `How to Book Car Rental or Taxi in ${cityName}`,
        description: `3-step process to book 4hr/40km, 8hr/80km, or 12hr/120km car rental in ${cityName} with ${BUSINESS_NAME}.`,
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Choose Package & Pickup Point",
            text: `Select 4hr/40km, 8hr/80km, or 12hr/120km and share your doorstep pickup in ${cityName}.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Select Dzire, Ertiga, or Crysta",
            text: "Pick a commercial AC sedan or MUV based on passenger count and luggage.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Confirm Dispatch on Call or WhatsApp",
            text: `Contact ${activePhoneDisplay} for instant driver assignment and GST invoice support.`,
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
    `Car rental in ${cityName}`,
    `Local taxi in ${cityName}`,
    `Car rental with driver in ${cityName}`,
    `Full day cab ${cityName}`,
    `Half day taxi ${cityName}`,
    `8 hours 80 km cab ${cityName}`,
    `4 hours 40 km taxi ${cityName}`,
    `12 hours 120 km car rental ${cityName}`,
    `One way taxi ${cityName}`,
    `City tour taxi ${cityName}`,
    `Hospital visit cab ${cityName}`,
    `Corporate hourly cab ${cityName}`,
    `Monthly car rental ${cityName}`,
    `Swift Dzire rental ${cityName}`,
    `Ertiga full day fare ${cityName}`,
    `Innova Crysta rental ${cityName}`,
    `Pay after trip cab ${cityName}`,
  ];

  const makePkgWhatsapp = (pkgLabel: string, fare: number) =>
    `https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(
      `Hello ${BUSINESS_NAME}, I want to book ${pkgLabel} car rental in ${cityName} (Starting @ ${formatINR(
        fare
      )}). Please share availability.`
    )}`;

  const whatsappUrl = makePkgWhatsapp(
    "local hourly",
    fareSummary.startingFare
  );

  return (
    <>
      <Navbar />
      <FloatingContact origin={cityName} destination="Local Hourly Rental" />

      <main className="flex flex-col min-h-screen bg-slate-50 font-sans">
        {/* Unified SEO + AEO + GEO JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* SEO Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="bg-slate-950 text-slate-400 text-xs py-2 px-4 sm:px-6 lg:px-8 flex items-center gap-2"
        >
          <Link href="/" className="hover:text-pink-400 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span>Local Car Rental</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white font-semibold">{cityName}</span>
        </nav>

        {/* Rental Hero Section */}
        <RentalHero initialCity={cityName} />

        {/* HOURLY PACKAGES TABLE SECTION */}
        <section className="py-16 md:py-24 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-extrabold uppercase tracking-wider mb-3">
                <IndianRupee className="w-3.5 h-3.5" /> {cityName}, {cityInfo.state}{" "}
                • Starts @ {fareSummary.startingFareFormatted}
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                Car Rental, Taxi &amp; Hourly Cab in{" "}
                <span className="text-rose-600">{cityName}</span>
              </h1>
              <p className="text-slate-600 mt-4 text-lg">
                Direct answer: Book 4hr/40km, 8hr/80km, or 12hr/120km chauffeur
                car rental in {cityName} starting @{" "}
                <strong>{fareSummary.startingFareFormatted}</strong>.{" "}
                {cityInfo.localHighlight}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Package 1 */}
              <div className="bg-slate-50 rounded-[32px] p-8 border border-slate-200 hover:shadow-xl hover:border-pink-300 transition-all text-center flex flex-col justify-between">
                <div>
                  <div className="bg-pink-100 text-pink-700 font-bold px-4 py-1.5 rounded-full inline-block mb-6 text-sm">
                    Half Day
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 mb-2">
                    4 Hrs
                  </h2>
                  <p className="text-xl font-bold text-slate-500 mb-3">
                    40 Kms Limit
                  </p>
                  <p className="text-2xl font-black text-pink-600 mb-5">
                    Starts @ {formatINR(fareSummary.sedan.pkg4hr)}
                  </p>
                  <p className="text-slate-600 text-sm font-medium mb-8">
                    Perfect for short business meetings, quick shopping trips, or
                    station/airport transfers with waiting time in {cityName}.
                  </p>
                </div>
                <div className="border-t border-slate-200 pt-6 grid grid-cols-2 gap-2.5">
                  <a
                    href={makePkgWhatsapp("4hr/40km", fareSummary.sedan.pkg4hr)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white font-bold py-2.5 px-3 rounded-xl hover:bg-green-700 transition text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                  <a
                    href={`tel:${activePhoneTel || PHONE}`}
                    className="bg-slate-900 text-white font-bold py-2.5 px-3 rounded-xl hover:bg-slate-800 transition text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5" /> Call Now
                  </a>
                </div>
              </div>

              {/* Package 2 */}
              <div className="bg-gradient-to-b from-rose-50 to-pink-50 rounded-[32px] p-8 border-2 border-rose-400 shadow-lg relative text-center md:scale-105 z-10 flex flex-col justify-between">
                <div>
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black px-6 py-1.5 rounded-full text-sm shadow-md uppercase tracking-wider">
                    Most Popular
                  </div>
                  <div className="bg-rose-200 text-rose-800 font-bold px-4 py-1.5 rounded-full inline-block mt-4 mb-6 text-sm">
                    Full Day
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 mb-2">
                    8 Hrs
                  </h2>
                  <p className="text-xl font-bold text-rose-600 mb-3">
                    80 Kms Limit
                  </p>
                  <p className="text-2xl font-black text-slate-900 mb-5">
                    Starts @ {formatINR(fareSummary.sedan.pkg8hr)}
                  </p>
                  <p className="text-slate-700 text-sm font-medium mb-8">
                    The standard choice for local city tours, multiple corporate
                    visits, hospital appointments, or family functions in{" "}
                    {cityName}.
                  </p>
                </div>
                <div className="border-t border-rose-200 pt-6 space-y-2.5">
                  <a
                    href={makePkgWhatsapp("8hr/80km", fareSummary.sedan.pkg8hr)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-green-700 transition-colors inline-flex items-center justify-center gap-2 w-full text-sm"
                  >
                    <MessageCircle className="w-4 h-4" /> Book Full Day on
                    WhatsApp
                  </a>
                  <a
                    href={`tel:${activePhoneTel || PHONE}`}
                    className="bg-rose-500 text-white font-bold py-2.5 px-6 rounded-xl hover:bg-rose-600 transition-colors inline-flex items-center justify-center gap-2 w-full text-xs"
                  >
                    <PhoneCall className="w-3.5 h-3.5" /> Call{" "}
                    {formatINR(fareSummary.sedan.pkg8hr)}
                  </a>
                </div>
              </div>

              {/* Package 3 */}
              <div className="bg-slate-50 rounded-[32px] p-8 border border-slate-200 hover:shadow-xl hover:border-pink-300 transition-all text-center flex flex-col justify-between">
                <div>
                  <div className="bg-indigo-100 text-indigo-700 font-bold px-4 py-1.5 rounded-full inline-block mb-6 text-sm">
                    Extended Day
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 mb-2">
                    12 Hrs
                  </h2>
                  <p className="text-xl font-bold text-slate-500 mb-3">
                    120 Kms Limit
                  </p>
                  <p className="text-2xl font-black text-indigo-600 mb-5">
                    Starts @ {formatINR(fareSummary.sedan.pkg12hr)}
                  </p>
                  <p className="text-slate-600 text-sm font-medium mb-8">
                    Ideal for weddings, full-day executive schedules, or visiting
                    nearby outskirts of {cityName}.
                  </p>
                </div>
                <div className="border-t border-slate-200 pt-6 grid grid-cols-2 gap-2.5">
                  <a
                    href={makePkgWhatsapp(
                      "12hr/120km",
                      fareSummary.sedan.pkg12hr
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white font-bold py-2.5 px-3 rounded-xl hover:bg-green-700 transition text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                  <a
                    href={`tel:${activePhoneTel || PHONE}`}
                    className="bg-slate-900 text-white font-bold py-2.5 px-3 rounded-xl hover:bg-slate-800 transition text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5" /> Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* AVAILABLE FLEET FOR HOURLY RENTAL */}
            <div className="mt-14 grid md:grid-cols-3 gap-6">
              {[
                {
                  car: "Maruti Swift Dzire (AC Sedan)",
                  seats: "4 Passengers + 2 Bags",
                  rateNote: `4hr: ${formatINR(
                    fareSummary.sedan.pkg4hr
                  )} • 8hr: ${formatINR(fareSummary.sedan.pkg8hr)}`,
                  idealFor: `Executive meetings, station/airport errands & solo/couple city rides in ${cityName}`,
                },
                {
                  car: "Maruti Ertiga (7-Seater AC MUV)",
                  seats: "6+1 Passengers + 3 Bags",
                  rateNote: `4hr: ${formatINR(
                    fareSummary.ertiga.pkg4hr
                  )} • 8hr: ${formatINR(fareSummary.ertiga.pkg8hr)}`,
                  idealFor: `Family shopping, hospital visits & group sightseeing across ${cityName}`,
                },
                {
                  car: "Toyota Innova Crysta (Premium SUV)",
                  seats: "6/7 Passengers + 4 Bags",
                  rateNote: `4hr: ${formatINR(
                    fareSummary.crysta.pkg4hr
                  )} • 8hr: ${formatINR(fareSummary.crysta.pkg8hr)}`,
                  idealFor: `VIP delegations, PSU/corporate guests & wedding functions in ${cityName}`,
                },
              ].map((fleet) => (
                <div
                  key={fleet.car}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-2">
                      <span className="flex items-center gap-1.5">
                        <CarFront className="w-4 h-4" /> {fleet.seats}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900">
                      {fleet.car}
                    </h3>
                    <p className="mt-1.5 inline-block rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-black text-rose-700">
                      {fleet.rateNote}
                    </p>
                    <p className="text-sm text-slate-600 mt-2">
                      {fleet.idealFor}
                    </p>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-black text-slate-900 hover:text-rose-600"
                  >
                    Book {fleet.car.split(" (")[0]}{" "}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>

            {/* HYPERLOCAL PICKUP ZONES (GEO SIGNAL) */}
            {cityInfo.landmarks.length > 0 && (
              <div className="mt-10 rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-rose-500 shrink-0" />
                  <h2 className="text-lg font-black text-slate-900">
                    24/7 Doorstep Pickup Areas in {cityName} ({cityInfo.state})
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cityInfo.landmarks.map((area) => (
                    <span
                      key={area}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* USE CASES */}
        <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.15),transparent_50%)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-black">
                Why Rent a Local Cab or Taxi in {cityName}?
              </h2>
              <p className="text-slate-400 mt-4 text-lg">
                Your personal chauffeur-driven AC car (Swift Dzire, Ertiga &amp;
                Innova Crysta) for all local, one-way &amp; corporate travel
                needs.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                <Briefcase className="w-10 h-10 text-pink-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">
                  Corporate &amp; PSU Visits
                </h3>
                <p className="text-slate-400 text-sm">
                  Attend multiple corporate, plant, and government visits across{" "}
                  {cityName} with GST billing and zero waiting hassle.
                </p>
              </div>
              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                <ShoppingBag className="w-10 h-10 text-pink-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Shopping &amp; Events</h3>
                <p className="text-slate-400 text-sm">
                  Shop comfortably and keep all your bags safely in the car
                  while visiting markets, malls, and weddings in {cityName}.
                </p>
              </div>
              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                <Sparkles className="w-10 h-10 text-pink-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">City Sightseeing</h3>
                <p className="text-slate-400 text-sm">
                  Explore local temples, parks, and landmarks of {cityName} at
                  your own pace with experienced local drivers.
                </p>
              </div>
              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl">
                <Clock className="w-10 h-10 text-pink-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Hospital Visits</h3>
                <p className="text-slate-400 text-sm">
                  Comfortable, hygienic AC rides for senior citizens and
                  patients who need reliable waiting time at clinics.
                </p>
              </div>
            </div>

            {/* CORPORATE & MONTHLY CONTRACT STRIP */}
            <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-pink-400">
                  <Building2 className="w-4 h-4" /> Monthly &amp; Corporate Fleet
                  Supply
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Need Monthly Car Rental or Corporate Cab Vendor in {cityName}?
                </h3>
                <p className="text-sm text-slate-300 max-w-2xl">
                  We deploy commercial Dzire, Ertiga, Bolero, and Innova Crysta
                  vehicles with uniformed drivers and proper GST invoicing for
                  companies, contractors, and institutions in {cityName}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-800 px-3 py-2 rounded-xl border border-slate-700">
                  <ShieldCheck className="w-4 h-4 text-green-400" /> Verified
                  Drivers
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-800 px-3 py-2 rounded-xl border border-slate-700">
                  <FileCheck2 className="w-4 h-4 text-green-400" /> GST
                  Billing
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-800 px-3 py-2 rounded-xl border border-slate-700">
                  <CalendarCheck className="w-4 h-4 text-amber-400" /> Direct
                  Dispatch
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                Car Rental &amp; Taxi FAQs in {cityName}
              </h2>
            </div>

            <div className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
                >
                  <h3 className="font-black text-xl text-slate-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct CTA */}
            <div className="mt-12 text-center bg-rose-50 p-8 rounded-3xl border border-rose-200">
              <h3 className="text-2xl font-black text-slate-900 mb-3">
                Book Your Local Cab or Rental Car in {cityName} Today
              </h3>
              <p className="text-slate-600 mb-6">
                Call or WhatsApp {BUSINESS_NAME} at{" "}
                <strong>{activePhoneDisplay}</strong> for instant hourly package
                quotes (starting @ {fareSummary.startingFareFormatted}) and
                driver confirmation.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href={`tel:${activePhoneTel || PHONE}`}
                  className="bg-slate-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-slate-800 transition shadow-lg inline-flex justify-center items-center gap-2"
                >
                  <PhoneCall className="w-5 h-5" /> Call {activePhoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white font-bold py-4 px-8 rounded-xl hover:bg-green-700 transition shadow-lg inline-flex justify-center items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" /> WhatsApp for Quote{" "}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* KEYWORD CLOUD */}
        <section className="py-12 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-2 mb-8">
              <Search className="w-5 h-5 text-rose-500" />
              <h2 className="text-lg font-bold text-slate-800">
                Popular Car Rental &amp; Taxi Searches in {cityName}
              </h2>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {seoKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs sm:text-sm font-semibold text-slate-500 hover:border-rose-400 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-default"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* INTERNAL LINKING: OUTSTATION ROUTES & OTHER CITIES */}
        <section className="py-12 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-900">
              Explore One-Way Taxis &amp; Car Rentals in Other Cities
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Need an outstation one-way cab from {cityName} or hourly rental in
              another hub? Explore below.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cityInfo.slug !== "raipur" && (
                <Link
                  href={`/cab-service/${cityInfo.slug}-to-raipur`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-rose-400 hover:bg-rose-50"
                >
                  <span className="text-sm font-bold text-slate-800">
                    {cityName} to Raipur One-Way Taxi
                  </span>
                  <ArrowRight className="w-4 h-4 text-rose-600 transition group-hover:translate-x-1" />
                </Link>
              )}
              {cityInfo.slug !== "korba" && (
                <Link
                  href={`/cab-service/${cityInfo.slug}-to-korba`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-rose-400 hover:bg-rose-50"
                >
                  <span className="text-sm font-bold text-slate-800">
                    {cityName} to Korba One-Way Taxi
                  </span>
                  <ArrowRight className="w-4 h-4 text-rose-600 transition group-hover:translate-x-1" />
                </Link>
              )}
              <Link
                href={`/airport-taxi/${cityInfo.slug}-to-raipur-airport`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-rose-400 hover:bg-rose-50"
              >
                <span className="text-sm font-bold text-slate-800">
                  {cityName} to Raipur Airport Cab
                </span>
                <ArrowRight className="w-4 h-4 text-rose-600 transition group-hover:translate-x-1" />
              </Link>
              {nearbyCities.map((other) => (
                <Link
                  key={other.slug}
                  href={`/car-rental/${other.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-rose-400 hover:bg-rose-50"
                >
                  <span className="text-sm font-bold text-slate-800">
                    Car Rental in {other.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-rose-600 transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}