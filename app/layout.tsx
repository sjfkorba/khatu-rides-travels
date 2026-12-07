// app/layout.tsx

import React from "react";
import Script from "next/script";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import PopularSearches from "@/components/PopularSearches";

// ============================================================
// WEBSITE & BRANCH CONFIG
// ============================================================

const siteUrl = "https://khaturidescg.in";
const korbaPhone = "+91-9893694232"; // Korba Head Office Dedicated GBP Number
const raipurPhone = "+91-9244137353"; // Raipur Airport Hub Dedicated GBP Number

// ============================================================
// VIEWPORT & MOBILE THEME CONFIG
// ============================================================

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

// ============================================================
// GLOBAL SEO, AEO & GEO METADATA (HIGH-CTR & MULTI-HUB)
// ============================================================

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Khatu Rides Travels Co. | #1 Taxi Service in Korba, Raipur & Bilaspur (One-Way Cabs)",
    template: "%s | Khatu Rides Travels Co.",
  },

  description:
    "Book 24/7 Taxi in Korba (Bus Stand Road), Raipur Airport & Bilaspur with Khatu Rides Travels Co. Lowest one-way cab fares for Korba to Raipur, Bilaspur, Mainpat, Amarkantak, Dipka, Gevra, Ambikapur, Raigarh & Ranchi. Clean Swift Dzire, Ertiga & Innova Crysta with verified drivers & zero hidden charges. Call +91-9893694232.",

  applicationName: "Khatu Rides Travels Co.",
  category: "Taxi Service & Car Rental Co.",
  authors: [{ name: "Khatu Rides Travels Co.", url: siteUrl }],
  creator: "Khatu Rides Travels Co.",
  publisher: "Khatu Rides Travels Co.",

  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },

