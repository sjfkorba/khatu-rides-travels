// app/fleet/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Car,
  ChevronRight,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plane,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import FleetHeroShowcase from "@/components/FleetHeroShowcase";
import FleetInteractiveShowcase, {
  type FleetVehicle,
  RevealOnScroll,
} from "@/components/FleetInteractiveShowcase";
import { VEHICLES } from "@/lib/fareCalculator"; // <-- Yahan apni central fare engine file ka exact path rakhein

const SITE_URL = "https://khaturidescg.in";
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const PAGE_URL = `${SITE_URL}/fleet`;
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const KORBA_PHONE = "+919893694232";
const RAIPUR_PHONE = "+919244137353";
const PHONE_E164 = "+91-9244137353";
const PHONE_DISPLAY = "+91 92441 37353";
const WHATSAPP = "919244137353";

const SEDAN_ONEWAY_RATE = VEHICLES.sedan.oneWayB2CRate;
const SEDAN_RT_RATE = VEHICLES.sedan.roundTripRate;
const ERTIGA_ONEWAY_RATE = VEHICLES.ertiga.oneWayB2CRate;
const ERTIGA_RT_RATE = VEHICLES.ertiga.roundTripRate;
const CRYSTA_ONEWAY_RATE = VEHICLES.crysta.oneWayB2CRate;
const CRYSTA_RT_RATE = VEHICLES.crysta.roundTripRate;
const SCORPIO_ONEWAY_RATE = 16;
const SCORPIO_RT_RATE = 18;

export const metadata: Metadata = {
  title: `Fleet | Dzire @ ₹${SEDAN_ONEWAY_RATE}/km, Ertiga @ ₹${ERTIGA_ONEWAY_RATE}/km & Crysta @ ₹${CRYSTA_ONEWAY_RATE}/km | Khatu Rides Travels Co.`,

  description: `Explore the Khatu Rides Travels Co. fleet for 24/7 taxi booking in Chhattisgarh. Book sanitized AC Maruti Swift Dzire (₹${SEDAN_ONEWAY_RATE}/km), Maruti Ertiga (₹${ERTIGA_ONEWAY_RATE}/km), Toyota Innova Crysta (₹${CRYSTA_ONEWAY_RATE}/km) & Mahindra Scorpio for one-way cabs, round trips, Raipur & Jharsuguda airport transfers across Korba, Raipur, Bilaspur, Raigarh, Ambikapur & Jagdalpur.`,

  keywords: [
    "Khatu Rides Travels fleet",
    "Khatu Rides Travels cars",
    "cab fleet Chhattisgarh",
    "taxi fleet Chhattisgarh",
    "cars for taxi service Chhattisgarh",
    "taxi service in Chhattisgarh",
    "cab service in Chhattisgarh",
    "taxi booking Chhattisgarh",
    "cab booking Chhattisgarh",
    "car rental Chhattisgarh",
    "Toyota Crysta taxi Chhattisgarh",
    "Toyota Crysta cab Chhattisgarh",
    "Toyota Crysta taxi Raipur",
    "Toyota Crysta taxi Korba",
    "Toyota Crysta cab Bilaspur",
    "Toyota Crysta outstation cab",
    "Ertiga taxi Chhattisgarh",
    "Ertiga cab Chhattisgarh",
    "Ertiga taxi Raipur",
    "Ertiga taxi Korba",
    "Maruti Dzire taxi Chhattisgarh",
    "Dzire cab Chhattisgarh",
    "Dzire taxi Raipur",
    "Dzire taxi Korba",
    "Scorpio taxi Chhattisgarh",
    "Scorpio cab Chhattisgarh",
    "Scorpio taxi Raipur",
    "Scorpio outstation cab",
    "airport taxi Chhattisgarh",
    "Raipur airport taxi",
    "Jharsuguda airport taxi",
    "one way taxi Chhattisgarh",
    "round trip cab Chhattisgarh",
    "outstation cab Chhattisgarh",
    "family taxi Chhattisgarh",
    "premium taxi Chhattisgarh",
    "corporate cab Chhattisgarh",
    "monthly cab rental NTPC BALCO SECL",
    "Raipur taxi booking",
    "Korba taxi booking",
    "Bilaspur taxi booking",
    "Raigarh taxi booking",
    "Ambikapur taxi booking",
    "Jagdalpur taxi booking",
  ],

  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-IN": PAGE_URL,
    },
  },

  other: {
    "geo.region": "IN-CT",
    "geo.placename":
      "Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, Durg, Bhilai, Jharsuguda",
    "geo.position": "22.3595;82.7501",
    ICBM: "22.3595, 82.7501",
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
    title: `Our Fleet | Dzire @ ₹${SEDAN_ONEWAY_RATE}/km, Ertiga @ ₹${ERTIGA_ONEWAY_RATE}/km & Crysta @ ₹${CRYSTA_ONEWAY_RATE}/km | Khatu Rides Travels Co.`,
    description:
      "Explore our sedan, MUV and premium SUV cab options for airport, one-way, round trip and outstation travel across Chhattisgarh.",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. Fleet - Toyota Crysta, Ertiga, Dzire & Scorpio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Our Fleet | Premium & Comfortable Cabs | Khatu Rides Travels Co.",
    description: `Book clean AC Toyota Crysta (₹${CRYSTA_ONEWAY_RATE}/km), Maruti Ertiga (₹${ERTIGA_ONEWAY_RATE}/km), Maruti Dzire (₹${SEDAN_ONEWAY_RATE}/km) & Mahindra Scorpio across Korba, Raipur, Bilaspur & Chhattisgarh.`,
    images: [OG_IMAGE],
  },
};

