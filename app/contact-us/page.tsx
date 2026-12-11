// app/contact-us/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Calculator,
  Car,
  ChevronRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plane,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import ContactInteractiveHub, {
  ContactReveal,
} from "@/components/ContactInteractiveHub";

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/contact-us`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;
const EMAIL = "khaturides@gmail.com";

// Dedicated Branch Contact Config (Synced with GBP & app/layout.tsx)
const KORBA_PHONE = "+919893694232";
const KORBA_PHONE_E164 = "+91-9893694232";
const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const KORBA_WHATSAPP = "919893694232";

const RAIPUR_PHONE = "+919244137353";
const RAIPUR_PHONE_E164 = "+91-9244137353";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const RAIPUR_WHATSAPP = "919244137353";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/XGzQoFuhnQkefhzo9";

const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Khatu%20Rides%20Travels%20Co.%2C%20Bus%20Stand%20Road%2C%20Korba%2C%20Chhattisgarh%20495684&output=embed";

export const metadata: Metadata = {
  title:
    "Contact Khatu Rides Travels Co. | 24/7 Korba & Raipur Taxi Booking Numbers",

  description:
    "Contact Khatu Rides Travels Co. (khaturidescg.in) for 24/7 taxi booking in Chhattisgarh. Call Korba Head Office (Bus Stand Road) at +91 98936 94232 or Raipur Airport Hub at +91 92441 37353 for one-way cabs, round trips, Raipur & Jharsuguda airport transfers, and GST corporate taxis.",

  keywords: [
    "Contact Khatu Rides Travels",
    "Khatu Rides Travels Co. contact number",
    "Khatu Rides Travels Korba phone number",
    "Khatu Rides Raipur phone number",
    "Korba taxi contact number",
    "Raipur taxi contact number",
    "Bilaspur taxi booking number",
    "taxi booking Chhattisgarh",
    "cab booking Chhattisgarh",
    "taxi service in Chhattisgarh",
    "cab service in Chhattisgarh",
    "taxi service in Raipur",
    "taxi service in Korba",
    "taxi service in Bilaspur",
    "taxi service in Raigarh",
    "taxi service in Ambikapur",
    "taxi service in Jagdalpur",
    "taxi service in Durg Bhilai",
    "Swami Vivekananda Airport Raipur taxi booking",
    "Jharsuguda Airport taxi booking",
    "one way taxi Chhattisgarh zero return fare",
    "corporate cab vendor Korba NTPC BALCO SECL",
    "Raipur to Korba taxi",
    "Korba to Raipur taxi",
    "Raipur to Bilaspur taxi",
    "Raipur to Raigarh taxi",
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
    type: "website",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    title:
      "Contact Khatu Rides Travels Co. | 24/7 Korba & Raipur Cab Booking",
    description:
      "Call or WhatsApp Khatu Rides Travels Co. — Korba Head Office (+91 98936 94232) & Raipur Airport Hub (+91 92441 37353) for one-way taxi, airport transfers & outstation cabs.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Contact Khatu Rides Travels Co. - Korba & Raipur Taxi Service",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Contact Khatu Rides Travels Co. | Korba & Raipur Taxi Booking",
    description:
      "24/7 cab dispatch in Korba (+91 98936 94232) & Raipur (+91 92441 37353). One-way drops, airport pickups & outstation cabs.",
    images: [OG_IMAGE],
  },
};

const generalWhatsAppMessage = encodeURIComponent(
  "Hello Khatu Rides Travels Co., I want to book a taxi. Please help me with the fare and availability."
);

const korbaWhatsAppMessage = encodeURIComponent(
  "Hello Khatu Rides Korba Branch, I want to book a taxi from Korba. Please share fare and availability."
);

const raipurWhatsAppMessage = encodeURIComponent(
  "Hello Khatu Rides Raipur Branch, I want to book a taxi from Raipur / Raipur Airport. Please share fare and availability."
);

const fareWhatsAppMessage = encodeURIComponent(
  "Hello Khatu Rides Travels Co., I want to know the cab fare for my journey."
);

const branchDirectory = [
  {
    branch: "Korba Head Office (North CG Hub)",
    address: "Bus Stand Road, Korba, Chhattisgarh 495684",
    phoneDisplay: KORBA_PHONE_DISPLAY,
    phoneTel: KORBA_PHONE,
    whatsapp: KORBA_WHATSAPP,
    coverage:
      "Korba, BALCO, NTPC Jamnipali, SECL Dipka/Gevra, Katghora, Champa, Bilaspur, Raigarh, Ambikapur & Jharsuguda",
  },
  {
    branch: "Raipur Hub (Airport & Central CG)",
    address: "Mana Camp, Swami Vivekananda Airport Area, Raipur 492015",
    phoneDisplay: RAIPUR_PHONE_DISPLAY,
    phoneTel: RAIPUR_PHONE,
    whatsapp: RAIPUR_WHATSAPP,
    coverage:
      "Raipur Airport (RPR), Raipur Junction, Nava Raipur Atal Nagar, Telibandha, Durg, Bhilai, Dhamtari & Jagdalpur",
  },
];

const services = [
  {
    icon: Navigation,
    title: "One Way Taxi",
    description:
      "Single-side intercity cab drops across Korba, Raipur, Bilaspur, Raigarh, Ambikapur & Durg-Bhilai with zero return fare.",
    href: "/cab-service/korba-to-raipur",
  },
  {
    icon: Route,
    title: "Round Trip Cab",
    description:
      "Multi-day round-trip packages for family holidays, weddings, Mainpat, Amarkantak, Bastar, Varanasi & Ayodhya.",
    href: "/cab-service/raipur-to-bilaspur",
  },
  {
    icon: Plane,
    title: "Airport Taxi",
    description:
      "Flight-tracked 24/7 pickups and drops for Swami Vivekananda Airport Raipur (RPR) & Jharsuguda Airport (JRG).",
    href: "/airport-taxi/raipur-airport-to-korba",
  },
  {
    icon: Car,
    title: "Fleet & Corporate",
    description:
      "Explore Swift Dzire, Maruti Ertiga, Toyota Innova Crysta & Scorpio with GST invoicing for corporate & PSU travel.",
    href: "/fleet",
  },
];

const serviceAreas = [
  {
    name: "Korba",
    description: "Head Office • Local, BALCO, NTPC & intercity cabs",
    href: "/cab-service/korba-to-raipur",
  },
  {
    name: "Raipur",
    description: "Swami Vivekananda Airport & one-way cab hub",
    href: "/cab-service/raipur-to-korba",
  },
  {
    name: "Bilaspur",
    description: "Junction, Uslapur, High Court & airport transfers",
    href: "/cab-service/bilaspur-to-raipur",
  },
  {
    name: "Raigarh",
    description: "JSPL, Raigarh Station & Jharsuguda corridor taxis",
    href: "/cab-service/raigarh-to-raipur",
  },
  {
    name: "Ambikapur",
    description: "Darima Airport, Mainpat, Varanasi & Ranchi cabs",
    href: "/cab-service/ambikapur-to-raipur",
  },
  {
    name: "Jagdalpur",
    description: "Bastar, Chitrakote, Nagarnar & Raipur Airport drops",
    href: "/cab-service/jagdalpur-to-raipur",
  },
  {
    name: "Durg",
    description: "Durg Junction & NH-53 outstation cab booking",
    href: "/cab-service/durg-to-korba",
  },
  {
    name: "Bhilai",
    description: "Supela, Civic Centre & BSP Township taxi service",
    href: "/cab-service/bhilai-to-korba",
  },
];

const popularRoutes = [
  {
    title: "Korba to Raipur One-Way Taxi",
    href: "/cab-service/korba-to-raipur",
  },
  {
    title: "Raipur to Korba One-Way Taxi",
    href: "/cab-service/raipur-to-korba",
  },
  {
    title: "Raipur to Bilaspur Cab Service",
    href: "/cab-service/raipur-to-bilaspur",
  },
  {
    title: "Ambikapur to Raipur One-Way Cab",
    href: "/cab-service/ambikapur-to-raipur",
  },
  {
    title: "Raipur to Raigarh Outstation Cab",
    href: "/cab-service/raipur-to-raigarh",
  },
  {
    title: "Raipur Airport to Korba Taxi",
    href: "/airport-taxi/raipur-airport-to-korba",
  },
];

const bookingSteps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Share Your Trip Details",
    description:
      "Send your pickup location, drop city, travel date, time, and passenger count via WhatsApp or call.",
  },
  {
    number: "02",
    icon: Calculator,
    title: "Get Upfront Fare Breakup",
    description:
      "Receive a clear quote with vehicle choice (Dzire, Ertiga, Innova Crysta) and zero hidden charges.",
  },
  {
    number: "03",
    icon: Car,
    title: "Instant Cab Confirmation",
    description:
      "Receive verified driver & vehicle details before pickup with 24/7 Korba & Raipur dispatch support.",
  },
];

const contactKeywords = [
  "Khatu Rides Travels Co. contact number Korba",
  "Khatu Rides Raipur airport taxi phone number",
  "24x7 cab booking WhatsApp number Chhattisgarh",
  "Korba Bus Stand Road taxi service contact",
  "Swami Vivekananda Airport Mana cab booking desk",
  "One way taxi booking Korba to Raipur Bilaspur",
  "Corporate GST cab vendor enquiry NTPC BALCO SECL",
  "Jharsuguda Airport to Korba cab booking number",
];

const faqs = [
  {
    question: "How can I book a taxi with Khatu Rides Travels Co.?",
    answer:
      "You can book 24/7 by calling or WhatsApping our Korba Head Office at +91 98936 94232 or our Raipur Airport Hub at +91 92441 37353, or by emailing khaturides@gmail.com. Share your pickup address, drop city, travel date, time, and passenger count for instant confirmation.",
  },
  {
    question: "Where are Khatu Rides Travels Co. offices located?",
    answer:
      "Our Head Office is located at Bus Stand Road, Korba, Chhattisgarh 495684 (+91 98936 94232), and our Raipur Branch operates from Mana Camp, Swami Vivekananda Airport Area, Raipur 492015 (+91 92441 37353).",
  },
  {
    question: "What details should I send on WhatsApp for the fastest cab quote?",
    answer:
      "Send 5 quick details: (1) Pickup colony/station/airport, (2) Drop city/address, (3) Travel date & pickup time, (4) Number of passengers & bags, and (5) Trip type (One-Way Drop, Airport Transfer, or Round Trip).",
  },
  {
    question: "Do you provide early-morning and late-night pickups from Raipur & Jharsuguda Airports?",
    answer:
      "Yes. Our dispatch desks operate 24/7 for early-morning departures and late-night flight arrivals at Swami Vivekananda Airport Raipur (RPR), Veer Surendra Sai Airport Jharsuguda (JRG), Bilaspur (PAB), and Darima Ambikapur.",
  },
  {
    question: "Can corporates, hotels, and PSU units contact you for GST monthly cab contracts?",
    answer:
      "Yes. Companies, hospitals, hotels, and PSU teams (NTPC, BALCO, SECL, JSPL, NMDC) can call +91 98936 94232 or email khaturides@gmail.com to arrange on-call or monthly commercial vehicles with GST invoicing.",
  },
  {
    question: "Are there any hidden charges or return fares on one-way bookings?",
    answer:
      "No. On dedicated one-way intercity routes across Chhattisgarh and neighbouring states, you pay strictly for the single-side journey with zero return fare and full upfront clarity on tolls and parking.",
  },
];

export default function ContactUsPage() {
  // Unified SEO + AEO + GEO Schema (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${PAGE_URL}#contactpage`,
        name: "Contact Khatu Rides Travels Co.",
        description:
          "Contact Khatu Rides Travels Co. Korba Head Office (+91 98936 94232) or Raipur Airport Hub (+91 92441 37353) for 24/7 taxi booking, airport transfers, one-way cabs, and GST corporate travel across Chhattisgarh.",
        url: PAGE_URL,
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        mainEntity: {
          "@id": `${PAGE_URL}#korba-localbusiness`,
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
            name: "Contact Us",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${PAGE_URL}#korba-localbusiness`,
        name: `${BUSINESS_NAME} - Korba Head Office`,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        url: PAGE_URL,
        telephone: KORBA_PHONE_E164,
        email: EMAIL,
        priceRange: "₹₹",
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
        areaServed: [
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Raigarh" },
          { "@type": "City", name: "Ambikapur" },
          { "@type": "City", name: "Jharsuguda" },
          { "@type": "City", name: "Ranchi" },
          { "@type": "State", name: "Chhattisgarh" },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${PAGE_URL}#raipur-localbusiness`,
        name: "Khatu Rides One-Way Taxi Raipur",
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        url: PAGE_URL,
        telephone: RAIPUR_PHONE_E164,
        email: EMAIL,
        priceRange: "₹₹",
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
          streetAddress: "Mana Camp, Swami Vivekananda Airport Road",
          addressLocality: "Raipur",
          addressRegion: "Chhattisgarh",
          postalCode: "492015",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 21.1804,
          longitude: 81.7388,
        },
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
        areaServed: [
          { "@type": "City", name: "Raipur" },
          { "@type": "Place", name: "Swami Vivekananda Airport Raipur" },
          { "@type": "City", name: "Durg" },
          { "@type": "City", name: "Bhilai" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Jagdalpur" },
        ],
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
          STRUCTURED DATA (SYNCED WITH GBP & ROOT LAYOUT)
      ============================================================ */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      {/* ============================================================
          ANIMATED HERO + INTERACTIVE WHATSAPP QUOTE & DISPATCH WIDGET
      ============================================================ */}

      <ContactInteractiveHub
        korbaPhone={KORBA_PHONE}
        korbaPhoneDisplay={KORBA_PHONE_DISPLAY}
        korbaWhatsapp={KORBA_WHATSAPP}
        raipurPhone={RAIPUR_PHONE}
        raipurPhoneDisplay={RAIPUR_PHONE_DISPLAY}
        raipurWhatsapp={RAIPUR_WHATSAPP}
      />

      {/* ============================================================
          CONTACT OPTIONS (BOTH BRANCHES + FARE CALCULATOR)
      ============================================================ */}

      <section className="relative -mt-1 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {/* KORBA BRANCH */}
            <ContactReveal delay={0}>
              <div className="group h-full rounded-[26px] border border-amber-200 bg-amber-50/30 p-6 shadow-[0_15px_45px_rgba(15,23,42,.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-[#071A3A] transition-transform duration-300 group-hover:scale-110">
                    <Phone size={24} />
                  </div>

                  <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-[8px] font-black uppercase tracking-wider text-amber-800">
                    Head Office
                  </span>
                </div>

                <p className="mt-5 text-[9px] font-black uppercase tracking-[.2em] text-amber-700">
                  Korba Dispatch Desk
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Korba Branch Booking
                </h2>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-500">
                  Bus Stand Road, Korba, Chhattisgarh 495684. Direct booking for
                  Korba, NTPC, BALCO, SECL, Bilaspur, Raigarh &amp; Jharsuguda.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={`tel:${KORBA_PHONE}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#071A3A] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#063B8F]"
                  >
                    <Phone size={14} />
                    {KORBA_PHONE_DISPLAY}
                  </a>

                  <a
                    href={`https://wa.me/${KORBA_WHATSAPP}?text=${korbaWhatsAppMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-xs font-black text-white transition hover:bg-[#20bd5b]"
                  >
                    <MessageCircle size={14} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </ContactReveal>

            {/* RAIPUR BRANCH */}
            <ContactReveal delay={100}>
              <div className="group h-full rounded-[26px] border border-blue-200 bg-blue-50/30 p-6 shadow-[0_15px_45px_rgba(15,23,42,.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#063B8F] text-white transition-transform duration-300 group-hover:scale-110">
                    <Plane size={24} />
                  </div>

                  <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-[8px] font-black uppercase tracking-wider text-[#063B8F]">
                    Airport Hub
                  </span>
                </div>

                <p className="mt-5 text-[9px] font-black uppercase tracking-[.2em] text-[#063B8F]">
                  Raipur Dispatch Desk
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Raipur Branch Booking
                </h2>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-500">
                  Swami Vivekananda Airport (Mana), Raipur &amp; Nava Raipur.
                  24/7 airport pickups, one-way drops &amp; Durg-Bhilai cabs.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={`tel:${RAIPUR_PHONE}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#063B8F] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#052f70]"
                  >
                    <Phone size={14} />
                    {RAIPUR_PHONE_DISPLAY}
                  </a>

                  <a
                    href={`https://wa.me/${RAIPUR_WHATSAPP}?text=${raipurWhatsAppMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-xs font-black text-white transition hover:bg-[#20bd5b]"
                  >
                    <MessageCircle size={14} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </ContactReveal>

            {/* FLEET & FARE GUIDE */}
            <ContactReveal delay={200}>
              <Link
                href="/fleet"
                className="group flex h-full flex-col justify-between rounded-[26px] border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-amber-50/50 p-6 shadow-[0_15px_45px_rgba(15,23,42,.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-[0_20px_55px_rgba(15,23,42,.09)]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071A3A] text-amber-400 transition-transform duration-300 group-hover:scale-110">
                      <Car size={24} />
                    </div>

                    <ArrowRight
                      size={17}
                      className="text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-amber-600"
                    />
                  </div>

                  <p className="mt-5 text-[9px] font-black uppercase tracking-[.2em] text-amber-700">
                    Choose Your Vehicle
                  </p>

                  <h2 className="mt-1 text-xl font-black">
                    Compare AC Cab Fleet
                  </h2>

                  <p className="mt-2 text-xs font-medium leading-6 text-slate-500">
                    Compare Toyota Innova Crysta, Maruti Ertiga, Swift Dzire, and
                    Mahindra Scorpio seating, luggage &amp; route suitability.
                  </p>
                </div>

                <p className="mt-5 text-sm font-black text-slate-950">
                  Explore Fleet &amp; Smart Selector →
                </p>
              </Link>
            </ContactReveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          AEO FEATURED SNIPPET: DIRECT DISPATCH DIRECTORY TABLE
      ============================================================ */}

      <section className="border-t border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                Official Dispatch Directory
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                Direct Branch Contacts &amp; Regional Coverage
              </h2>
            </div>
            <p className="text-xs font-semibold text-slate-500">
              Official Email:{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="font-bold text-[#063B8F] hover:underline"
              >
                {EMAIL}
              </a>
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-[24px] border border-slate-200 shadow-sm">
            <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
              <thead className="bg-[#071A3A] text-xs font-black uppercase tracking-wider text-white">
                <tr>
                  <th className="px-5 py-4">Branch / Hub</th>
                  <th className="px-5 py-4">Office Address</th>
                  <th className="px-5 py-4">24/7 Phone &amp; WhatsApp</th>
                  <th className="px-5 py-4">Primary Service Belt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {branchDirectory.map((item) => (
                  <tr
                    key={item.branch}
                    className="transition-colors hover:bg-amber-50/40"
                  >
                    <td className="px-5 py-4 font-black text-slate-950">
                      {item.branch}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{item.address}</td>
                    <td className="px-5 py-4 font-bold text-[#063B8F]">
                      <a href={`tel:${item.phoneTel}`} className="hover:underline">
                        {item.phoneDisplay}
                      </a>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-slate-600">
                      {item.coverage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================
          HOW BOOKING WORKS
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <ContactReveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[9px] font-black uppercase tracking-[.18em] text-slate-600 shadow-sm">
              <Sparkles size={13} className="text-amber-500" />
              Simple Booking Process
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Booking A Taxi Should Be Simple.
            </h2>

            <p className="mt-4 text-sm font-medium leading-7 text-slate-500 sm:text-base">
              No complicated forms are required to start a conversation. Share
              your journey details and connect directly with our team.
            </p>
          </ContactReveal>

          <div className="relative mt-12 grid gap-5 md:grid-cols-3">
            {bookingSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <ContactReveal key={step.number} delay={index * 100}>
                  <div className="relative h-full rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-md">
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                        <Icon size={25} />
                      </div>

                      <span className="text-5xl font-black text-slate-100">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-black text-slate-950">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-xs font-medium leading-6 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </ContactReveal>
              );
            })}
          </div>

          {/* Booking CTA */}
          <div className="mt-8 rounded-[30px] bg-[#071A3A] p-6 text-white shadow-[0_20px_60px_rgba(7,26,58,.15)] sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-[#071A3A]">
                  <MessageCircle size={21} />
                </div>

                <div>
                  <p className="text-[9px] font-black uppercase tracking-[.2em] text-amber-400">
                    Ready To Travel?
                  </p>

                  <h3 className="mt-1 text-xl font-black">
                    Send Your Journey Details On WhatsApp
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-400">
                    Pickup • Destination • Date • Time • Passengers
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${KORBA_WHATSAPP}?text=${korbaWhatsAppMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-[10px] font-black uppercase tracking-wider text-white transition hover:bg-[#20bd5b]"
                >
                  WhatsApp Korba
                  <ArrowRight size={13} />
                </a>

                <a
                  href={`https://wa.me/${RAIPUR_WHATSAPP}?text=${raipurWhatsAppMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 text-[10px] font-black uppercase tracking-wider text-[#071A3A] transition hover:bg-amber-300"
                >
                  WhatsApp Raipur
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SERVICE TYPES
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              What Can We Help You With?
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Choose Your Travel Requirement
            </h2>

            <p className="mt-4 text-sm font-medium leading-7 text-slate-500 sm:text-base">
              Whether you need a one-way taxi, airport transfer, round trip, or
              corporate fleet, jump directly to your preferred travel option.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, idx) => {
              const Icon = service.icon;

              return (
                <ContactReveal key={service.title} delay={idx * 80}>
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col justify-between rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,.04)] transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_20px_55px_rgba(15,23,42,.09)]"
                  >
                    <div>
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 transition-all group-hover:bg-amber-400 group-hover:text-[#071A3A]">
                        <Icon size={25} />
                      </div>

                      <h3 className="mt-6 text-lg font-black">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-xs font-medium leading-6 text-slate-500">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase tracking-[.14em] text-[#063B8F]">
                      Explore Now
                      <ArrowRight
                        size={12}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                </ContactReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SERVICE AREAS
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-end gap-5 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[9px] font-black uppercase tracking-[.18em] text-slate-600">
                <MapPin size={13} className="text-amber-500" />
                Chhattisgarh Service Areas
              </span>

              <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Taxi Booking Across Chhattisgarh
              </h2>

              <p className="mt-4 text-sm font-medium leading-7 text-slate-500 sm:text-base">
                Contact Khatu Rides Travels Co. for 24/7 taxi requirements from
                Korba, Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, Durg,
                and Bhilai.
              </p>
            </div>

            <div className="hidden items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 lg:flex">
              <Navigation size={16} className="text-amber-600" />

              <span className="text-[9px] font-black uppercase tracking-wider text-amber-700">
                Local &amp; Intercity Travel
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((area) => (
              <Link
                key={area.name}
                href={area.href}
                className="group rounded-[24px] border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_15px_45px_rgba(15,23,42,.07)]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-400 group-hover:text-[#071A3A]">
                    <MapPin size={19} />
                  </div>

                  <ArrowRight
                    size={14}
                    className="mt-2 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-amber-500"
                  />
                </div>

                <h3 className="mt-5 text-base font-black">
                  Taxi Service in {area.name}
                </h3>

                <p className="mt-1.5 text-[11px] font-medium leading-5 text-slate-500">
                  {area.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          POPULAR ROUTES
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="rounded-[34px] border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-6 sm:p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
              <div>
                <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-700">
                  Popular Route Enquiries
                </span>

                <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">
                  Looking For A Specific
                  <span className="block text-[#063B8F]">Taxi Route?</span>
                </h2>

                <p className="mt-4 text-sm font-medium leading-7 text-slate-500">
                  Explore route-specific distance, travel time, and one-way cab
                  options across our highest-booked Chhattisgarh corridors.
                </p>

                <a
                  href={`https://wa.me/${RAIPUR_WHATSAPP}?text=${fareWhatsAppMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#071A3A] px-5 py-3 text-[9px] font-black uppercase tracking-wider text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#063B8F]"
                >
                  Ask Route Fare
                  <ArrowRight size={13} />
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {popularRoutes.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3A] text-amber-400">
                        <Route size={16} />
                      </span>

                      <span className="text-[11px] font-black text-slate-800">
                        {route.title}
                      </span>
                    </div>

                    <ChevronRight
                      size={15}
                      className="shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-amber-500"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          OUR BRANCHES (KORBA + RAIPUR) & GOOGLE MAP
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[.95fr_1.05fr]">
            {/* Branch Addresses & Dedicated Numbers */}
            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_15px_50px_rgba(15,23,42,.06)] sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-2 text-[9px] font-black uppercase tracking-[.18em] text-amber-700">
                <MapPin size={13} />
                Our Chhattisgarh Branches
              </span>

              <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                {BUSINESS_NAME}
              </h2>

              <p className="mt-3 text-sm font-medium leading-7 text-slate-500">
                We operate from two dedicated hubs in Korba and Raipur to ensure
                fast cab dispatch, punctual airport pickups, and seamless
                outstation travel.
              </p>

              {/* KORBA BRANCH CARD */}
              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-[#071A3A]">
                    <Building2 size={18} />
                  </div>

                  <div className="flex-1">
                    <p className="text-[9px] font-black uppercase tracking-wider text-amber-700">
                      Korba Branch (Head Office)
                    </p>

                    <p className="mt-1 text-sm font-black text-slate-950">
                      Bus Stand Road, Korba, Chhattisgarh 495684
                    </p>

                    <p className="mt-1 text-[11px] font-medium leading-5 text-slate-500">
                      Serving Korba, Transport Nagar, BALCO, NTPC Jamnipali,
                      Dipka, Gevra, Bilaspur, Raigarh &amp; Jharsuguda.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={`tel:${KORBA_PHONE}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#071A3A] px-3.5 py-2 text-xs font-black text-white transition hover:bg-[#063B8F]"
                      >
                        <Phone size={13} />
                        {KORBA_PHONE_DISPLAY}
                      </a>

                      <a
                        href={`https://wa.me/${KORBA_WHATSAPP}?text=${korbaWhatsAppMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-black text-white transition hover:bg-[#20bd5b]"
                      >
                        <MessageCircle size={13} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* RAIPUR BRANCH CARD */}
              <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50/40 p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#063B8F] text-white">
                    <Plane size={18} />
                  </div>

                  <div className="flex-1">
                    <p className="text-[9px] font-black uppercase tracking-wider text-[#063B8F]">
                      Raipur Branch (Airport &amp; One-Way Hub)
                    </p>

                    <p className="mt-1 text-sm font-black text-slate-950">
                      Mana Camp, Swami Vivekananda Airport Area, Raipur,
                      Chhattisgarh 492015
                    </p>

                    <p className="mt-1 text-[11px] font-medium leading-5 text-slate-500">
                      Serving Raipur Airport, Raipur Railway Station, Nava
                      Raipur, Durg, Bhilai, Bilaspur, Korba &amp; Jagdalpur.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={`tel:${RAIPUR_PHONE}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#063B8F] px-3.5 py-2 text-xs font-black text-white transition hover:bg-[#052f70]"
                      >
                        <Phone size={13} />
                        {RAIPUR_PHONE_DISPLAY}
                      </a>

                      <a
                        href={`https://wa.me/${RAIPUR_WHATSAPP}?text=${raipurWhatsAppMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-black text-white transition hover:bg-[#20bd5b]"
                      >
                        <MessageCircle size={13} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Email Row */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
                <span className="flex items-center gap-2 font-bold text-slate-700">
                  <Mail size={15} className="text-amber-600" />
                  Corporate &amp; Billing Email:
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-black text-[#063B8F] hover:underline"
                >
                  {EMAIL}
                </a>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#071A3A] px-5 text-[9px] font-black uppercase tracking-[.12em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#063B8F]"
              >
                <MapPin size={13} />
                Open Korba Office In Google Maps
                <ArrowRight size={13} />
              </a>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,.08)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Navigation size={17} />
                  </span>

                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[.16em] text-amber-600">
                      Find Us
                    </p>

                    <p className="mt-0.5 text-sm font-black text-slate-950">
                      Korba Head Office — Bus Stand Road
                    </p>
                  </div>
                </div>

                <span className="hidden rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[7px] font-black uppercase tracking-wider text-emerald-600 sm:block">
                  Google Maps
                </span>
              </div>

              <div className="relative min-h-[380px] overflow-hidden bg-slate-100 sm:min-h-[500px]">
                <iframe
                  title="Khatu Rides Travels Co. Korba Google Maps Location"
                  src={GOOGLE_MAPS_EMBED_URL}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />

                {/* Floating Label */}
                <div className="pointer-events-none absolute left-4 top-4">
                  <div className="flex items-center gap-2 rounded-2xl border border-white/80 bg-white/95 px-3 py-2.5 shadow-[0_10px_25px_rgba(15,23,42,.18)] backdrop-blur-md">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-[#071A3A]">
                      <MapPin size={14} fill="currentColor" />
                    </span>

                    <div>
                      <p className="text-[8px] font-black uppercase tracking-wider text-slate-950">
                        {BUSINESS_NAME}
                      </p>

                      <p className="text-[7px] font-semibold text-slate-500">
                        Bus Stand Road, Korba 495684
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          TRUST SECTION
      ============================================================ */}

      <section className="bg-[#071A3A] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-[9px] font-black uppercase tracking-[.18em] text-amber-300">
                <Award size={13} />
                Why Customers Contact Us
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                A Decade Of Experience.
                <span className="block text-amber-400">
                  A Better Way To Book.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm font-medium leading-7 text-slate-300">
                Khatu Rides Travels Co. brings more than 10 years of offline
                taxi service experience into a modern online platform. The goal
                is not simply to sell a cab — it is to make every booking
                transparent, punctual, and dependable.
              </p>

              <Link
                href="/about-us"
                className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-[9px] font-black uppercase tracking-wider text-white transition hover:bg-white/15"
              >
                Learn About Our Story
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/[.05] p-6 transition hover:border-amber-400/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-[#071A3A]">
                  <Award size={22} />
                </div>

                <h3 className="mt-5 text-lg font-black">
                  10+ Years Experience
                </h3>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                  More than a decade of practical offline taxi and travel
                  service experience.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[.05] p-6 transition hover:border-amber-400/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                  <BadgeCheck size={22} />
                </div>

                <h3 className="mt-5 text-lg font-black">
                  Transparent Approach
                </h3>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                  We focus on fair pricing and clear communication instead of
                  misleading discount claims.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[.05] p-6 transition hover:border-amber-400/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500 text-white">
                  <Users size={22} />
                </div>

                <h3 className="mt-5 text-lg font-black">Direct Support</h3>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                  Customers connect directly with our Korba or Raipur dispatch
                  team for booking and journey-related enquiries.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[.05] p-6 transition hover:border-amber-400/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white">
                  <Star size={22} />
                </div>

                <h3 className="mt-5 text-lg font-black">4.9★ Rated Service</h3>

                <p className="mt-2 text-xs font-medium leading-6 text-slate-400">
                  Sanitized AC vehicles, verified highway chauffeurs, and GST
                  billing support across Chhattisgarh.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          BUSINESS HOURS / SUPPORT
      ============================================================ */}

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-[30px] border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                <Clock3 size={24} />
              </div>

              <div className="flex-1">
                <p className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
                  24/7 Booking Support
                </p>

                <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                  Need Help With A Travel Requirement?
                </h2>

                <p className="mt-3 max-w-2xl text-sm font-medium leading-7 text-slate-500">
                  Booking enquiries are accepted 24 hours a day, 7 days a week.
                  For urgent pickups, early morning flights, or route-specific
                  fare information, call our nearest branch directly.
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={`tel:${KORBA_PHONE}`}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 text-[10px] font-black uppercase tracking-wider text-[#071A3A] transition hover:bg-amber-300"
                  >
                    <Phone size={14} />
                    Call Korba ({KORBA_PHONE_DISPLAY})
                  </a>

                  <a
                    href={`tel:${RAIPUR_PHONE}`}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#063B8F] px-5 text-[10px] font-black uppercase tracking-wider text-white transition hover:bg-[#052f70]"
                  >
                    <Phone size={14} />
                    Call Raipur ({RAIPUR_PHONE_DISPLAY})
                  </a>

                  <a
                    href={`https://wa.me/${KORBA_WHATSAPP}?text=${generalWhatsAppMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-[10px] font-black uppercase tracking-wider text-white transition hover:bg-[#20bd5b]"
                  >
                    <MessageCircle size={14} />
                    WhatsApp Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ
      ============================================================ */}

      <section className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-[9px] font-black uppercase tracking-[.2em] text-amber-600">
              Frequently Asked Questions
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Contact &amp; Booking Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm transition open:border-amber-300 open:shadow-md"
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
                  <p className="text-xs font-medium leading-6 text-slate-600 sm:text-sm">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          POPULAR CONTACT & BOOKING SEARCHES (SEO KEYWORD INDEX)
      ============================================================ */}

      <section className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Search size={18} className="text-amber-600" />
            <h2 className="text-base font-black text-slate-900">
              Popular Taxi Booking &amp; Contact Searches in Chhattisgarh
            </h2>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {contactKeywords.map((kw) => (
              <span
                key={kw}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-600"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FINAL CONVERSION CTA
      ============================================================ */}

      <section className="relative overflow-hidden bg-[#071A3A] text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-amber-400 text-[#071A3A] shadow-[0_15px_40px_rgba(245,196,0,.20)]">
            <Car size={28} />
          </div>

          <p className="mt-6 text-[9px] font-black uppercase tracking-[.22em] text-amber-400">
            Let&apos;s Plan Your Journey
          </p>

          <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-6xl">
            Need A Taxi?
            <span className="block text-amber-400">
              Talk To Khatu Rides Travels Co.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-7 text-slate-300 sm:text-base">
            One-way taxi • Round trip • Airport taxi • Outstation cab • Local
            &amp; intercity travel
          </p>

          <p className="mx-auto mt-2 max-w-xl text-xs font-medium leading-6 text-slate-400">
            Fair fare. Direct support. 10+ years of travel experience.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`tel:${KORBA_PHONE}`}
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-amber-400 px-7 text-xs font-black uppercase tracking-[.12em] text-[#071A3A] shadow-[0_15px_40px_rgba(245,196,0,.18)] transition-all hover:-translate-y-1 hover:bg-amber-300"
            >
              <Phone size={18} />
              Korba: {KORBA_PHONE_DISPLAY}
            </a>

            <a
              href={`tel:${RAIPUR_PHONE}`}
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-7 text-xs font-black uppercase tracking-[.12em] text-white backdrop-blur transition-all hover:-translate-y-1 hover:bg-white/20"
            >
              <Phone size={18} />
              Raipur: {RAIPUR_PHONE_DISPLAY}
            </a>

            <a
              href={`https://wa.me/${KORBA_WHATSAPP}?text=${generalWhatsAppMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-7 text-xs font-black uppercase tracking-[.12em] text-white shadow-[0_15px_40px_rgba(37,211,102,.18)] transition-all hover:-translate-y-1 hover:bg-[#20bd5b]"
            >
              <MessageCircle size={19} />
              WhatsApp Booking
              <ArrowRight size={15} />
            </a>

            <Link
              href="/fleet"
              className="flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-7 text-xs font-black uppercase tracking-[.12em] text-white backdrop-blur transition-all hover:-translate-y-1 hover:bg-white/15"
            >
              <Car size={18} />
              Explore Fleet
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-7">
            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
              <Award size={14} className="text-amber-400" />
              10+ Years Experience
            </span>

            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
              <ShieldCheck size={14} className="text-emerald-400" />
              Transparent Pricing
            </span>

            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
              <MapPin size={14} className="text-blue-400" />
              Korba &amp; Raipur Branches
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}