keywords: [
  // --- CORE BRAND & HIGH-INTENT COMMERCIAL KEYWORDS (ORIGINAL + EXPANDED) ---
  "Khatu Rides Travels Co.",
  "Khatu Rides Korba",
  "Khatu Rides Raipur",
  "Khatu Rides One-Way Taxi Raipur",
  "taxi service in korba",
  "korba taxi service",
  "car rental korba",
  "best cab service in korba",
  "korba taxi contact number",
  "korba cab booking mobile number",
  "24x7 taxi service in korba",
  "cheapest taxi service in korba",
  "outstation cab service korba",
  "local sightseeing taxi korba",
  "full day cab booking korba",
  "half day taxi service korba",
  "self drive vs chauffeur car rental korba",
  "taxi in raipur",
  "raipur taxi service",
  "best taxi service in raipur",
  "one way cab chhattisgarh",
  "one way taxi bilaspur",
  "one way taxi raipur",
  "one way cab korba",

  // --- COMPETITOR / RAHUL TRAVELS, CORE CAB & KITECAB (KITCAB) KEYWORDS ---
  "rahul travels korba",
  "rahul travels korba contact number",
  "rahul travels taxi service korba",
  "rahul travels raipur",
  "rahul travels raipur cab booking",
  "rahul travels raipur contact number",
  "rahul travels bilaspur",
  "rahul travels bilaspur taxi service",
  "rahul travels raigarh",
  "rahul travels raigarh cab service",
  "rahul travels jharsuguda",
  "rahul travels jharsuguda airport taxi",
  "rahul travels jagdalpur",
  "rahul travels jagdalpur bastar cab",
  "rahul travels dhamtari",
  "rahul travels dhamtari taxi service",
  "rahul travels durg",
  "rahul travels durg cab booking",
  "rahul travels bhilai",
  "rahul travels bhilai taxi service",
  "rahul travels sambalpur",
  "rahul travels sambalpur cab service",
  "rahul travels ambikapur",
  "rahul travels ambikapur taxi service",
  "rahul travels chhattisgarh one way cab",
  "core cab korba",
  "core cab raipur",
  "core cab bilaspur",
  "core cab chhattisgarh one way taxi",
  "core cab booking contact number",
  "core cab outstation taxi raipur korba",
  "kitecab korba",
  "kite cab korba",
  "kitcab korba",
  "kitecab raipur",
  "kite cab raipur airport taxi",
  "kitcab raipur",
  "kitecab bilaspur",
  "kite cab chhattisgarh taxi service",
  "kitcab one way cab booking",
  "kitecab contact number chhattisgarh",

  // --- ALL HUBS ONE-WAY CAB & INTERCITY HIGH-LEAD KEYWORDS ---
  "one way cab from korba",
  "one way taxi korba to raipur",
  "one way cab korba to bilaspur",
  "one way taxi korba to raigarh",
  "one way cab korba to ambikapur",
  "one way taxi korba to durg bhilai",
  "one way cab korba to jharsuguda",
  "one way taxi raipur to korba",
  "one way cab raipur to bilaspur",
  "one way taxi raipur to jagdalpur",
  "one way cab raipur to ambikapur",
  "one way taxi raipur to raigarh",
  "one way cab raipur to dhamtari",
  "one way taxi bilaspur to korba",
  "one way cab bilaspur to raipur",
  "one way taxi bilaspur to ambikapur",
  "one way cab bilaspur to raigarh",
  "one way taxi raigarh to raipur",
  "one way cab raigarh to bilaspur",
  "one way taxi raigarh to jharsuguda",
  "one way cab ambikapur to raipur",
  "one way taxi ambikapur to bilaspur",
  "one way cab durg bhilai to korba",
  "one way taxi jagdalpur to raipur",
  "one way cab dhamtari to raipur",
  "one way taxi sambalpur to raipur korba",
  "one way cab jharsuguda to raipur korba",

  // --- GSC HIGH-IMPRESSION ROUTE & DISTANCE QUERIES (ORIGINAL + EXPANDED) ---
  "korba to raipur one way taxi",
  "korba to raipur taxi fare",
  "raipur to korba taxi",
  "korba to bilaspur cab",
  "korba to bilaspur taxi fare",
  "raipur to bilaspur cab",
  "raipur to bilaspur taxi fare",
  "bilaspur to raipur one way taxi",
  "bilaspur to raipur airport cab",
  "bilaspur to korba taxi",
  "korba to raigarh taxi",
  "raigarh to korba cab",
  "korba to ambikapur taxi",
  "korba to durg bhilai cab",
  "korba to jagdalpur taxi",
  "korba to dhamtari cab",
  "korba to sambalpur taxi",
  "korba to mainpat taxi",
  "korba to mainpat distance by road",
  "korba se mainpat kitna kilometre hai",
  "raigarh to mainpat cab",
  "raigarh to mainpat distance",
  "durg bhilai to mainpat taxi",
  "ambikapur to mainpat cab",
  "korba to amarkantak taxi",
  "korba to amarkantak distance",
  "raigarh to amarkantak cab",
  "ambikapur to amarkantak taxi",
  "bhilai to bhoramdeo cab",
  "bilaspur to bhoramdeo taxi",
  "korba to dipka taxi",
  "korba to dipka distance",
  "bilaspur to dipka cab",
  "dipka to katghora taxi",
  "raigarh to jharsuguda cab",
  "jharsuguda airport to korba taxi",

  // --- KORBA HYPER-LOCAL COLONIES, HUBS & RAILWAY STATIONS ---
  "korba railway station taxi service",
  "korba railway station pickup and drop cab",
  "korba bus stand road taxi",
  "transport nagar korba taxi service",
  "kosabadi korba cab service",
  "mp nagar korba taxi booking",
  "niharika chowk korba taxi",
  "ghantaghar korba cab service",
  "power house road korba taxi",
  "rampur korba taxi service",
  "budhwari bazar korba cab",
  "itwari bazar korba taxi",
  "csebs colony korba cab",
  "darri korba taxi service",
  "jamnipali korba cab booking",
  "banki mongra taxi service",
  "pali korba cab booking",
  "kartala korba taxi",
  "urga korba cab service",
  "sarvamangala mandir korba taxi",
  "satrenga tourism taxi from korba",
  "korba to satrenga cab fare",
  "korba to bukka waterfall taxi",
  "korba to kendai waterfall cab",
  "korba to devpahari taxi",

  // --- KORBA INDUSTRIAL BELT, PSU & CORPORATE RENTALS ---
  "balco korba taxi service",
  "balco township cab booking",
  "ntpc jamnipali corporate cab service",
  "ntpc korba guest house taxi",
  "secl korba area taxi service",
  "secl gevra dipka corporate cab rental",
  "kusmunda korba taxi",
  "manikpur colliery korba cab",
  "cseb west korba taxi",
  "lanco amarkantak pathadi korba cab",
  "katghora taxi service",
  "champa railway station taxi",
  "champa to korba cab service",
  "janjgir naila cab booking",
  "akaltara to korba taxi",
  "monthly car rental ntpc balco secl",
  "corporate cab vendor registration korba",
  "gst billing taxi service korba",

  // --- RAIPUR, BILASPUR, AMBIKAPUR, RANCHI & INTERSTATE HUBS ---
  "swami vivekananda airport mana taxi",
  "raipur airport to korba taxi",
  "raipur airport to korba cab fare",
  "raipur airport to bilaspur taxi",
  "raipur railway station to korba cab",
  "bilaspur railway station to korba taxi",
  "uslapur railway station taxi service",
  "chakarbhata bilaspur airport cab",
  "dhamtari taxi service",
  "durg bhilai taxi service",
  "ambikapur taxi service",
  "ambikapur to raipur one way cab",
  "ambikapur to varanasi taxi",
  "ambikapur to prayagraj ayodhya cab",
  "ambikapur to ranchi taxi",
  "korba to varanasi taxi",
  "korba to prayagraj cab",
  "korba to ayodhya taxi service",
  "korba to nagpur cab",
  "cab service in ranchi",
  "taxi service in ranchi",
  "ranchi to korba one way cab",
  "garhwa to korba raipur taxi",
  "jagdalpur bastar taxi service",
  "taxi service in sambalpur",

  // --- FLEET, WEDDING & SPECIAL OCCASION KEYWORDS ---
  "swift dzire taxi korba",
  "aura sedan cab korba",
  "ertiga 7 seater taxi korba raipur",
  "maruti xl6 taxi korba",
  "innova crysta hire korba raipur",
  "innova hycross rental korba",
  "bolero neo on rent korba",
  "scorpio n rental korba",
  "tempo traveller on rent korba raipur",
  "17 seater tempo traveller korba",
  "26 seater mini bus rent korba",
  "wedding car rental korba bilaspur",
  "luxury wedding car korba",
  "dulha car rent in korba",
  "ambulance or medical emergency cab korba to raipur",
],

  // Self-referencing canonical URL ("./") resolves cleanly per route via metadataBase
  // without stripping dynamic route slugs (/taxi-service-in-[city], /cab/[route]).
  alternates: {
    canonical: "./",
    languages: {
      "en-IN": "./",
    },
  },

  // Hyperlocal GEO Crawling Meta Tags (Korba Primary Hub)
  other: {
    "geo.region": "IN-CT",
    "geo.placename": "Korba, Raipur, Bilaspur, Ambikapur, Chhattisgarh",
    "geo.position": "22.3595;82.7501",
    ICBM: "22.3595, 82.7501",
  },

  openGraph: {
    title:
      "Khatu Rides Travels Co. | 24/7 Taxi Service in Korba, Raipur & Bilaspur",
    description:
      "Lowest one-way cab fares & 24/7 airport transfers across Korba, Raipur, Bilaspur, Mainpat, Amarkantak, Dipka, Ambikapur, Raigarh, Jharsuguda & Ranchi. Clean AC cars & verified drivers.",
    url: siteUrl,
    siteName: "Khatu Rides Travels Co.",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}/hero/main%20image.png`,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. - 24/7 Taxi & One-Way Cab Service in Korba, Raipur & Bilaspur",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Khatu Rides Travels Co. | 24/7 Taxi & One-Way Cab in Korba & Raipur",
    description:
      "Book one-way outstation cabs, Raipur & Jharsuguda airport pickups, Mainpat/Amarkantak tours & corporate taxis in Korba, Raipur, Bilaspur & Ambikapur.",
    images: [`${siteUrl}/hero/main%20image.png`],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ============================================================
// ROOT LAYOUT
// ============================================================

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Unified SEO + AEO + GEO Knowledge Graph (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. PARENT ORGANIZATION ENTITY (Authority & Trust Signals)
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Khatu Rides Travels Co.",
        alternateName: [
          "Khatu Rides",
          "Khatu Rides Travels",
          "Khatu Rides Taxi Service Korba",
          "Khatu Rides One-Way Taxi Raipur",
        ],
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logo.png`,
        },
        image: `${siteUrl}/hero/main%20image.png`,
        email: "khaturides@gmail.com",
        description:
          "Chhattisgarh's leading 24/7 taxi, one-way cab, airport transfer, tourist cab (Mainpat, Amarkantak, Bhoramdeo, Bastar), and corporate fleet provider headquartered in Korba with active hubs in Raipur, Bilaspur, Ambikapur, Raigarh, Jharsuguda, Garhwa, and Ranchi.",
        knowsAbout: [
          "One Way Outstation Taxi Service in Chhattisgarh",
          "Korba to Raipur, Bilaspur, Mainpat & Amarkantak Cab Service",
          "Swami Vivekananda Airport Raipur Transfers",
          "Veer Surendra Sai Airport Jharsuguda Transfers",
          "Bilasa Devi Kevat Airport Chakarbhata Transfers",
          "Corporate Monthly Car Rental for NTPC, BALCO, SECL & JSPL",
          "Swift Dzire, Maruti Ertiga, Toyota Innova Crysta & Tempo Traveller Hire",
        ],
        areaServed: [
          { "@type": "State", name: "Chhattisgarh" },
          { "@type": "State", name: "Jharkhand" },
          { "@type": "State", name: "Odisha" },
          { "@type": "State", name: "Madhya Pradesh" },
          { "@type": "State", name: "Uttar Pradesh" },
          { "@type": "State", name: "Bihar" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: korbaPhone,
            contactType: "customer service",
            areaServed: [
              "Korba",
              "Bilaspur",
              "Champa",
              "Raigarh",
              "Ambikapur",
              "Mainpat",
              "Amarkantak",
              "Jharsuguda",
              "Ranchi",
              "Garhwa",
              "Varanasi",
              "IN",
            ],
            availableLanguage: ["Hindi", "English"],
          },
          {
            "@type": "ContactPoint",
            telephone: raipurPhone,
            contactType: "reservations",
            areaServed: [
              "Raipur",
              "Bilaspur",
              "Durg",
              "Bhilai",
              "Korba",
              "Jagdalpur",
              "Raigarh",
              "Sambalpur",
              "IN",
            ],
            availableLanguage: ["Hindi", "English"],
          },
        ],
      },

      // 2. WEBSITE ENTITY WITH SITELINKS SEARCHBOX
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Khatu Rides Travels Co.",
        alternateName: ["Khatu Rides", "khaturidescg.in"],
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },

      // 3. KORBA HEAD OFFICE ENTITY (Primary Dominance & Local Pack Booster)
      {
        "@type": "TaxiService",
        "@id": `${siteUrl}/#korba-branch`,
        name: "Khatu Rides Travels Co. - Taxi Service in Korba",
        url: siteUrl,
        image: `${siteUrl}/hero/main%20image.png`,
        logo: `${siteUrl}/logo.png`,
        telephone: korbaPhone,
        email: "khaturides@gmail.com",
        priceRange: "₹₹",
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "72",
          bestRating: "5",
          worstRating: "1",
        },
        description:
          "Top-rated 24/7 taxi service in Korba at Bus Stand Road. Instant pickup across Transport Nagar, BALCO, NTPC Jamnipali, Dipka, Gevra, Kusmunda, Katghora, Chhuri & Urga for Raipur Airport, Bilaspur, Uslapur, Raigarh, Mainpat, Amarkantak, Ambikapur, Jharsuguda & Ranchi.",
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
          { "@type": "Place", name: "BALCO Nagar, Korba" },
          { "@type": "Place", name: "NTPC Jamnipali, Korba" },
          { "@type": "Place", name: "Dipka, Korba" },
          { "@type": "Place", name: "Gevra, Korba" },
          { "@type": "Place", name: "Kusmunda, Korba" },
          { "@type": "Place", name: "Katghora, Korba" },
          { "@type": "Place", name: "Chhuri, Korba" },
          { "@type": "Place", name: "Urga, Korba" },
          { "@type": "City", name: "Champa" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "Place", name: "Uslapur, Bilaspur" },
          { "@type": "City", name: "Raigarh" },
          { "@type": "City", name: "Ambikapur" },
          { "@type": "Place", name: "Mainpat, Surguja" },
          { "@type": "Place", name: "Amarkantak" },
          { "@type": "City", name: "Jharsuguda" },
          { "@type": "City", name: "Ranchi" },
          { "@type": "City", name: "Garhwa" },
          { "@type": "City", name: "Varanasi" },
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

      // 4. RAIPUR AIRPORT & ONE-WAY HUB ENTITY
      {
        "@type": "TaxiService",
        "@id": `${siteUrl}/#raipur-branch`,
        name: "Khatu Rides One-Way Taxi Raipur",
        url: siteUrl,
        image: `${siteUrl}/hero/main%20image.png`,
        logo: `${siteUrl}/logo.png`,
        telephone: raipurPhone,
        email: "khaturides@gmail.com",
        priceRange: "₹₹",
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
        description:
          "24/7 Raipur taxi & Swami Vivekananda Airport (Mana) pickup/drop service. Affordable one-way cabs from Raipur to Bilaspur, Korba, Durg, Bhilai, Raigarh, Ambikapur, Mainpat, Jagdalpur, Sambalpur, Jharsuguda & Ranchi.",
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
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Durg" },
          { "@type": "City", name: "Bhilai" },
          { "@type": "City", name: "Raigarh" },
          { "@type": "City", name: "Ambikapur" },
          { "@type": "City", name: "Jagdalpur" },
          { "@type": "City", name: "Sambalpur" },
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

      // 5. HIGH-DEMAND ROUTE & DISTANCE CATALOG (Captures GSC Distance & Route Queries)
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#popular-routes`,
        name: "Top Intercity, Airport & Tourist Taxi Routes in Chhattisgarh",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Korba to Raipur & Swami Vivekananda Airport One-Way Cab (200 km | 4 hrs)",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Raipur to Bilaspur & Bilaspur to Raipur Airport One-Way Taxi (120 km | 2.5 hrs)",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Korba to Mainpat Hill Station Tour Cab & Distance Guide (165 km | 3.5 - 4 hrs)",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Raigarh to Mainpat & Ambikapur to Mainpat Weekend Taxi (195 km / 50 km)",
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Korba & Raigarh to Amarkantak Pilgrimage Taxi Service (145 km | 3.5 hrs)",
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "Korba to Dipka, Gevra, Kusmunda & Katghora Local/Outstation Cab (35 - 45 km)",
          },
          {
            "@type": "ListItem",
            position: 7,
            name: "Bilaspur to Korba & Dipka One-Way AC Taxi Service (95 - 110 km | 2.5 hrs)",
          },
          {
            "@type": "ListItem",
            position: 8,
            name: "Jharsuguda Airport (JRG) to Korba, BALCO & Raigarh One-Way Cab (180 km | 4 hrs)",
          },
          {
            "@type": "ListItem",
            position: 9,
            name: "Ranchi to Korba, Bilaspur, Raigarh & Raipur Interstate One-Way Taxi",
          },
          {
            "@type": "ListItem",
            position: 10,
            name: "Bhilai, Durg & Bilaspur to Bhoramdeo Temple Weekend Cab Package",
          },
        ],
      },

      // 6. AEO / GEO FAQ SCHEMA (Directly targets GSC Distance, Fare & Route Impressions)
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the distance and taxi fare from Korba to Mainpat (कोरबा से मैनपाट की दूरी कितनी है)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The road distance from Korba to Mainpat is approximately 165 km via Katghora–Pasan–Udaipur (around 3.5 to 4 hours drive). Khatu Rides Travels Co. provides clean Swift Dzire, Ertiga, and Innova Crysta cabs for Mainpat one-way drops and weekend sightseeing packages starting at transparent per-km rates. Call +91-9893694232.",
            },
          },
          {
            "@type": "Question",
            name: "How much is the one-way cab fare from Raipur to Bilaspur and Korba?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Khatu Rides offers dedicated one-way cabs from Raipur and Swami Vivekananda Airport to Bilaspur (120 km) and Korba (200 km) where you pay only for a single-side trip with zero return fare and no hidden toll surprises.",
            },
          },
          {
            "@type": "Question",
            name: "What is the distance from Korba to Dipka and Bilaspur to Dipka by road?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Korba to Dipka (SECL) distance is about 38–42 km (1 hour), and Bilaspur to Dipka distance is about 95 km (2.5 hours). We offer 24/7 pickup and drop taxis for Dipka, Gevra, Kusmunda, and Katghora.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide taxi service from Korba and Raigarh to Amarkantak?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Khatu Rides operates daily one-way and same-day round-trip cabs from Korba (approx. 145 km via Katghora–Pendra) and Raigarh (approx. 235 km) to Amarkantak with experienced hill drivers.",
            },
          },
          {
            "@type": "Question",
            name: "How can I book a 24/7 taxi in Korba, Raipur, Bilaspur, or Ranchi?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Call +91-9893694232 for Korba, Bilaspur, Ambikapur & Ranchi routes or +91-9244137353 for Raipur Airport & Durg-Bhilai routes, or book online anytime at khaturidescg.in for instant cab confirmation.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer corporate monthly cab rentals for NTPC, BALCO, SECL, and JSPL?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Khatu Rides Travels Co. supplies verified commercial sedans and SUVs (Dzire, Ertiga, Innova Crysta) on daily and monthly contracts for NTPC Jamnipali, BALCO Township, SECL Gevra/Dipka/Kusmunda, and JSPL Raigarh.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="en-IN"
      className="scroll-smooth"
      style={
        {
          "--font-sans":
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
        } as React.CSSProperties
      }
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18502918680"
          strategy="afterInteractive"
        />

        <Script id="google-tag-and-conversions" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){ dataLayer.push(arguments); }
            gtag('js', new Date());

            gtag('config', 'G-FXZZCTGQ4', {
              anonymize_ip: true
            });
            gtag('config', 'AW-18502918680');

            window.gtag_report_conversion = function(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              if (typeof gtag === 'function') {
                gtag('event', 'conversion', {
                  'send_to': 'AW-18502918680/j4qnCNWBlKQdEJjE8PZE',
                  'value': 1.0,
                  'currency': 'INR',
                  'event_callback': callback
                });
              } else {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              }
              return false;
            };
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>

      <body className="antialiased bg-slate-50 text-slate-800 min-h-screen flex flex-col overflow-x-hidden">
        <main className="grow w-full flex flex-col">{children}</main>

                   <PopularSearches/>
        {/* Public popup and footer are hidden automatically on every /admin route. */}
        <SiteChrome />
 
      </body>
    </html>
  );
}