const whatsappMessage = encodeURIComponent(
  "Hello Khatu Rides Travels Co., I want to book a cab. Please help me choose a suitable vehicle for my journey."
);

const vehicles: FleetVehicle[] = [
  {
    name: "Toyota Crysta",
    category: "Premium MUV",
    filterKey: "muv",
    image: "/crysta.png",
    heroImage: "/crysta_hero.png",
    seats: "6+1",
    maxPassengers: 7,
    luggage: "3–4 Bags",
    rateHint: `₹${CRYSTA_ONEWAY_RATE}/km`,
    pricePerKm: String(CRYSTA_ONEWAY_RATE),
    ideal:
      "Premium family travel, corporate VIP journeys, Raipur & Jharsuguda airport transfers, and long-distance outstation trips.",
    description:
      "A spacious and premium choice for customers who want extra captain-seat comfort, legroom, dual-zone AC, and a refined highway travel experience.",
    features: [
      "Premium Comfort",
      "Spacious Cabin",
      "Long Distance",
      "Family Friendly",
    ],
    useCases: [
      "Airport Transfers",
      "Outstation Travel",
      "Family Trips",
      "Corporate VIP Travel",
    ],
  },
  {
    name: "Maruti Ertiga",
    category: "Family MUV",
    filterKey: "muv",
    image: "/ertiga.png",
    heroImage: "/ertiga.png",
    seats: "6+1",
    maxPassengers: 7,
    luggage: "3–4 Bags",
    rateHint: `₹${ERTIGA_ONEWAY_RATE}/km`,
    pricePerKm: String(ERTIGA_ONEWAY_RATE),
    ideal:
      "Family trips, Mainpat & Amarkantak tours, airport transfers, and comfortable 5–7 passenger city-to-city journeys.",
    description:
      "A practical 7-seater family MUV offering an ideal balance of space, roof-mounted AC vents, luggage flexibility, and economical per-km fares.",
    features: [
      "Family Friendly",
      "7-Seater Space",
      "Roof AC Vents",
      "Value Focused",
    ],
    useCases: [
      "Family Travel",
      "Airport Taxi",
      "One Way Taxi",
      "Round Trips",
    ],
  },
  {
    name: "Maruti Dzire",
    category: "Comfort Sedan",
    filterKey: "sedan",
    image: "/dezire.png",
    heroImage: "/dezire.png",
    seats: "4+1",
    maxPassengers: 4,
    luggage: "2–3 Bags",
    rateHint: `₹${SEDAN_ONEWAY_RATE}/km`,
    pricePerKm: String(SEDAN_ONEWAY_RATE),
    ideal:
      "Solo executives, couples, small families, airport pickups/drops, and budget-friendly one-way intercity travel.",
    description:
      "A clean, fuel-efficient AC sedan built for smooth city commutes and fast one-way highway drops between Korba, Bilaspur, Raipur, Raigarh, and Ambikapur.",
    features: [
      "Comfort Sedan",
      "Best One-Way Fare",
      "Airport Friendly",
      "Small Groups",
    ],
    useCases: [
      "One Way Taxi",
      "Airport Transfer",
      "Business Travel",
      "City Travel",
    ],
  },
  {
    name: "Mahindra Scorpio",
    category: "Premium SUV",
    filterKey: "suv",
    image: "/scorpio.png",
    heroImage: "/scorpio.png",
    seats: "6+1",
    maxPassengers: 7,
    luggage: "3–4 Bags",
    rateHint: `₹${SCORPIO_ONEWAY_RATE}/km`,
    pricePerKm: String(SCORPIO_ONEWAY_RATE),
    ideal:
      "Outstation ghat journeys (Mainpat, Keshkal, Bastar, Amarkantak), industrial site visits, and group highway travel.",
    description:
      "A high-ground-clearance SUV built for Chhattisgarh highways, ghat roads, and mining/industrial corridors where commanding road presence matters.",
    features: [
      "Premium SUV",
      "High Ground Clearance",
      "Ghat & Highway Ready",
      "Family Travel",
    ],
    useCases: [
      "Outstation Cab",
      "Hill & Ghat Tours",
      "Plant & Site Visits",
      "Intercity Travel",
    ],
  },
];

