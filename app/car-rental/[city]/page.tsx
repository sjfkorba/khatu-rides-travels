// app/car-rental/[city]/page.tsx

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";

import RentalHero from "@/components/RentalHero";
import { PHONE } from "@/components/data";
import Navbar from "@/components/landing/Navbar";
import FloatingContact from "@/components/FloatingContact";

import {
  Briefcase,
  ShoppingBag,
  Map,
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
   CITY MASTER DATA (28 SYNCED GBP LOCAL RENTAL HUBS)
========================================================= */

type CityInfo = {
  slug: string;
  name: string;
  state: string;
  desk: "korba" | "raipur";
  localHighlight: string;
  landmarks: string[];
};

const CITIES: CityInfo[] = [
  {
    slug: "korba",
    name: "Korba",
    state: "Chhattisgarh",
    desk: "korba",
    localHighlight:
      "Headquartered at Bus Stand Road, Korba — providing instant 24/7 hourly cabs, PSU corporate monthly rentals (NTPC, BALCO, SECL), and local city sightseeing across Korba.",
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
    desk: "korba",
    localHighlight:
      "Flexible hourly cab service in Kharsia for railway station transfers, local market errands, and Raigarh–Korba highway industrial visits.",
    landmarks: ["Kharsia Railway Station", "Main Market", "Raigarh Road"],
  },
  {
    slug: "katghora",
    name: "Katghora",
    state: "Chhattisgarh",
    desk: "korba",
    localHighlight:
      "Local and semi-outstation hourly cabs in Katghora serving Korba–Ambikapur highway transit, Kendai Waterfall, and nearby SECL areas.",
    landmarks: ["Katghora Bus Stand", "Ambikapur Highway", "Korba Road"],
  },
  {
    slug: "dipka",
    name: "Dipka",
    state: "Chhattisgarh",
    desk: "korba",
    localHighlight:
      "Dedicated SECL Dipka corporate and family cab rentals for mine inspections, Pragati Nagar pickups, and Korba–Katghora local errands.",
    landmarks: ["SECL Dipka Colony", "Pragati Nagar", "Gevra Road", "Urja Nagar"],
  },
  {
    slug: "gevra",
    name: "Gevra",
    state: "Chhattisgarh",
    desk: "korba",
    localHighlight:
      "24/7 hourly AC taxis for SECL Gevra project executives, Gevra Road Station pickups, and Dipka–Kusmunda industrial visits.",
    landmarks: ["SECL Gevra Area", "Gevra Road Station", "Dipka Chowk"],
  },
  {
    slug: "kusmunda",
    name: "Kusmunda",
    state: "Chhattisgarh",
    desk: "korba",
    localHighlight:
      "Reliable half-day and full-day cabs in Kusmunda for SECL colliery visits, Vikas Nagar pickups, and Korba city shopping.",
    landmarks: ["SECL Kusmunda Colony", "Vikas Nagar", "Korba Bypass"],
  },
  {
    slug: "balco",
    name: "Balco",
    state: "Chhattisgarh",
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
    desk: "korba",
    localHighlight:
      "Hourly waiting cabs and city transfers from Uslapur Railway Station across Bilaspur, Mungeli Road, and High Court Bodri.",
    landmarks: ["Uslapur Railway Station", "Mungeli Road", "Nehru Chowk"],
  },
  {
    slug: "sakti",
    name: "Sakti",
    state: "Chhattisgarh",
    desk: "korba",
    localHighlight:
      "Local chauffeur-driven cabs in Sakti for district office visits, Sakti Railway Station pickups, and Champa–Raigarh highway travel.",
    landmarks: ["Sakti Railway Station", "Main Market", "Champa Road"],
  },
  {
    slug: "surajpur",
    name: "Surajpur",
    state: "Chhattisgarh",
    desk: "korba",
    localHighlight:
      "Hourly car rentals in Surajpur for district administrative visits, Bishrampur SECL travel, and Ambikapur highway transfers.",
    landmarks: ["Surajpur Town", "Bishrampur Road", "Ambikapur Highway"],
  },
  {
    slug: "bishrampur",
    name: "Bishrampur",
    state: "Chhattisgarh",
    desk: "korba",
    localHighlight:
      "Local AC cab service for SECL Bishrampur Colony, Bishrampur Railway Station, and Surajpur–Ambikapur corporate trips.",
    landmarks: ["SECL Bishrampur Colony", "Bishrampur Station", "Main Market"],
  },
  {
    slug: "garhwa",
    name: "Garhwa",
    state: "Jharkhand",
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
   METADATA (SEO, AEO & GEO)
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

  // Uses layout.tsx template: "%s | Khatu Rides Travels Co."
  const title = `Local Car Rental & Hourly Cab Service in ${cityName}, ${cityInfo.state}`;
  const fullTitle = `${title} | ${BUSINESS_NAME}`;
  const description = `Book 4hr/40km, 8hr/80km & 12hr/120km local car rental with driver in ${cityName}, ${cityInfo.state}. Clean AC Swift Dzire, Ertiga & Innova Crysta for city tours, corporate PSU visits, hospitals & weddings. Call ${phoneDisplay}.`;
  const canonical = `${SITE_URL}/car-rental/${cityInfo.slug}`;

  const keywords = [
    `car rental ${cityName}`,
    `car rental in ${cityName} ${cityInfo.state}`,
    `car rental with driver in ${cityName}`,
    `local taxi in ${cityName}`,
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
          alt: `Local Car Rental & Hourly Cab Service in ${cityName} - ${BUSINESS_NAME}`,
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

  // 301 Permanent Redirect for uppercase or alias slugs cleanly
  if (cityParam !== cityInfo.slug) {
    permanentRedirect(`/car-rental/${cityInfo.slug}`);
  }

  const cityName = cityInfo.name;
  const canonical = `${SITE_URL}/car-rental/${cityInfo.slug}`;
  const nearbyCities = getNearbyCities(cityInfo);

  const activePhoneDisplay =
    cityInfo.desk === "korba" ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY;
  const activePhoneTel =
    cityInfo.desk === "korba" ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL;
  const activeWhatsapp =
    cityInfo.desk === "korba" ? KORBA_WHATSAPP : RAIPUR_WHATSAPP;

  const faqs = [
    {
      question: `What local hourly cab packages are available in ${cityName}, ${cityInfo.state}?`,
      answer: `${BUSINESS_NAME} offers 3 flexible chauffeur-driven local car rental packages in ${cityName}: Half Day (4 Hours / 40 Kms), Full Day (8 Hours / 80 Kms), and Extended Day (12 Hours / 120 Kms) in AC Swift Dzire, Maruti Ertiga, and Toyota Innova Crysta.`,
    },
    {
      question: `Which areas in ${cityName} are covered for doorstep pickup?`,
      answer: `We provide 24/7 doorstep pickup across ${cityInfo.landmarks.join(", ")} and all surrounding residential and industrial colonies in ${cityName}. Call ${activePhoneDisplay} for quick dispatch.`,
    },
    {
      question: `What happens if I exceed the 8 Hours / 80 Kms limit in ${cityName}?`,
      answer: `If your local trip extends beyond the selected package limit, only standard extra per-kilometer and extra per-hour charges apply based on your chosen vehicle (Sedan, Ertiga, or Innova Crysta). All extra rates are confirmed upfront before pickup.`,
    },
    {
      question: `Can I take a local hourly rental cab outside ${cityName}?`,
      answer: `Hourly packages (4hr/40km, 8hr/80km, 12hr/120km) are designed for travel within ${cityName} city limits. For intercity or interstate travel, you can book our dedicated one-way or round-trip outstation cab service.`,
    },
    {
      question: `Do you provide monthly corporate car rentals with GST billing in ${cityName}?`,
      answer: `Yes! We supply verified commercial sedans and SUVs on daily hourly packages as well as monthly corporate contracts with proper GST invoices for offices, PSU plants, hospital visits, and weddings in ${cityName}.`,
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
        name: `Local Car Rental & Hourly Cab Service in ${cityName}, ${cityInfo.state} | ${BUSINESS_NAME}`,
        description: `Book 4hr/40km, 8hr/80km, and 12hr/120km local car rental with driver in ${cityName}, ${cityInfo.state}.`,
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${canonical}#service`,
        },
        breadcrumb: {
          "@id": `${canonical}#breadcrumb`,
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
        "@type": "Service",
        "@id": `${canonical}#service`,
        serviceType: "Local Car Rental with Driver",
        name: `Local Hourly Cab Rental in ${cityName}`,
        description: `Full-day, half-day, and extended hourly AC cab rental packages in ${cityName}, ${cityInfo.state} including 4hr/40km, 8hr/80km, and 12hr/120km options with verified drivers.`,
        url: canonical,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: [
          { "@type": "City", name: cityName },
          { "@type": "State", name: cityInfo.state },
          ...cityInfo.landmarks.map((area) => ({
            "@type": "Place",
            name: `${area}, ${cityName}`,
          })),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${cityName} Hourly Car Rental Packages`,
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Half Day Cab Rental in ${cityName} (4 Hours / 40 Kms)`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Full Day Cab Rental in ${cityName} (8 Hours / 80 Kms)`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Extended Day Cab Rental in ${cityName} (12 Hours / 120 Kms)`,
              },
            },
          ],
        },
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
    `Local taxi in ${cityName}`,
    `Car rental with driver in ${cityName}`,
    `Full day cab ${cityName}`,
    `Half day taxi ${cityName}`,
    `8 hours 80 km cab ${cityName}`,
    `4 hours 40 km taxi ${cityName}`,
    `12 hours 120 km car rental ${cityName}`,
    `City tour taxi ${cityName}`,
    `Hospital visit cab ${cityName}`,
    `Corporate hourly cab ${cityName}`,
    `Monthly car rental ${cityName}`,
    `Swift Dzire rental ${cityName}`,
    `Ertiga full day fare ${cityName}`,
    `Innova Crysta rental ${cityName}`,
  ];

  const whatsappMessage = encodeURIComponent(
    `Hello ${BUSINESS_NAME}, I want to book a local hourly car rental in ${cityName}.\n\nPackage: 4hr/40km, 8hr/80km, or 12hr/120km\n\nPlease share vehicle availability and package rates.`
  );
  const whatsappUrl = `https://wa.me/${activeWhatsapp}?text=${whatsappMessage}`;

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
              <span className="inline-block px-3.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-extrabold uppercase tracking-wider mb-3">
                {cityName}, {cityInfo.state}
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                Flexible Hourly Packages in {cityName}
              </h2>
              <p className="text-slate-600 mt-4 text-lg">
                {cityInfo.localHighlight}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Package 1 */}
              <div className="bg-slate-50 rounded-[32px] p-8 border border-slate-200 hover:shadow-xl hover:border-pink-300 transition-all text-center">
                <div className="bg-pink-100 text-pink-700 font-bold px-4 py-1.5 rounded-full inline-block mb-6 text-sm">
                  Half Day
                </div>
                <h3 className="text-4xl font-black text-slate-900 mb-2">
                  4 Hrs
                </h3>
                <p className="text-xl font-bold text-slate-500 mb-6">
                  40 Kms Limit
                </p>
                <p className="text-slate-600 text-sm font-medium mb-8">
                  Perfect for short business meetings, quick shopping trips, or
                  station/airport transfers with waiting time in {cityName}.
                </p>
                <div className="border-t border-slate-200 pt-6">
                  <a
                    href={`tel:${activePhoneTel || PHONE}`}
                    className="text-pink-600 font-bold hover:text-pink-700 flex items-center justify-center gap-2"
                  >
                    Get Quote <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Package 2 */}
              <div className="bg-gradient-to-b from-rose-50 to-pink-50 rounded-[32px] p-8 border-2 border-rose-400 shadow-lg relative text-center md:scale-105 z-10">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black px-6 py-1.5 rounded-full text-sm shadow-md uppercase tracking-wider">
                  Most Popular
                </div>
                <div className="bg-rose-200 text-rose-800 font-bold px-4 py-1.5 rounded-full inline-block mt-4 mb-6 text-sm">
                  Full Day
                </div>
                <h3 className="text-4xl font-black text-slate-900 mb-2">
                  8 Hrs
                </h3>
                <p className="text-xl font-bold text-rose-600 mb-6">
                  80 Kms Limit
                </p>
                <p className="text-slate-700 text-sm font-medium mb-8">
                  The standard choice for local city tours, multiple corporate
                  visits, hospital appointments, or family functions in{" "}
                  {cityName}.
                </p>
                <div className="border-t border-rose-200 pt-6">
                  <a
                    href={`tel:${activePhoneTel || PHONE}`}
                    className="bg-rose-500 text-white font-bold py-3 px-6 rounded-xl hover:bg-rose-600 transition-colors inline-block w-full"
                  >
                    Book Full Day Cab
                  </a>
                </div>
              </div>

              {/* Package 3 */}
              <div className="bg-slate-50 rounded-[32px] p-8 border border-slate-200 hover:shadow-xl hover:border-pink-300 transition-all text-center">
                <div className="bg-indigo-100 text-indigo-700 font-bold px-4 py-1.5 rounded-full inline-block mb-6 text-sm">
                  Extended Day
                </div>
                <h3 className="text-4xl font-black text-slate-900 mb-2">
                  12 Hrs
                </h3>
                <p className="text-xl font-bold text-slate-500 mb-6">
                  120 Kms Limit
                </p>
                <p className="text-slate-600 text-sm font-medium mb-8">
                  Ideal for weddings, full-day executive schedules, or visiting
                  nearby outskirts of {cityName}.
                </p>
                <div className="border-t border-slate-200 pt-6">
                  <a
                    href={`tel:${activePhoneTel || PHONE}`}
                    className="text-indigo-600 font-bold hover:text-indigo-700 flex items-center justify-center gap-2"
                  >
                    Get Quote <ChevronRight className="w-4 h-4" />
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
                  idealFor: `Executive meetings, station/airport errands & solo/couple city rides in ${cityName}`,
                },
                {
                  car: "Maruti Ertiga (7-Seater AC MUV)",
                  seats: "6+1 Passengers + 3 Bags",
                  idealFor: `Family shopping, hospital visits & group sightseeing across ${cityName}`,
                },
                {
                  car: "Toyota Innova Crysta (Premium SUV)",
                  seats: "6/7 Passengers + 4 Bags",
                  idealFor: `VIP delegations, PSU/corporate guests & wedding functions in ${cityName}`,
                },
              ].map((fleet) => (
                <div
                  key={fleet.car}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-2">
                      <CarFront className="w-4 h-4" /> {fleet.seats}
                    </div>
                    <h3 className="text-lg font-black text-slate-900">
                      {fleet.car}
                    </h3>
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
                    Check {fleet.car.split(" (")[0]} Rate{" "}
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
                  <h3 className="text-lg font-black text-slate-900">
                    24/7 Doorstep Pickup Areas in {cityName} ({cityInfo.state})
                  </h3>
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
                Why Rent a Local Cab in {cityName}?
              </h2>
              <p className="text-slate-400 mt-4 text-lg">
                Your personal chauffeur-driven AC car (Swift Dzire, Ertiga &amp;
                Innova Crysta) for all local &amp; corporate travel needs.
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
                  <CheckCircle2 className="w-4 h-4 text-green-400" /> GST
                  Billing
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
                Hourly Rental FAQs in {cityName}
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
                Book Your Local Cab in {cityName} Today
              </h3>
              <p className="text-slate-600 mb-6">
                Call or WhatsApp {BUSINESS_NAME} at{" "}
                <strong>{activePhoneDisplay}</strong> for instant hourly package
                quotes and driver confirmation.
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
                  WhatsApp for Quote <ArrowRight className="w-4 h-4" />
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
                Popular Car Rental Searches in {cityName}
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
              Explore Cab Services &amp; Local Rentals in Other Cities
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