// app/corporate-taxi/[city]/page.tsx

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";

import CorporateHero from "@/components/CorporateHero";
import { LOCAL_PACKAGES } from "@/lib/fareCalculator";
import { PHONE } from "@/components/data";
import Navbar from "@/components/landing/Navbar";
import FloatingContact from "@/components/FloatingContact";

import {
  Briefcase,
  FileCheck,
  Building2,
  UserCheck,
  CheckCircle2,
  FileText,
  ShieldCheck,
  CarFront,
  ChevronRight,
  Settings,
  PhoneCall,
  Users,
  MapPin,
  Search,
  ArrowRight,
  IndianRupee,
  MessageCircle,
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
   CENTRAL FARE ENGINE HELPER FOR CORPORATE B2B TARIFFS
========================================================= */

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function getCorporateTariffSummary() {
  const sedan8hr = LOCAL_PACKAGES.sedan["8hr80km"].b2bFare;
  const sedan12hr = LOCAL_PACKAGES.sedan["12hr120km"].b2bFare;
  const ertiga8hr = LOCAL_PACKAGES.ertiga["8hr80km"].b2bFare;
  const ertiga12hr = LOCAL_PACKAGES.ertiga["12hr120km"].b2bFare;
  const crysta8hr = LOCAL_PACKAGES.crysta["8hr80km"].b2bFare;
  const crysta12hr = LOCAL_PACKAGES.crysta["12hr120km"].b2bFare;

  return {
    startingB2BFare: sedan8hr,
    startingB2BFareFormatted: formatINR(sedan8hr),
    highB2BFare: crysta12hr,
    sedan: {
      duty8hr: sedan8hr,
      duty12hr: sedan12hr,
      extraKm: LOCAL_PACKAGES.sedan["8hr80km"].b2bExtraKmRate,
      extraHr: LOCAL_PACKAGES.sedan["8hr80km"].b2bExtraHourRate,
    },
    ertiga: {
      duty8hr: ertiga8hr,
      duty12hr: ertiga12hr,
      extraKm: LOCAL_PACKAGES.ertiga["8hr80km"].b2bExtraKmRate,
      extraHr: LOCAL_PACKAGES.ertiga["8hr80km"].b2bExtraHourRate,
    },
    crysta: {
      duty8hr: crysta8hr,
      duty12hr: crysta12hr,
      extraKm: LOCAL_PACKAGES.crysta["8hr80km"].b2bExtraKmRate,
      extraHr: LOCAL_PACKAGES.crysta["8hr80km"].b2bExtraHourRate,
    },
  };
}

/* =========================================================
   CORPORATE & INDUSTRIAL HUB MASTER DATA (28 SYNCED HUBS)
========================================================= */

type CorporateCity = {
  slug: string;
  name: string;
  state: string;
  regionCode: string;
  lat: string;
  lng: string;
  desk: "korba" | "raipur";
  b2bHighlight: string;
  zones: string[];
};

const CORPORATE_CITIES: CorporateCity[] = [
  {
    slug: "korba",
    name: "Korba",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.3595",
    lng: "82.7501",
    desk: "korba",
    b2bHighlight:
      "Trusted B2B cab vendor for NTPC Jamnipali, Vedanta BALCO, SECL (Gevra, Dipka, Kusmunda), CSEB, LANCO Pathadi, and Transport Nagar contractors with 100% GST billing.",
    zones: [
      "NTPC Jamnipali",
      "BALCO Plant & Township",
      "SECL Korba Area",
      "CSEB East & West",
      "LANCO Amarkantak Pathadi",
      "Transport Nagar & Kosabadi",
      "Dipka, Gevra & Kusmunda Belt",
      "Korba Railway Station",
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
    b2bHighlight:
      "24/7 corporate fleet and executive airport transfers from Swami Vivekananda Airport (Mana), Siltara & Urla Industrial Areas, VIP Road, Telibandha, and Nava Raipur Mantralaya.",
    zones: [
      "Swami Vivekananda Airport (Mana)",
      "Siltara Industrial Area",
      "Urla Industrial Area",
      "VIP Road & Telibandha",
      "Pandri Commercial Hub",
      "Nava Raipur (Atal Nagar)",
      "Raipur Railway Station",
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
    b2bHighlight:
      "Dedicated monthly cars and VIP executive cabs for Mahanadi Bhawan (Mantralaya), Indravati Bhawan, PSU regional offices, IIIT/IIM delegations, and Mana Airport transfers.",
    zones: [
      "Mahanadi Bhawan (Mantralaya)",
      "Indravati Bhawan",
      "Atal Nagar Corporate Sectors",
      "IIIT & IIM Naya Raipur",
      "Mana Airport Corridor",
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
    b2bHighlight:
      "Corporate monthly car attachments and executive transfers for SECL Headquarters, NTPC Sipat, Chhattisgarh High Court (Bodri), Sirgitti Industrial Area, and Uslapur Station.",
    zones: [
      "SECL Headquarters",
      "NTPC Sipat",
      "Chhattisgarh High Court (Bodri)",
      "Sirgitti Industrial Area",
      "Vyapar Vihar",
      "Uslapur & Bilaspur Junction",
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
    b2bHighlight:
      "Industrial B2B cab supply for JSPL Jindal Nagar, JPL Tamnar, Gare Palma coal blocks, Gharghoda, and Punjipathra industrial estates with GST-compliant invoicing.",
    zones: [
      "JSPL Jindal Nagar",
      "Tamnar Coal & Power Belt",
      "Gharghoda",
      "Punjipathra Industrial Area",
      "Kharsia Corridor",
      "Raigarh Railway Station",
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
    b2bHighlight:
      "Reliable monthly car rentals and auditor transfers for Bhilai Steel Plant (BSP), Hathkhoj Heavy Industrial Area, Civic Centre, and IIT Bhilai.",
    zones: [
      "Bhilai Steel Plant (BSP)",
      "Heavy Industrial Area (Hathkhoj)",
      "Civic Centre",
      "Supela & Nehru Nagar",
      "IIT Bhilai",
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
    b2bHighlight:
      "Corporate cab services across Borai Industrial Area, Durg Junction, and the Durg–Bhilai–Raipur NH-53 commercial corridor.",
    zones: [
      "Borai Industrial Area",
      "Durg Junction",
      "Malviya Nagar",
      "Bhilai-Durg Commercial Corridor",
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
    b2bHighlight:
      "Monthly site vehicles and executive cabs for SECL Bishrampur & Bhatgaon, Darima Airport, Surajpur industrial projects, and Surguja corporate offices.",
    zones: [
      "SECL Bishrampur & Bhatgaon Belt",
      "Darima Airport",
      "Ambikapur Railway Station",
      "Gandhi Chowk & Banaras Road",
      "Surajpur Industrial Corridor",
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
    b2bHighlight:
      "Dedicated B2B fleet support for NMDC Nagarnar Steel Plant, Jagdalpur Airport, and Bastar mining & infrastructure projects.",
    zones: [
      "NMDC Nagarnar Steel Plant",
      "Jagdalpur Airport",
      "Bastar Mining Corridor",
      "Geedam & Kirandul Route",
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
    b2bHighlight:
      "Corporate cab attachments for CSPGCL Marwa & Madwa Thermal Power Plants, Champa Junction executive pickups, and Janjgir-Champa industrial sites.",
    zones: [
      "CSPGCL Marwa & Madwa Power Plants",
      "Champa Junction",
      "Kosa & Industrial Belt",
      "Janjgir-Naila Corridor",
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
    b2bHighlight:
      "Commercial vehicles on monthly and daily duty for power plant contractors, railway logistics teams, and Raigarh–Sakti highway sites.",
    zones: [
      "Kharsia Railway Station",
      "Raigarh-Sakti Industrial Highway",
      "Power Plant Contractor Hub",
    ],
  },
  {
    slug: "katghora",
    name: "Katghora",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.5055",
    lng: "82.5484",
    desk: "korba",
    b2bHighlight:
      "24/7 site commute cabs for NH-130 highway projects, Dipka–Gevra coal logistics offices, and Korba–Ambikapur corporate travel.",
    zones: [
      "NH-130 Industrial Corridor",
      "Dipka-Gevra Mining Approach",
      "Ambikapur-Korba Highway Hub",
    ],
  },
  {
    slug: "dipka",
    name: "Dipka",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.3335",
    lng: "82.5442",
    desk: "korba",
    b2bHighlight:
      "Specialized monthly car rentals for SECL Dipka Expansion Project officers, mining contractors, and Korba–Bilaspur airport transfers.",
    zones: [
      "SECL Dipka Expansion Project",
      "Dipka Colony",
      "Gevra & Kusmunda Mining Belt",
    ],
  },
  {
    slug: "gevra",
    name: "Gevra",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.3382",
    lng: "82.5835",
    desk: "korba",
    b2bHighlight:
      "Dedicated shift-compliant commercial vehicles for SECL Gevra Mega Project, Urja Nagar, and EPC site engineers.",
    zones: [
      "SECL Gevra Mega Project",
      "Gevra Road Station",
      "Urja Nagar & Dipka",
    ],
  },
  {
    slug: "kusmunda",
    name: "Kusmunda",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.3330",
    lng: "82.6710",
    desk: "korba",
    b2bHighlight:
      "Monthly cab attachments and visitor transfers for SECL Kusmunda Area, mining contractors, and Korba industrial bypass.",
    zones: [
      "SECL Kusmunda Area",
      "Kusmunda Colony",
      "Korba Industrial Bypass",
    ],
  },
  {
    slug: "balco",
    name: "Balco",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.4042",
    lng: "82.7351",
    desk: "korba",
    b2bHighlight:
      "Executive and plant-duty AC cabs for Vedanta BALCO Aluminium Plant, Sector 1–5 Township, auditors, and Raipur/Jharsuguda airport drops.",
    zones: [
      "Vedanta BALCO Aluminium Plant",
      "BALCO Township Sectors 1-5",
      "Parsabhatha & Korba City",
    ],
  },
  {
    slug: "ntpc-sipat",
    name: "NTPC Sipat",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.1380",
    lng: "82.2880",
    desk: "korba",
    b2bHighlight:
      "Monthly corporate car rentals and VIP guest transfers for NTPC Sipat Super Thermal Power Station and Ujjwal Nagar Township.",
    zones: [
      "NTPC Sipat Super Thermal Power Station",
      "Ujjwal Nagar Township",
      "Bilaspur City & Station Corridor",
    ],
  },
  {
    slug: "tamnar",
    name: "Tamnar",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.0785",
    lng: "83.4280",
    desk: "korba",
    b2bHighlight:
      "Reliable B2B cabs and monthly site vehicles for Jindal Power Limited (JPL) Tamnar and Gare Palma coal mining operations.",
    zones: [
      "Jindal Power Limited (JPL) Tamnar",
      "Gare Palma Coal Blocks",
      "Raigarh Industrial Road",
    ],
  },
  {
    slug: "gharghoda",
    name: "Gharghoda",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "22.1710",
    lng: "83.3510",
    desk: "korba",
    b2bHighlight:
      "Commercial SUVs and sedans on monthly contract for Gharghoda coal & logistics corridors and Raigarh–Ambikapur highway projects.",
    zones: [
      "Gharghoda Coal & Logistics Belt",
      "SECL & Private Mining Sites",
      "Raigarh-Ambikapur Highway",
    ],
  },
  {
    slug: "bishrampur",
    name: "Bishrampur",
    state: "Chhattisgarh",
    regionCode: "IN-CT",
    lat: "23.1780",
    lng: "82.9890",
    desk: "korba",
    b2bHighlight:
      "Dedicated B2B cab services for SECL Bishrampur Area, Surajpur project offices, and Darima Airport corporate pickups.",
    zones: [
      "SECL Bishrampur Area",
      "Surajpur & Ambikapur Corridor",
      "Bishrampur Railway Station",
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
    b2bHighlight:
      "Executive airport transfers from Veer Surendra Sai Airport (JRG) and monthly corporate cabs for Vedanta Aluminium, MCL IB Valley, and Belpahar.",
    zones: [
      "Vedanta Aluminium Jharsuguda",
      "Veer Surendra Sai Airport (JRG)",
      "MCL IB Valley & Brajrajnagar",
      "Belpahar & Jharsuguda Junction",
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
    b2bHighlight:
      "Corporate fleet support for MCL Headquarters Burla, Hindalco Hirakud, and western Odisha industrial corridors.",
    zones: [
      "MCL Headquarters Burla",
      "Hindalco Hirakud",
      "Ainthapali Commercial Hub",
      "Sambalpur Junction",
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
    b2bHighlight:
      "Corporate airport pickups from Birsa Munda Airport (IXR) and B2B cab services for CCL Headquarters, CMPDI, and HEC Hatia.",
    zones: [
      "Birsa Munda Airport (IXR)",
      "CCL Headquarters & CMPDI",
      "HEC & Hatia Industrial Area",
      "Lalpur & Main Road Corporate Hub",
    ],
  },
  {
    slug: "garhwa",
    name: "Garhwa",
    state: "Jharkhand",
    regionCode: "IN-JH",
    lat: "24.1597",
    lng: "83.8065",
    desk: "korba",
    b2bHighlight:
      "Monthly site vehicles and interstate executive cabs connecting Garhwa, Rehla industrial belt, Sonbhadra, and Ambikapur.",
    zones: [
      "Garhwa Road Junction",
      "Ranka More & Rehla Industrial Belt",
      "Chhattisgarh-UP Border Logistics Hub",
    ],
  },
  {
    slug: "renukoot",
    name: "Renukoot",
    state: "Uttar Pradesh",
    regionCode: "IN-UP",
    lat: "24.2055",
    lng: "83.0360",
    desk: "korba",
    b2bHighlight:
      "Corporate cab services for Hindalco Industries Renukoot, Pipri power projects, and Varanasi airport executive transfers.",
    zones: [
      "Hindalco Industries Renukoot",
      "Renukoot Railway Station",
      "Pipri & Sonbhadra Power Corridor",
    ],
  },
  {
    slug: "shaktinagar",
    name: "Shaktinagar",
    state: "Uttar Pradesh",
    regionCode: "IN-UP",
    lat: "24.1010",
    lng: "82.7120",
    desk: "korba",
    b2bHighlight:
      "24/7 B2B cab attachments for NTPC Singrauli (Shaktinagar), NCL coal projects, and Anpara–Obra thermal power belt.",
    zones: [
      "NTPC Singrauli (Shaktinagar)",
      "NCL Coal Projects",
      "Anpara & Obra Power Belt",
    ],
  },
  {
    slug: "sonbhadra",
    name: "Sonbhadra",
    state: "Uttar Pradesh",
    regionCode: "IN-UP",
    lat: "24.6850",
    lng: "83.0680",
    desk: "korba",
    b2bHighlight:
      "Commercial vehicles on monthly and daily contract across Robertsganj, Chopan, Anpara, Obra, and Singrauli energy corridor.",
    zones: [
      "Robertsganj & Chopan",
      "Anpara, Obra & Renukoot Belt",
      "Singrauli-Varanasi Highway",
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
    b2bHighlight:
      "Corporate cab rentals for Rajnandgaon Industrial Estate, G.E. Road offices, and Durg–Nagpur NH-53 business travel.",
    zones: [
      "Industrial Estate Rajnandgaon",
      "G.E. Road Commercial Corridor",
      "Durg-Nagpur NH-53 Highway",
    ],
  },
];

/* =========================================================
   UTILITIES & RESOLUTION (WITH LEGACY ALIASES)
========================================================= */

const CITY_ALIASES: Record<string, string> = {
  "nava-raipur": "naya-raipur",
  "atal-nagar": "naya-raipur",
  "korba-chhattisgarh": "korba",
  "raipur-chhattisgarh": "raipur",
};

function slugify(value: string) {
  const clean = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return CITY_ALIASES[clean] ?? clean;
}

function resolveCity(cityParam: string): CorporateCity | null {
  const cleanSlug = slugify(decodeURIComponent(cityParam));
  return CORPORATE_CITIES.find((c) => c.slug === cleanSlug) ?? null;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return CORPORATE_CITIES.map((city) => ({ city: city.slug }));
}

function getRelatedCorporateCities(current: CorporateCity) {
  const sameState = CORPORATE_CITIES.filter(
    (c) => c.slug !== current.slug && c.state === current.state
  );
  const otherState = CORPORATE_CITIES.filter(
    (c) => c.slug !== current.slug && c.state !== current.state
  );
  const pool = [...sameState, ...otherState];
  const idx = CORPORATE_CITIES.findIndex((c) => c.slug === current.slug);
  const offset = idx >= 0 ? (idx * 3) % pool.length : 0;

  const result: CorporateCity[] = [];
  for (let i = 0; i < 6 && i < pool.length; i++) {
    result.push(pool[(offset + i) % pool.length]);
  }
  return result;
}

/* =========================================================
   METADATA (SEO + AEO + GEO B2B MASTER)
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
      title: "Corporate Car Rental & B2B Taxi Service",
      robots: { index: false, follow: true },
    };
  }

  const cityName = cityInfo.name;
  const phoneDisplay =
    cityInfo.desk === "korba" ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY;
  const tariff = getCorporateTariffSummary();

  const title = `Corporate Taxi & Monthly Car Rental in ${cityName} @ ${tariff.startingB2BFareFormatted} | GST B2B Cab`;
  const fullTitle = `${title} | ${BUSINESS_NAME}`;
  const description = `24/7 corporate taxi, monthly car attachments & B2B duty cabs in ${cityName}, ${cityInfo.state} starting @ ${tariff.startingB2BFareFormatted} (Dzire 8hr/80km), ${formatINR(
    tariff.ertiga.duty8hr
  )} (Ertiga) & ${formatINR(
    tariff.crysta.duty8hr
  )} (Crysta) + GST. Direct owner dispatch. Call ${phoneDisplay}.`;
  const canonical = `${SITE_URL}/corporate-taxi/${cityInfo.slug}`;

  const keywords = [
    `corporate car rental ${cityName}`,
    `corporate car rental in ${cityName} ${cityInfo.state}`,
    `corporate taxi service in ${cityName}`,
    `monthly cab rental ${cityName}`,
    `monthly car attachment ${cityName}`,
    `commercial taxi ${cityName}`,
    `B2B taxi service ${cityName}`,
    `corporate cab vendor registration ${cityName}`,
    `executive cab service ${cityName}`,
    `industrial plant visitor taxi ${cityName}`,
    `GST billing cab service ${cityName}`,
    `Innova Crysta corporate hire ${cityName}`,
    `company car rental ${cityName}`,
    `one way corporate cab ${cityName}`,
    BUSINESS_NAME,
  ];

  return {
    title,
    description,
    keywords,
    category: "Corporate Taxi, B2B Cab & Monthly Car Rental",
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
      "ai:entity": `${BUSINESS_NAME} — B2B Corporate Taxi & Monthly Car Rental`,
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
          alt: `Corporate Car Rental & B2B Taxi Service in ${cityName} - ${BUSINESS_NAME}`,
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

export default async function CorporateTaxiPage({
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
    permanentRedirect(`/corporate-taxi/${cityInfo.slug}`);
  }

  const cityName = cityInfo.name;
  const canonical = `${SITE_URL}/corporate-taxi/${cityInfo.slug}`;
  const relatedCities = getRelatedCorporateCities(cityInfo);
  const tariff = getCorporateTariffSummary();

  const activePhoneDisplay =
    cityInfo.desk === "korba" ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY;
  const activePhoneTel =
    cityInfo.desk === "korba" ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL;
  const activeWhatsapp =
    cityInfo.desk === "korba" ? KORBA_WHATSAPP : RAIPUR_WHATSAPP;

  const faqs = [
    {
      question: `What are the corporate B2B taxi and monthly car rental rates in ${cityName}, ${cityInfo.state}?`,
      answer: `Direct answer: ${BUSINESS_NAME} offers B2B corporate duty slabs in ${cityName} starting at ${formatINR(
        tariff.sedan.duty8hr
      )} (8 Hrs / 80 Km) for Maruti Swift Dzire (${formatINR(
        tariff.ertiga.duty8hr
      )} Ertiga, ${formatINR(
        tariff.crysta.duty8hr
      )} Innova Crysta) + GST, and ${formatINR(
        tariff.sedan.duty12hr
      )} (12 Hrs / 120 Km) + GST. Custom monthly retention packages (2,500 km / 30 days) are also available.`,
    },
    {
      question: `How does the monthly corporate credit facility work in ${cityName}?`,
      answer: `Once onboarded with ${BUSINESS_NAME}, employees and visiting executives can book cabs cashlessly. Signed/digital duty slips are tracked per trip, and a consolidated GST invoice is shared fortnightly or monthly.`,
    },
    {
      question: `Can we attach a dedicated car exclusively for our company on a monthly basis in ${cityName}?`,
      answer: `Yes. Our Monthly Car Attachment model provides a commercial-plated AC car (Swift Dzire, Maruti Ertiga, or Toyota Innova Crysta) with a verified driver—commonly 2,500 km / 30 days—plus replacement vehicle support.`,
    },
    {
      question: `Which industrial zones and corporate hubs in ${cityName} do you cover?`,
      answer: `In ${cityName} (${cityInfo.state}), we provide 24/7 corporate fleet coverage across ${cityInfo.zones.join(
        ", "
      )} as well as direct airport and railway transfers. Call ${activePhoneDisplay}.`,
    },
    {
      question: `Do you provide GST-compliant invoices for corporate cab bookings?`,
      answer: `Yes, 100% GST-compliant corporate invoices are provided for company accounts, PSU vendor compliance, and tax audits across ${cityName} and ${cityInfo.state}.`,
    },
    {
      question: `Are your corporate drivers trained for executive, plant, and airport duties?`,
      answer: `Yes. Drivers are background-verified, punctual, familiar with industrial safety norms (NTPC, BALCO, SECL, JSPL, Vedanta, BSP), and experienced in early-morning and late-night airport runs.`,
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: `Corporate Taxi & Monthly Car Rental in ${cityName} @ ${tariff.startingB2BFareFormatted} | ${BUSINESS_NAME}`,
        description: `Corporate taxi services, monthly car attachments, GST billing, and executive airport transfers in ${cityName}, ${cityInfo.state}.`,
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
            name: "Corporate Solutions",
            item: `${SITE_URL}/corporate-taxi`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `Corporate Taxi ${cityName}`,
            item: canonical,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency", "TaxiService"],
        "@id": `${canonical}#localbusiness`,
        name: `${BUSINESS_NAME} - Corporate Taxi & Monthly Car Rental in ${cityName}`,
        url: canonical,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: activePhoneTel,
        email: "khaturides@gmail.com",
        priceRange: `${tariff.startingB2BFareFormatted} - ${formatINR(
          tariff.highB2BFare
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
          ...cityInfo.zones.map((zone) => ({
            "@type": "Place",
            name: `${zone}, ${cityName}`,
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
        serviceType: "Corporate Car Rental, Monthly Cab Attachment & B2B Taxi",
        name: `Corporate Taxi & Monthly Car Rental in ${cityName}`,
        description: `Dedicated monthly car rentals, GST-billed corporate taxis starting @ ${tariff.startingB2BFareFormatted}, industrial site commute fleets, and VIP executive airport transfers in ${cityName}, ${cityInfo.state}.`,
        url: canonical,
        provider: {
          "@id": `${canonical}#localbusiness`,
        },
        areaServed: [
          { "@type": "City", name: cityName },
          { "@type": "State", name: cityInfo.state },
          ...cityInfo.zones.map((zone) => ({
            "@type": "Place",
            name: `${zone}, ${cityName}`,
          })),
        ],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: String(tariff.startingB2BFare),
          highPrice: String(tariff.highB2BFare),
          availability: "https://schema.org/InStock",
          offerCount: "3",
          url: canonical,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${cityName} Corporate Mobility Solutions`,
          itemListElement: [
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(tariff.sedan.duty8hr),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Corporate Executive Sedan Duty in ${cityName} (8 Hrs / 80 Kms)`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(tariff.ertiga.duty8hr),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `Corporate 7-Seater Ertiga Duty in ${cityName} (8 Hrs / 80 Kms)`,
              },
            },
            {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(tariff.crysta.duty8hr),
              availability: "https://schema.org/InStock",
              itemOffered: {
                "@type": "Service",
                name: `VIP Innova Crysta Corporate Duty in ${cityName} (8 Hrs / 80 Kms)`,
              },
            },
          ],
        },
      },
      {
        "@type": "HowTo",
        "@id": `${canonical}#howto`,
        name: `How to Onboard Corporate Taxi or Monthly Car Rental in ${cityName}`,
        description: `4-step B2B vendor onboarding process for ${cityName} with ${BUSINESS_NAME}.`,
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Share Fleet & Route Needs",
            text: `Share monthly vehicle count, routes, and industrial/office zones in ${cityName}.`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Receive B2B Tariff Card",
            text: "Get GST-ready duty slabs and monthly retention quotes.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Complete Vendor Onboarding",
            text: "Sign SLA and credit cycle terms with our B2B desk.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Start 24/7 Dispatch",
            text: `Book via phone or WhatsApp at ${activePhoneDisplay} with consolidated billing.`,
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
    `Corporate taxi service in ${cityName}`,
    `Monthly car rental ${cityName}`,
    `B2B cab service ${cityName}`,
    `Commercial vehicle on rent ${cityName}`,
    `Company cab attachment ${cityName}`,
    `Executive Innova Crysta hire ${cityName}`,
    `Corporate airport transfer ${cityName}`,
    `GST billed taxi service ${cityName}`,
    `Plant visitor cab ${cityName}`,
    `Employee transport service ${cityName}`,
    `Corporate cab vendor registration ${cityName}`,
    `Long term car rental with driver ${cityName}`,
    `One way corporate cab ${cityName}`,
  ];

  const makeFleetWhatsapp = (fleetName: string, rate: number) =>
    `https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(
      `Hello ${BUSINESS_NAME}, we want a B2B quote for ${fleetName} in ${cityName} (8hr/80km @ ${formatINR(
        rate
      )} + GST). Please share monthly attachment & SLA details.`
    )}`;

  const whatsappUrl = makeFleetWhatsapp(
    "Corporate Fleet",
    tariff.startingB2BFare
  );

  return (
    <>
      <Navbar />
      <FloatingContact origin={cityName} destination="Corporate Travel" />

      <main className="flex flex-col min-h-screen bg-slate-50 font-sans">
        {/* Unified SEO + AEO + GEO JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* Corporate Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="bg-slate-950 text-slate-400 text-xs py-2 px-4 sm:px-6 lg:px-8 flex items-center gap-2"
        >
          <Link href="/" className="hover:text-blue-400 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span>Corporate Solutions</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white font-semibold">{cityName}</span>
        </nav>

        {/* Dynamic B2B Hero Section */}
        <CorporateHero initialCity={cityName} />

        {/* SECTION 1: B2B VALUE PROPOSITION */}
        <div className="bg-white border-b border-slate-200 py-10 shadow-sm relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-200">
              <div className="px-4 hover:-translate-y-1 transition-transform">
                <FileCheck className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h2 className="font-black text-slate-900 text-lg">
                  100% GST Compliant
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  Input Tax Credit (ITC) Ready Bills for your accounts
                </p>
              </div>
              <div className="px-4 hover:-translate-y-1 transition-transform">
                <Building2 className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h2 className="font-black text-slate-900 text-lg">
                  Starts @ {tariff.startingB2BFareFormatted}
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  8hr/80km B2B Duty &amp; Monthly Credit Cycles
                </p>
              </div>
              <div className="px-4 hover:-translate-y-1 transition-transform">
                <UserCheck className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h2 className="font-black text-slate-900 text-lg">
                  Dedicated Manager
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  Single Point of Contact for all your bookings
                </p>
              </div>
              <div className="px-4 hover:-translate-y-1 transition-transform">
                <ShieldCheck className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h2 className="font-black text-slate-900 text-lg">
                  Verified Drivers
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                  Highly trained &amp; background-checked chauffeurs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: TRUSTED BY SECTORS */}
        <section className="py-12 bg-slate-100 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6">
              Serving Leading Industries &amp; Corporate Sectors in{" "}
              {cityInfo.state}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-75">
              <div className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Building2 /> Mining &amp; Coal Vendors
              </div>
              <div className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Settings /> Power &amp; Steel Plants
              </div>
              <div className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Briefcase /> Banking &amp; EPC Firms
              </div>
              <div className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Building2 /> Healthcare &amp; Pharma
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: SERVICES OFFERED */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-wider mb-3">
                <IndianRupee className="w-3.5 h-3.5" /> {cityName}, {cityInfo.state}{" "}
                • B2B Duty Starts @ {tariff.startingB2BFareFormatted}
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                Corporate Taxi &amp; Monthly Car Rental in{" "}
                <span className="text-blue-700">{cityName}</span>
              </h1>
              <p className="text-slate-600 mt-6 text-lg">
                Direct answer: Book GST-billed B2B corporate taxis, monthly car
                attachments, and executive airport transfers in {cityName}{" "}
                starting @ <strong>{tariff.startingB2BFareFormatted}</strong>.{" "}
                {cityInfo.b2bHighlight}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-50 p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-400 transition-all duration-300">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <CarFront className="w-7 h-7 text-blue-700" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Monthly Car Attachment
                </h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Hire commercial cars on a monthly retention basis (e.g., 2,500
                  Kms / 30 Days). Ideal for project engineers, sales teams, and
                  regional managers in {cityName}.
                </p>
                <ul className="space-y-3 text-sm font-bold text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    Fixed Monthly Budgeting
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    Replacement Car Guarantee
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    Maintenance &amp; Permits Included
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-400 transition-all duration-300">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <Briefcase className="w-7 h-7 text-blue-700" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Executive &amp; CXO Travel
                </h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Premium AC fleet (Toyota Innova Crysta, Maruti Ertiga, Swift
                  Dzire) with disciplined, experienced chauffeurs for VIP guests
                  and senior management.
                </p>
                <ul className="space-y-3 text-sm font-bold text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    Clean &amp; Sanitized Cabins
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    Strict Punctuality Standards
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    24/7 Priority Dispatch Support
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-400 transition-all duration-300">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-blue-700" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Hotel, Plant &amp; Airport Transfers
                </h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Seamless point-to-point transfers for corporate conferences,
                  industrial plant audits, and early morning flight arrivals in
                  and around {cityName}.
                </p>
                <ul className="space-y-3 text-sm font-bold text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    Flight-Tracked Airport Pickups
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    Bulk &amp; Multi-Car Management
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />{" "}
                    Intercity One-Way Corporate Drops
                  </li>
                </ul>
              </div>
            </div>

            {/* HYPERLOCAL CORPORATE & INDUSTRIAL COVERAGE ZONES (GEO SIGNAL) */}
            {cityInfo.zones.length > 0 && (
              <div className="mt-14 rounded-3xl bg-blue-50/70 border border-blue-100 p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-blue-700 shrink-0" />
                  <h2 className="text-lg font-black text-slate-900">
                    Key Corporate &amp; Industrial Zones Covered in {cityName} (
                    {cityInfo.state})
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {cityInfo.zones.map((zone) => (
                    <span
                      key={zone}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-blue-200 text-xs font-semibold text-slate-700"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: HOW IT WORKS (The Process) */}
        <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.15),transparent_50%)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black mb-4">
                How to Partner With Us
              </h2>
              <p className="text-slate-400">
                A simple, transparent 4-step onboarding process for corporate
                clients in {cityName}.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center relative">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6 shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                  1
                </div>
                <h3 className="text-xl font-bold mb-2">Share Needs</h3>
                <p className="text-slate-400 text-sm">
                  Tell us your fleet size, routes, and monthly usage in{" "}
                  {cityName}.
                </p>
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] border-t-2 border-dashed border-slate-600" />
              </div>
              <div className="text-center relative">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6 shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                  2
                </div>
                <h3 className="text-xl font-bold mb-2">Get Proposal</h3>
                <p className="text-slate-400 text-sm">
                  We provide a customized B2B tariff card with GST &amp; credit
                  terms.
                </p>
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] border-t-2 border-dashed border-slate-600" />
              </div>
              <div className="text-center relative">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6 shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                  3
                </div>
                <h3 className="text-xl font-bold mb-2">Sign Agreement</h3>
                <p className="text-slate-400 text-sm">
                  Quick vendor registration and SLA sign-off.
                </p>
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] border-t-2 border-dashed border-slate-600" />
              </div>
              <div className="text-center relative">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl font-black mx-auto mb-6 shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Start Booking</h3>
                <p className="text-slate-400 text-sm">
                  Book cabs instantly via phone or WhatsApp with your dedicated
                  account manager.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: OUR CORPORATE FLEET */}
        <section className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
                  Our Corporate Fleet in {cityName}
                </h2>
                <p className="text-slate-600 text-lg">
                  Well-maintained, commercial-plated AC vehicles ready for your
                  business.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">
                    Executive Sedan
                  </h3>
                  <p className="text-blue-600 font-bold text-sm mb-2">
                    Maruti Swift Dzire / Hyundai Aura
                  </p>
                  <p className="inline-block rounded-lg bg-blue-50 px-3 py-1 text-xs font-black text-blue-800 mb-4">
                    8hr/80km: {formatINR(tariff.sedan.duty8hr)} • 12hr/120km:{" "}
                    {formatINR(tariff.sedan.duty12hr)} + GST
                  </p>
                  <div className="bg-slate-50 p-4 rounded-xl mb-5 text-sm text-slate-600 font-medium">
                    Ideal for regular site visits, daily official commuting, and
                    sales team movements. Cost-effective and highly reliable.
                  </div>
                </div>
                <a
                  href={makeFleetWhatsapp("Executive Sedan", tariff.sedan.duty8hr)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-black text-white transition hover:bg-blue-700"
                >
                  <MessageCircle className="w-4 h-4" /> Request B2B Quote
                </a>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all border-t-4 border-t-blue-500 relative flex flex-col justify-between">
                <div>
                  <div className="absolute top-4 right-4 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
                    Most Demanded
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mt-2">
                    MUV / SUV
                  </h3>
                  <p className="text-blue-600 font-bold text-sm mb-2">
                    Maruti Ertiga (7-Seater)
                  </p>
                  <p className="inline-block rounded-lg bg-blue-50 px-3 py-1 text-xs font-black text-blue-800 mb-4">
                    8hr/80km: {formatINR(tariff.ertiga.duty8hr)} • 12hr/120km:{" "}
                    {formatINR(tariff.ertiga.duty12hr)} + GST
                  </p>
                  <div className="bg-slate-50 p-4 rounded-xl mb-5 text-sm text-slate-600 font-medium">
                    Perfect for engineering teams (up to 6 passengers), airport
                    transfers with luggage, and intercity branch visits.
                  </div>
                </div>
                <a
                  href={makeFleetWhatsapp("Maruti Ertiga", tariff.ertiga.duty8hr)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-black text-white transition hover:bg-blue-800"
                >
                  <MessageCircle className="w-4 h-4" /> Request B2B Quote
                </a>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">
                    Premium SUV
                  </h3>
                  <p className="text-blue-600 font-bold text-sm mb-2">
                    Toyota Innova Crysta
                  </p>
                  <p className="inline-block rounded-lg bg-blue-50 px-3 py-1 text-xs font-black text-blue-800 mb-4">
                    8hr/80km: {formatINR(tariff.crysta.duty8hr)} • 12hr/120km:{" "}
                    {formatINR(tariff.crysta.duty12hr)} + GST
                  </p>
                  <div className="bg-slate-50 p-4 rounded-xl mb-5 text-sm text-slate-600 font-medium">
                    The preferred choice for VIPs, Directors, auditors, and
                    long-distance corporate highway travel with maximum comfort.
                  </div>
                </div>
                <a
                  href={makeFleetWhatsapp(
                    "Toyota Innova Crysta",
                    tariff.crysta.duty8hr
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-black text-white transition hover:bg-blue-700"
                >
                  <MessageCircle className="w-4 h-4" /> Request B2B Quote
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: B2B FAQs */}
        <section className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                Corporate Billing &amp; FAQs
              </h2>
            </div>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-slate-50 p-8 rounded-3xl border border-slate-100"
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
          </div>
        </section>

        {/* SECTION 7: FINAL CALL TO ACTION */}
        <section className="py-20 bg-blue-600 text-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-6">
              Ready to upgrade your company&apos;s transport in {cityName}?
            </h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
              Get in touch with our B2B dispatch desk at{" "}
              <strong>{activePhoneDisplay}</strong> today (B2B duty starting @{" "}
              {tariff.startingB2BFareFormatted}). We will review your monthly
              usage and share a competitive corporate tariff card.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={`tel:${activePhoneTel || PHONE}`}
                className="bg-white text-blue-700 font-black text-lg px-8 py-4 rounded-xl shadow-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-5 h-5" /> Call {activePhoneDisplay}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                WhatsApp B2B Desk <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="mailto:khaturides@gmail.com"
                className="bg-blue-800 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:bg-blue-900 transition-colors flex items-center justify-center gap-2"
              >
                <FileText className="w-5 h-5" /> Email Requirements
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 8: POPULAR B2B SEARCHES */}
        <section className="py-12 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Search className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-800">
                Popular Corporate Cab Searches in {cityName}
              </h2>
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              {seoKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs sm:text-sm font-semibold text-slate-500 hover:border-blue-400 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-default"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: INTERNAL LINKING TO OTHER CORPORATE HUBS & SERVICES */}
        <section className="py-12 bg-slate-50 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-900">
              Explore Corporate &amp; Intercity Cab Services in {cityName} &amp;
              Other Hubs
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Dedicated B2B monthly car rentals, hourly cabs, and airport
              transfers across Chhattisgarh, Odisha, Jharkhand &amp; UP.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href={`/car-rental/${cityInfo.slug}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-blue-400 hover:bg-blue-50"
              >
                <span className="text-sm font-bold text-slate-800">
                  Local Hourly Car Rental in {cityName}
                </span>
                <ArrowRight className="w-4 h-4 text-blue-600 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/airport-taxi/${cityInfo.slug}-to-raipur-airport`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-blue-400 hover:bg-blue-50"
              >
                <span className="text-sm font-bold text-slate-800">
                  {cityName} to Raipur Airport Executive Taxi
                </span>
                <ArrowRight className="w-4 h-4 text-blue-600 transition group-hover:translate-x-1" />
              </Link>
              {cityInfo.slug !== "raipur" && (
                <Link
                  href={`/cab-service/${cityInfo.slug}-to-raipur`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <span className="text-sm font-bold text-slate-800">
                    {cityName} to Raipur One-Way Cab
                  </span>
                  <ArrowRight className="w-4 h-4 text-blue-600 transition group-hover:translate-x-1" />
                </Link>
              )}
              {relatedCities.map((other) => (
                <Link
                  key={other.slug}
                  href={`/corporate-taxi/${other.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <span className="text-sm font-bold text-slate-800">
                    Corporate Car Rental in {other.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-blue-600 transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}