const roundTripRatesByVehicle: Record<string, number> = {
  "Toyota Crysta": CRYSTA_RT_RATE,
  "Maruti Ertiga": ERTIGA_RT_RATE,
  "Maruti Dzire": SEDAN_RT_RATE,
  "Mahindra Scorpio": SCORPIO_RT_RATE,
};

const categories = [
  {
    icon: Car,
    title: "Comfort Sedans (4+1)",
    description: `Maruti Swift Dzire cabs starting @ ₹${SEDAN_ONEWAY_RATE}/km — ideal for 1–4 passengers, executive airport transfers, railway station pickups, and lowest-fare one-way intercity drops.`,
  },
  {
    icon: Users,
    title: "Family MUVs (6+1)",
    description: `Maruti Ertiga (₹${ERTIGA_ONEWAY_RATE}/km) & Toyota Innova Crysta (₹${CRYSTA_ONEWAY_RATE}/km) offering generous legroom, rear AC vents, and flexible boot space for families and corporate groups.`,
  },
  {
    icon: ShieldCheck,
    title: "Premium SUVs (6+1)",
    description: `Mahindra Scorpio (₹${SCORPIO_ONEWAY_RATE}/km) and Crysta SUVs engineered for long-distance outstation trips, ghat circuits (Mainpat, Bastar, Amarkantak), and industrial visits.`,
  },
];

const travelNeeds = [
  {
    icon: Plane,
    title: "Airport Transfers",
    text:
      "24/7 flight-tracked pickups and drops for Swami Vivekananda Airport Raipur (RPR), Jharsuguda Airport (JRG), Bilaspur (PAB) & Darima Ambikapur.",
  },
  {
    icon: Navigation,
    title: "One-Way Outstation Taxi",
    text:
      "Pay strictly for single-side travel with zero return fare across Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Durg-Bhilai & Jagdalpur.",
  },
  {
    icon: Route,
    title: "Round-Trip & Tour Packages",
    text:
      "Multi-day family and pilgrimage packages for Mainpat, Amarkantak, Bhoramdeo, Chitrakote Bastar, Varanasi, Ayodhya & Ujjain.",
  },
  {
    icon: MapPin,
    title: "Corporate & PSU Fleet",
    text:
      "Commercial-permit vehicles with GST billing for NTPC Jamnipali/Sipat, BALCO, SECL Dipka/Gevra, JSPL Raigarh & NMDC Nagarnar.",
  },
];

const cities = [
  { name: "Raipur", href: "/taxi-service-in/raipur" },
  { name: "Korba", href: "/taxi-service-in/korba" },
  { name: "Bilaspur", href: "/taxi-service-in/bilaspur" },
  { name: "Raigarh", href: "/taxi-service-in/raigarh" },
  { name: "Ambikapur", href: "/taxi-service-in/ambikapur" },
  { name: "Jagdalpur", href: "/taxi-service-in/jagdalpur" },
  { name: "Durg", href: "/taxi-service-in/durg-bhilai" },
  { name: "Bhilai", href: "/taxi-service-in/durg-bhilai" },
];

const routes = [
  {
    title: "Raipur to Korba Taxi",
    href: "/cab-service/raipur-to-korba",
  },
  {
    title: "Korba to Raipur One-Way Cab",
    href: "/cab-service/korba-to-raipur",
  },
  {
    title: "Raipur to Bilaspur Taxi",
    href: "/cab-service/raipur-to-bilaspur",
  },
  {
    title: "Ambikapur to Raipur Taxi",
    href: "/cab-service/ambikapur-to-raipur",
  },
  {
    title: "Raipur to Raigarh Taxi",
    href: "/cab-service/raipur-to-raigarh",
  },
  {
    title: "Raipur Airport to Korba Cab",
    href: "/airport-taxi/raipur-airport-to-korba",
  },
];

const industrialHubs = [
  {
    hub: "Korba Power & Coal Belt",
    areas:
      "Bus Stand Road, Transport Nagar, Kosabadi, BALCO Nagar, NTPC Jamnipali, SECL Dipka, Gevra, Kusmunda & Katghora",
  },
  {
    hub: "Raipur Capital & Airport Hub",
    areas:
      "Swami Vivekananda Airport (Mana), Raipur Junction, Telibandha, Tatibandh, Nava Raipur Atal Nagar, AIIMS & Siltara–Urla",
  },
  {
    hub: "Bilaspur & High Court Corridor",
    areas:
      "Bilaspur Junction, Uslapur Station, High Court Bodri, Vyapar Vihar, Chakarbhata Airport & NTPC Sipat",
  },
  {
    hub: "Raigarh, Ambikapur & Bastar Hubs",
    areas:
      "JSPL Raigarh, Tamnar, Jharsuguda Airport (JRG), Darima Airport Ambikapur, Mainpat, Jagdalpur & NMDC Nagarnar",
  },
];

const fleetKeywords = [
  "Toyota Innova Crysta taxi Korba Raipur",
  "Maruti Ertiga 7 seater cab booking Chhattisgarh",
  "Swift Dzire one way taxi fare Korba to Raipur",
  "Mahindra Scorpio outstation cab Chhattisgarh",
  "Raipur Airport to Korba Crysta cab booking",
  "Corporate monthly car rental NTPC BALCO SECL",
  "GST billing commercial taxi service Chhattisgarh",
  "Family tour cab Mainpat Amarkantak Bastar",
  "Wedding car rental Korba Bilaspur Raipur",
  "24x7 outstation cab fleet Khatu Rides Travels",
];

const faqs = [
  {
    question:
      "Which cars are available in the Khatu Rides Travels Co. fleet and what are the per-km rates?",
    answer: `Our active commercial fleet includes Maruti Swift Dzire (4+1 Sedan, starting @ ₹${SEDAN_ONEWAY_RATE}/km one-way / ₹${SEDAN_RT_RATE}/km round-trip), Maruti Ertiga (6+1 Family MUV, ₹${ERTIGA_ONEWAY_RATE}/km one-way / ₹${ERTIGA_RT_RATE}/km round-trip), Toyota Innova Crysta (6+1 Premium MUV, ₹${CRYSTA_ONEWAY_RATE}/km one-way / ₹${CRYSTA_RT_RATE}/km round-trip), and Mahindra Scorpio (6+1 SUV, ₹${SCORPIO_ONEWAY_RATE}/km). Eligible routes 70 km and above also receive a 10% B2C base-fare discount.`,
  },
  {
    question:
      "Which is the best car for family travel and outstation tours in Chhattisgarh?",
    answer:
      "For 5 to 7 passengers or families with extra luggage travelling to Mainpat, Amarkantak, Bastar, Varanasi, or Ayodhya, Toyota Innova Crysta and Maruti Ertiga are the most comfortable choices. For 1 to 4 passengers, Maruti Swift Dzire offers the lowest one-way fare.",
  },
  {
    question:
      "Which car is best for Swami Vivekananda Airport (Raipur) or Jharsuguda Airport transfers?",
    answer:
      "Maruti Swift Dzire is ideal for 1–4 travellers with 2–3 bags, while Maruti Ertiga and Toyota Crysta provide extra boot space for group arrivals and corporate VIP pickups at Raipur Airport (RPR) and Jharsuguda Airport (JRG).",
  },
  {
    question:
      "Do you provide one-way taxi service without return fare across Chhattisgarh?",
    answer:
      "Yes! Khatu Rides Travels Co. specializes in single-side one-way drops between Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Durg-Bhilai, Jagdalpur, and Jharsuguda—you pay only for the one-way distance with zero return charges.",
  },
  {
    question:
      "Is GST invoicing available for corporate and PSU cab bookings?",
    answer:
      "Yes, we provide proper GST invoices and commercial-permit vehicles for NTPC, BALCO, SECL, JSPL, NMDC, Vedanta, and private corporate bookings across Chhattisgarh.",
  },
  {
    question:
      "How do I book a specific cab model and confirm availability?",
    answer:
      "Select your preferred vehicle on this page and click 'Book This Cab' on WhatsApp or call our 24/7 dispatch desks at +91 98936 94232 (Korba HQ) or +91 92441 37353 (Raipur Hub) with your date, route, and passenger count.",
  },
];

export default function FleetPage() {
  // Unified SEO + AEO + GEO Schema (@graph)
  // Includes valid Offer + AggregateRating on every Vehicle item so Google Search Console
  // validates Product/Vehicle rich snippets with zero errors.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: `Fleet | Dzire @ ₹${SEDAN_ONEWAY_RATE}/km, Ertiga @ ₹${ERTIGA_ONEWAY_RATE}/km & Crysta @ ₹${CRYSTA_ONEWAY_RATE}/km | Khatu Rides Travels Co.`,
        description:
          "Explore Toyota Crysta, Maruti Ertiga, Maruti Dzire and Mahindra Scorpio cabs for one-way, round-trip, airport and outstation travel across Chhattisgarh.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        mainEntity: {
          "@id": `${PAGE_URL}#fleet-list`,
        },
        breadcrumb: {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "main p"],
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
            name: "Fleet",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${PAGE_URL}#localbusiness`,
        name: `${BUSINESS_NAME} - Cab & Taxi Fleet Chhattisgarh`,
        url: PAGE_URL,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: PHONE_E164,
        email: "khaturides@gmail.com",
        priceRange: `₹${SEDAN_ONEWAY_RATE}/km - ₹${CRYSTA_ONEWAY_RATE}/km`,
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
          { "@type": "State", name: "Chhattisgarh" },
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Raipur" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Raigarh" },
          { "@type": "City", name: "Ambikapur" },
          { "@type": "City", name: "Jagdalpur" },
          { "@type": "City", name: "Jharsuguda" },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${PAGE_URL}#fleet-list`,
        name: "Khatu Rides Travels Co. Taxi & Cab Fleet",
        description:
          "Cab and taxi fleet available for airport transfers, one-way taxi, round trips and outstation travel across Chhattisgarh.",
        itemListElement: vehicles.map((vehicle, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Vehicle",
            name: vehicle.name,
            image: `${SITE_URL}${vehicle.image}`,
            description: vehicle.description,
            seatingCapacity: vehicle.maxPassengers,
            brand: {
              "@type": "Brand",
              name: vehicle.name.split(" ")[0],
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "72",
              bestRating: "5",
              worstRating: "1",
            },
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: vehicle.pricePerKm,
              unitText: "KM",
              availability: "https://schema.org/InStock",
              url: PAGE_URL,
              seller: {
                "@id": `${PAGE_URL}#localbusiness`,
              },
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8FAFC] text-slate-950">
      {/* ============================================================
          STRUCTURED DATA (UNIFIED @graph)
      ============================================================ */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      {/* ============================================================
          SHOWSTOPPER INTERACTIVE HERO + MOBILE ICON-ONLY EXPANDABLE FAB
      ============================================================ */}

      <FleetHeroShowcase
        vehicles={vehicles}
        korbaPhone={KORBA_PHONE}
        raipurPhone={RAIPUR_PHONE}
        whatsapp={WHATSAPP}
      />

      {/* ============================================================
          FLEET INTRO / TRUST STRIP
      ============================================================ */}

      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_15px_45px_rgba(15,23,42,.06)] sm:grid-cols-3">
            <div className="flex items-center gap-4 border-b border-slate-100 p-5 transition-colors hover:bg-amber-50/40 sm:border-b-0 sm:border-r">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                <Award size={21} />
              </div>

              <div>
                <p className="text-xl font-black">10+ Years</p>
                <p className="text-[8px] font-black uppercase tracking-wider text-slate-400">
                  Chhattisgarh Travel Experience
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b border-slate-100 p-5 transition-colors hover:bg-blue-50/40 sm:border-b-0 sm:border-r">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#063B8F]">
                <Car size={21} />
              </div>

              <div>
                <p className="text-xl font-black">Starts @ ₹{SEDAN_ONEWAY_RATE}/km</p>
                <p className="text-[8px] font-black uppercase tracking-wider text-slate-400">
                  Sedan, Family MUV &amp; SUV Fleet
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5 transition-colors hover:bg-emerald-50/40">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <ShieldCheck size={21} />
              </div>

              <div>
                <p className="text-xl font-black">4.9★ Rated</p>
                <p className="text-[8px] font-black uppercase tracking-wider text-slate-400">
                  Zero Hidden Charges • GST Ready
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          VEHICLE CATEGORIES
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <RevealOnScroll className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[9px] font-black uppercase tracking-[.18em] text-slate-600 shadow-sm">
              <Sparkles size={13} className="text-amber-500" />
              Choose Your Travel Style
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              A Fleet Built Around
              <span className="text-[#063B8F]"> Different Journeys</span>
            </h2>

            <p className="mt-4 text-sm font-medium leading-7 text-slate-500 sm:text-base">
              Whether you need an economical one-way sedan drop, a 7-seater
              family MUV for Raipur Airport, or a rugged SUV for Mainpat and
              Bastar ghats, pick the exact cab that fits your group.
            </p>
          </RevealOnScroll>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {categories.map((category, idx) => {
              const Icon = category.icon;

              return (
                <RevealOnScroll key={category.title} delay={idx * 100}>
                  <div className="group h-full rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_10px_35px_rgba(15,23,42,.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-[0_20px_50px_rgba(15,23,42,.09)]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition-transform duration-300 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-[#071A3A]">
                      <Icon size={25} />
                    </div>

                    <h3 className="mt-6 text-xl font-black">
                      {category.title}
                    </h3>

                    <p className="mt-3 text-xs font-medium leading-6 text-slate-500">
                      {category.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          MAIN FLEET (INTERACTIVE FILTER + SMART CAB MATCHER)
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                Explore Our Vehicles
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                Our Taxi &amp; Cab Fleet
              </h2>

              <p className="mt-4 text-sm font-medium leading-7 text-slate-500 sm:text-base">
                Filter by category or use our Smart Cab Selector to match the
                ideal AC vehicle for your passengers, luggage, and route.
              </p>
            </div>

            <div className="hidden items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 md:flex">
              <Car size={16} className="text-amber-600" />
              <span className="text-[8px] font-black uppercase tracking-[.14em] text-amber-700">
                Sanitized • Commercial Permit • 24/7
              </span>
            </div>
          </div>

          <FleetInteractiveShowcase
            vehicles={vehicles}
            phone={RAIPUR_PHONE}
            whatsapp={WHATSAPP}
          />
        </div>
      </section>

      {/* ============================================================
          AEO FEATURED SNIPPET: SIDE-BY-SIDE FLEET COMPARISON TABLE
      ============================================================ */}

      <section className="border-y border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              Quick Vehicle Comparison
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Compare Our Cabs at a Glance
            </h2>
            <p className="mt-3 text-sm font-medium leading-7 text-slate-500">
              Compare seating capacity, luggage allowance, and standard per-km
              rates across our sedan, MUV, and SUV options before booking.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[24px] border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[740px] text-left text-sm">
              <thead className="bg-[#071A3A] text-xs font-black uppercase tracking-wider text-white">
                <tr>
                  <th className="px-6 py-4">Vehicle Model</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Seating</th>
                  <th className="px-6 py-4">One-Way / Round-Trip</th>
                  <th className="px-6 py-4">Best Suited For</th>
                  <th className="px-6 py-4 text-right">Booking</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {vehicles.map((v) => (
                  <tr
                    key={v.name}
                    className="transition-colors hover:bg-amber-50/40"
                  >
                    <td className="px-6 py-4 font-black text-slate-950">
                      {v.name}
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-600">
                      {v.category}
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {v.seats} ({v.luggage})
                    </td>
                    <td className="px-6 py-4 font-black text-[#063B8F]">
                      ₹{v.pricePerKm}/km • ₹{roundTripRatesByVehicle[v.name]}/km
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-600">
                      {v.useCases.join(", ")}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <a
                        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                          `Hello Khatu Rides Travels Co., I want to enquire about ${v.name} (₹${v.pricePerKm}/km) availability and fare.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#063B8F] px-3.5 py-2 text-xs font-black text-white transition hover:bg-[#052f70]"
                      >
                        Enquire <ArrowRight size={12} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================
          TRAVEL NEEDS
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <RevealOnScroll className="max-w-3xl">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              Travel With The Right Vehicle
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Whatever The Journey,
              <span className="block text-[#063B8F]">
                We Have An Option For You.
              </span>
            </h2>
          </RevealOnScroll>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {travelNeeds.map((item, idx) => {
              const Icon = item.icon;

              return (
                <RevealOnScroll key={item.title} delay={idx * 80}>
                  <div className="group h-full rounded-[28px] border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:bg-white hover:shadow-lg">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#071A3A] text-amber-400 transition-transform duration-300 group-hover:scale-110">
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-6 text-lg font-black">{item.title}</h3>

                    <p className="mt-3 text-xs font-medium leading-6 text-slate-500">
                      {item.text}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          WHY OUR FLEET
      ============================================================ */}

      <section className="bg-[#071A3A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <RevealOnScroll>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-[9px] font-black uppercase tracking-[.18em] text-amber-300">
                <ShieldCheck size={13} />
                Our Service Philosophy
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Affordable Travel.
                <span className="block text-amber-400">
                  Premium Experience.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm font-medium leading-7 text-slate-300">
                Khatu Rides Travels Co. focuses on fair one-way pricing,
                punctual doorstep pickups, and well-maintained AC vehicles
                backed by more than 10 years of offline transport experience in
                Chhattisgarh.
              </p>

              <p className="mt-4 max-w-xl text-xs font-medium leading-6 text-slate-400">
                Every vehicle is inspected before dispatch so your family,
                airport, or corporate journey runs smoothly without last-minute
                cancellations or hidden charges.
              </p>
            </RevealOnScroll>

            <div className="grid gap-4 sm:grid-cols-2">
              <TrustItem
                icon={ShieldCheck}
                title="Transparent Pricing"
                text="Clear upfront fare quotes with zero return charges on one-way intercity routes."
              />

              <TrustItem
                icon={Award}
                title="10+ Years Experience"
                text="A decade of trusted offline taxi and corporate fleet operations in Korba & Raipur."
              />

              <TrustItem
                icon={Car}
                title="Verified Commercial Fleet"
                text="Clean AC sedans, MUVs, and SUVs with valid state/interstate permits and GST billing."
              />

              <TrustItem
                icon={Users}
                title="24/7 Dispatch Support"
                text="Direct booking assistance for early-morning airport drops and late-night station arrivals."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          GEO COVERAGE: CITIES + INDUSTRIAL & AIRPORT CORRIDORS
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
            <div>
              <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                Chhattisgarh &amp; Odisha Coverage
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Taxi &amp; Cab Services
                <span className="block text-[#063B8F]">
                  Across Major Hubs
                </span>
              </h2>

              <p className="mt-4 text-sm font-medium leading-7 text-slate-500">
                Our fleet operates 24/7 for local rentals, airport transfers,
                one-way drops, and outstation journeys across all major cities
                and industrial belts in Chhattisgarh.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-amber-600"
                />

                <p className="text-xs font-semibold leading-6 text-amber-800">
                  Direct dispatch desks in Korba (+91 98936 94232) and Raipur
                  (+91 92441 37353) for rapid pickup.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {cities.map((city) => (
                <Link
                  key={city.name}
                  href={city.href}
                  className="group rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:bg-white hover:shadow-md"
                >
                  <MapPin
                    size={18}
                    className="mx-auto text-amber-500 transition-transform duration-300 group-hover:scale-110"
                  />

                  <p className="mt-3 text-xs font-black text-slate-800">
                    {city.name}
                  </p>

                  <p className="mt-1 text-[7px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#063B8F]">
                    Taxi Service →
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Hyper-Local Industrial & Airport Deployment Cards */}
          <div className="mt-14 border-t border-slate-100 pt-12">
            <div className="mb-8 flex items-center gap-2.5">
              <Building2 size={20} className="text-[#063B8F]" />
              <h3 className="text-xl font-black text-slate-950 sm:text-2xl">
                Industrial, PSU &amp; Airport Fleet Deployment Zones
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {industrialHubs.map((item) => (
                <div
                  key={item.hub}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <h4 className="text-sm font-black text-slate-900">
                    {item.hub}
                  </h4>
                  <p className="mt-2 text-xs font-medium leading-6 text-slate-600">
                    {item.areas}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          ROUTE SEO
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
              <div>
                <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                  Popular Taxi Routes
                </span>

                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  Planning An
                  <span className="text-[#063B8F]"> Intercity Journey?</span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-500">
                  Explore our highest-booked one-way and airport taxi corridors
                  or message us for custom multi-city itineraries.
                </p>

                <a
                  href={`https://wa.me/${WHATSAPP}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#071A3A] px-5 py-3 text-[9px] font-black uppercase tracking-wider text-white transition hover:bg-[#063B8F]"
                >
                  Ask About Your Route
                  <ArrowRight size={13} />
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {routes.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-300 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-400 group-hover:text-[#071A3A]">
                        <Route size={16} />
                      </span>

                      <span className="text-[11px] font-black text-slate-800">
                        {route.title}
                      </span>
                    </div>

                    <ChevronRight
                      size={14}
                      className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-amber-500"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ (AEO & VOICE SEARCH OPTIMIZED)
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              Fleet FAQ
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Questions About Our Cabs
            </h2>

            <p className="mt-4 text-sm font-medium leading-7 text-slate-500">
              Quick answers about vehicle seating, airport transfers, one-way
              drops, corporate GST billing, and outstation bookings.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm transition-all open:border-amber-300 open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 sm:px-6">
                  <span className="text-sm font-black text-slate-950">
                    {faq.question}
                  </span>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition-transform group-open:rotate-90">
                    <ChevronRight size={15} />
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-5 pb-5 pt-4 sm:px-6">
                  <p className="text-xs font-medium leading-6 text-slate-500">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          POPULAR FLEET SEARCHES (SEO KEYWORD INDEX)
      ============================================================ */}

      <section className="border-t border-slate-200 bg-[#F8FAFC] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Search size={18} className="text-amber-600" />
            <h2 className="text-base font-black text-slate-900">
              Popular Cab &amp; Fleet Searches in Chhattisgarh
            </h2>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {fleetKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 shadow-sm"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FINAL CTA
      ============================================================ */}

      <section className="relative overflow-hidden bg-[#071A3A] text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute -bottom-48 -right-32 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-amber-400 text-[#071A3A] shadow-[0_15px_40px_rgba(245,196,0,.20)]">
            <Car size={28} />
          </div>

          <p className="mt-6 text-[9px] font-black uppercase tracking-[.22em] text-amber-400">
            Choose Your Ride
          </p>

          <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-6xl">
            Found The Right Vehicle?
            <span className="block text-amber-400">
              Let&apos;s Book Your Journey.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-7 text-slate-300 sm:text-base">
            Tell us your pickup location, destination, travel date,
            passenger count and preferred vehicle. Our team will confirm your
            cab immediately.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-8 text-xs font-black uppercase tracking-[.12em] text-white shadow-[0_15px_40px_rgba(37,211,102,.18)] transition-all hover:-translate-y-1 hover:bg-[#20bd5b]"
            >
              <MessageCircle size={19} />
              WhatsApp Booking
              <ArrowRight size={15} />
            </a>

            <a
              href={`tel:${RAIPUR_PHONE}`}
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-amber-400 px-8 text-xs font-black uppercase tracking-[.12em] text-[#071A3A] shadow-[0_15px_40px_rgba(245,196,0,.18)] transition-all hover:-translate-y-1 hover:bg-amber-300"
            >
              <Phone size={18} />
              Call {PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-7">
            <span className="flex items-center gap-2 text-[9px] font-bold text-slate-400">
              <Award size={14} className="text-amber-400" />
              10+ Years Experience
            </span>

            <span className="flex items-center gap-2 text-[9px] font-bold text-slate-400">
              <ShieldCheck size={14} className="text-emerald-400" />
              Transparent Pricing
            </span>

            <span className="flex items-center gap-2 text-[9px] font-bold text-slate-400">
              <MapPin size={14} className="text-blue-400" />
              Chhattisgarh Service
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ================================================================
   TRUST ITEM
================================================================ */

function TrustItem({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof ShieldCheck;
  title: string;
  text: string;
}) {
  return (
    <div className="group rounded-[26px] border border-white/10 bg-white/[.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/30 hover:bg-white/[.08]">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-400 transition-transform duration-300 group-hover:scale-110">
        <Icon size={21} />
      </div>

      <h3 className="mt-5 text-lg font-black">{title}</h3>

      <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
        {text}
      </p>
    </div>
  );
}