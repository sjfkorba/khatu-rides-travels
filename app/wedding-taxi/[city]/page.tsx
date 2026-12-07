// app/wedding-taxi/[city]/page.tsx

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";

import WeddingHero from "@/components/WeddingHero";
import { PHONE } from "@/components/data";
import Navbar from "@/components/landing/Navbar";
import FloatingContact from "@/components/FloatingContact";

import {
  Gem,
  Heart,
  Users,
  MapPin,
  CheckCircle2,
  CarFront,
  ChevronRight,
  Search,
  Sparkles,
  Clock,
  ShieldCheck,
  Camera,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  Building2,
} from "lucide-react";

/* =========================================================
   SITE CONFIGURATION (SYNCED WITH app/layout.tsx - NON-WWW)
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
   WEDDING HUB MASTER DATA (28 SYNCED HUBS + LOCALITIES)
========================================================= */

type WeddingHub = {
  slug: string;
  name: string;
  state: string;
  desk: "korba" | "raipur";
  venuesAndAreas: string[];
};

const WEDDING_HUBS: WeddingHub[] = [
  {
    slug: "korba",
    name: "Korba",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: [
      "Bus Stand Road Korba",
      "Transport Nagar",
      "Kosabadi",
      "MP Nagar",
      "Niharika & Ghantaghar",
      "Power House Road",
      "Rampur",
      "BALCO Township",
      "NTPC Jamnipali",
      "Korba Railway Station",
      "Darri & Sarvamangala",
    ],
  },
  {
    slug: "raipur",
    name: "Raipur",
    state: "Chhattisgarh",
    desk: "raipur",
    venuesAndAreas: [
      "Swami Vivekananda Airport (Mana)",
      "VIP Road Resorts & Hotels",
      "Telibandha Marine Drive",
      "Shankar Nagar",
      "Tatibandh Chowk",
      "Raipur Railway Station",
      "Nava Raipur Atal Nagar",
      "Bhatagaon & Saddu",
    ],
  },
  {
    slug: "naya-raipur",
    name: "Naya Raipur",
    state: "Chhattisgarh",
    desk: "raipur",
    venuesAndAreas: [
      "Atal Nagar",
      "Mana Airport Road",
      "Sector 15 to 29",
      "Luxury Resort & Convention Venues",
    ],
  },
  {
    slug: "bilaspur",
    name: "Bilaspur",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: [
      "Bilaspur Junction",
      "Uslapur Railway Station",
      "Chakarbhata Airport",
      "Vyapar Vihar",
      "Nehru Chowk & Sarkanda",
      "Tifra & Bodri",
    ],
  },
  {
    slug: "bhilai",
    name: "Bhilai",
    state: "Chhattisgarh",
    desk: "raipur",
    venuesAndAreas: [
      "Civic Centre",
      "Supela",
      "Nehru Nagar",
      "Smriti Nagar",
      "Power House Station",
      "BSP Township Sectors",
    ],
  },
  {
    slug: "durg",
    name: "Durg",
    state: "Chhattisgarh",
    desk: "raipur",
    venuesAndAreas: [
      "Durg Junction",
      "Pulgaon Chowk",
      "Padmanabhpur",
      "Malviya Nagar",
      "Borsi",
    ],
  },
  {
    slug: "raigarh",
    name: "Raigarh",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: [
      "Raigarh Railway Station",
      "JSPL Jindal Nagar",
      "Kotra Road",
      "Chakradhar Nagar",
      "Boirdadar",
    ],
  },
  {
    slug: "ambikapur",
    name: "Ambikapur",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: [
      "Ambikapur Bus Stand",
      "Darima Airport",
      "Gandhi Chowk",
      "Banaras Road",
      "Manendragarh Road",
    ],
  },
  {
    slug: "jagdalpur",
    name: "Jagdalpur",
    state: "Chhattisgarh",
    desk: "raipur",
    venuesAndAreas: [
      "Jagdalpur Airport",
      "Jagdalpur Railway Station",
      "Dalpat Sagar",
      "Chitrakote Road",
    ],
  },
  {
    slug: "rajnandgaon",
    name: "Rajnandgaon",
    state: "Chhattisgarh",
    desk: "raipur",
    venuesAndAreas: [
      "Rajnandgaon Railway Station",
      "G.E. Road",
      "Dongargarh Road",
    ],
  },
  {
    slug: "champa",
    name: "Champa",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["Champa Junction", "Naila Janjgir Road", "Main Market"],
  },
  {
    slug: "janjgir",
    name: "Janjgir",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["Naila Railway Station", "Kachahari Chowk", "Link Road"],
  },
  {
    slug: "kharsia",
    name: "Kharsia",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["Kharsia Railway Station", "Main Market", "Raigarh Road"],
  },
  {
    slug: "katghora",
    name: "Katghora",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["Katghora Bus Stand", "Korba Road", "Ambikapur Highway"],
  },
  {
    slug: "dipka",
    name: "Dipka",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["SECL Dipka Colony", "Pragati Nagar", "Gevra Road"],
  },
  {
    slug: "gevra",
    name: "Gevra",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["SECL Gevra Township", "Urja Nagar", "Gevra Road Station"],
  },
  {
    slug: "kusmunda",
    name: "Kusmunda",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["SECL Kusmunda Colony", "Vikas Nagar", "Korba Bypass"],
  },
  {
    slug: "balco",
    name: "Balco",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: [
      "BALCO Township Sectors 1-5",
      "Parsabhatha",
      "Risdi Chowk Korba",
    ],
  },
  {
    slug: "sakti",
    name: "Sakti",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["Sakti Railway Station", "Main Market", "Champa Road"],
  },
  {
    slug: "surajpur",
    name: "Surajpur",
    state: "Chhattisgarh",
    desk: "korba",
    venuesAndAreas: ["Surajpur Town", "Bishrampur Road", "Ambikapur Highway"],
  },
  {
    slug: "jharsuguda",
    name: "Jharsuguda",
    state: "Odisha",
    desk: "korba",
    venuesAndAreas: [
      "Veer Surendra Sai Airport (JRG)",
      "Jharsuguda Junction",
      "Brajrajnagar & Belpahar",
    ],
  },
  {
    slug: "sambalpur",
    name: "Sambalpur",
    state: "Odisha",
    desk: "raipur",
    venuesAndAreas: ["Sambalpur Junction", "Burla", "Ainthapali"],
  },
  {
    slug: "ranchi",
    name: "Ranchi",
    state: "Jharkhand",
    desk: "korba",
    venuesAndAreas: [
      "Birsa Munda Airport (IXR)",
      "Ranchi & Hatia Stations",
      "Lalpur & Kanke",
    ],
  },
  {
    slug: "garhwa",
    name: "Garhwa",
    state: "Jharkhand",
    desk: "korba",
    venuesAndAreas: ["Garhwa Road Junction", "Ranka More", "Garhwa Town"],
  },
  {
    slug: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    desk: "korba",
    venuesAndAreas: [
      "Babatpur Airport (VNS)",
      "Varanasi Cantt & DDU Station",
      "Kashi Corridor",
    ],
  },
];

/* =========================================================
   UTILITIES & RESOLUTION
========================================================= */

const SLUG_ALIASES: Record<string, string> = {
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

  return SLUG_ALIASES[clean] ?? clean;
}

function resolveHub(rawCity: string): WeddingHub | null {
  const cleanSlug = slugify(decodeURIComponent(rawCity));
  return WEDDING_HUBS.find((h) => h.slug === cleanSlug) ?? null;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return WEDDING_HUBS.map((hub) => ({ city: hub.slug }));
}

function getNearbyWeddingHubs(current: WeddingHub) {
  const sameState = WEDDING_HUBS.filter(
    (h) => h.slug !== current.slug && h.state === current.state
  );
  const otherState = WEDDING_HUBS.filter(
    (h) => h.slug !== current.slug && h.state !== current.state
  );
  const pool = [...sameState, ...otherState];
  const idx = WEDDING_HUBS.findIndex((h) => h.slug === current.slug);
  const offset = idx >= 0 ? (idx * 3) % Math.max(pool.length, 1) : 0;

  const result: WeddingHub[] = [];
  for (let i = 0; i < 6 && i < pool.length; i++) {
    result.push(pool[(offset + i) % pool.length]);
  }
  return result;
}

/* =========================================================
   METADATA (SEO, AEO & GEO - FIXED NON-WWW CANONICAL)
========================================================= */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: rawCity } = await params;
  const hub = resolveHub(rawCity);

  if (!hub) {
    return {
      title: "Wedding Car Rental & Bridal Taxi Service",
      robots: { index: false, follow: true },
    };
  }

  const cityName = hub.name;
  const phoneDisplay =
    hub.desk === "korba" ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY;
  const canonical = `${SITE_URL}/wedding-taxi/${hub.slug}`;

  // Uses layout.tsx template: "%s | Khatu Rides Travels Co."
  const title = `Wedding Car Rental & Bridal Taxi in ${cityName}, ${hub.state}`;
  const fullTitle = `${title} | ${BUSINESS_NAME}`;
  const description = `Book luxury wedding cars, decorated bridal & dulha taxis, Innova Crysta & bulk guest cab fleets in ${cityName}, ${hub.state}. Punctual chauffeurs & bulk discounts. Call ${phoneDisplay}.`;

  const keywords = [
    `wedding car rental ${cityName}`,
    `wedding car rental in ${cityName} ${hub.state}`,
    `bridal car ${cityName}`,
    `dulha car rent in ${cityName}`,
    `luxury car for marriage ${cityName}`,
    `baarat transport ${cityName}`,
    `rent innova crysta for wedding ${cityName}`,
    `wedding guest pickup taxi ${cityName}`,
    `pre wedding shoot cab ${cityName}`,
    `wedding taxi ${cityName}`,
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
          alt: `Wedding Car Rental & Bridal Taxi in ${cityName} - ${BUSINESS_NAME}`,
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

export default async function WeddingRentalPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: rawCity } = await params;
  const hub = resolveHub(rawCity);

  if (!hub) {
    notFound();
  }

  // 301 Permanent Redirect for legacy uppercase or alias slugs cleanly
  if (rawCity !== hub.slug) {
    permanentRedirect(`/wedding-taxi/${hub.slug}`);
  }

  const cityName = hub.name;
  const canonical = `${SITE_URL}/wedding-taxi/${hub.slug}`;
  const nearbyHubs = getNearbyWeddingHubs(hub);

  const activePhoneDisplay =
    hub.desk === "korba" ? KORBA_PHONE_DISPLAY : RAIPUR_PHONE_DISPLAY;
  const activePhoneTel =
    hub.desk === "korba" ? KORBA_PHONE_TEL : RAIPUR_PHONE_TEL;
  const activeWhatsapp =
    hub.desk === "korba" ? KORBA_WHATSAPP : RAIPUR_WHATSAPP;

  const faqs = [
    {
      question: `Do you provide decorated bridal & dulha cars in ${cityName}?`,
      answer: `Yes! We supply clean Toyota Innova Crysta, Maruti Ertiga, and premium sedans (Ciaz / Dzire) in ${cityName}, and can arrange fresh floral decoration on request—or coordinate directly with your decorator at your hotel or venue.`,
    },
    {
      question: `Can we book 5 to 15 cabs together for wedding guests in ${cityName}?`,
      answer: `Absolutely. ${BUSINESS_NAME} specializes in bulk wedding guest logistics in ${cityName} (${hub.state}), including railway station & airport pickups, hotel-to-venue shuttles, and outstation baarat transfers with special bulk package discounts.`,
    },
    {
      question: `Which venues, stations, and colonies in ${cityName} do you cover for wedding pickups?`,
      answer: `We cover ${hub.venuesAndAreas.join(", ")} and all marriage gardens, banquet halls, and hotels across ${cityName}. Call ${activePhoneDisplay} for fleet availability.`,
    },
    {
      question: `How early should we reserve wedding cars in ${cityName} during peak marriage season?`,
      answer: `During peak wedding dates, booking 10–15 days in advance guarantees your preferred fleet count (Innova Crysta, Ertiga, and Sedans) and dedicated on-site transport coordination.`,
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
        name: `Wedding Car Rental & Bridal Taxi in ${cityName}, ${hub.state} | ${BUSINESS_NAME}`,
        description: `Luxury wedding car rentals, decorated bridal & groom cabs, and bulk guest transport fleets in ${cityName}, ${hub.state}.`,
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
            name: "Wedding Rentals",
            item: `${SITE_URL}/wedding-taxi`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${cityName} Wedding Cabs`,
            item: canonical,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        serviceType: "Wedding Car Rental & Bridal Taxi Service",
        name: `Luxury Wedding Cabs & Guest Fleet in ${cityName}`,
        description: `Premium car rental services for weddings, bridal/groom transport, pre-wedding shoots, and guest logistics in ${cityName}, ${hub.state}.`,
        url: canonical,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: [
          { "@type": "City", name: cityName },
          { "@type": "State", name: hub.state },
          ...hub.venuesAndAreas.map((area) => ({
            "@type": "Place",
            name: `${area}, ${cityName}`,
          })),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${cityName} Wedding Fleet Options`,
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Toyota Innova Crysta VIP & Groom Entry Car (${cityName})`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Maruti Ertiga 7-Seater Guest & Baarat Fleet (${cityName})`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Premium Sedan (Ciaz / Dzire) Wedding Rental (${cityName})`,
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
    `Wedding car ${cityName}`,
    `Bridal taxi ${cityName}`,
    `Dulha car rent in ${cityName}`,
    `Luxury car for marriage ${cityName}`,
    `Baarat transport cab ${cityName}`,
    `Rent Innova Crysta for wedding ${cityName}`,
    `Decorated car rental ${cityName}`,
    `Pre-wedding shoot taxi ${cityName}`,
    `Wedding guest transport ${cityName}`,
    `Bulk wedding cab booking ${cityName}`,
  ];

  const whatsappMessage = encodeURIComponent(
    `Hello ${BUSINESS_NAME}, I want to enquire about wedding car rental in ${cityName}.\n\nPlease share available cars (Innova Crysta, Ertiga, Sedan) and bulk wedding package rates.`
  );
  const whatsappUrl = `https://wa.me/${activeWhatsapp}?text=${whatsappMessage}`;

  return (
    <>
      <Navbar />
      <FloatingContact origin={cityName} destination="Wedding Booking" />

      <main className="flex flex-col min-h-screen bg-[#faf8fc] font-sans">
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
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span>Wedding Rentals</span>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="text-white font-semibold">{cityName}</span>
        </nav>

        {/* Wedding Hero Section */}
        <WeddingHero initialCity={cityName} />

        {/* LUXURY TRUST BAR */}
        <div className="bg-purple-950 text-amber-200 py-6 border-b-4 border-amber-500 shadow-xl relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-purple-800/50">
              <div className="px-2 group">
                <Sparkles className="w-8 h-8 text-amber-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-[11px] md:text-xs font-black uppercase tracking-widest text-amber-100">
                  Decorated Cars
                </p>
              </div>
              <div className="px-2 group">
                <Clock className="w-8 h-8 text-amber-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-[11px] md:text-xs font-black uppercase tracking-widest text-amber-100">
                  On-Time Arrival
                </p>
              </div>
              <div className="px-2 group">
                <ShieldCheck className="w-8 h-8 text-amber-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-[11px] md:text-xs font-black uppercase tracking-widest text-amber-100">
                  Trained Chauffeurs
                </p>
              </div>
              <div className="px-2 group">
                <Users className="w-8 h-8 text-amber-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-[11px] md:text-xs font-black uppercase tracking-widest text-amber-100">
                  Bulk Guest Transport
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* WEDDING SERVICES SECTION */}
        <section className="py-20 md:py-28 bg-white border-b border-purple-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Heart className="w-12 h-12 text-rose-500 mx-auto mb-4" />
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                Make Your Big Day Perfect in {cityName}
              </h2>
              <p className="text-slate-600 mt-6 text-lg">
                From a grand groom entry to ensuring your relatives reach the
                venue comfortably, {BUSINESS_NAME} handles all your wedding
                transport logistics in {cityName}, {hub.state} with elegance.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Service 1 */}
              <div className="bg-purple-50 rounded-[32px] p-8 border border-purple-100 hover:shadow-xl hover:border-purple-300 transition-all text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <Gem className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">
                  Bridal &amp; Groom Cars
                </h3>
                <p className="text-slate-600 font-medium mb-6">
                  Arrive in style! We provide premium SUVs and Sedans which can
                  be professionally decorated with fresh flowers (optional) for
                  the perfect D-Day entry.
                </p>
              </div>

              {/* Service 2 */}
              <div className="bg-amber-50 rounded-[32px] p-8 border border-amber-100 hover:shadow-xl hover:border-amber-300 transition-all text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <Users className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">
                  Baarat &amp; Guest Logistics
                </h3>
                <p className="text-slate-600 font-medium mb-6">
                  Manage your guests effortlessly. Book multiple Ertigas,
                  Innovas, or Sedans to transport your relatives from the
                  railway station/airport to the hotel and wedding venue.
                </p>
              </div>

              {/* Service 3 */}
              <div className="bg-rose-50 rounded-[32px] p-8 border border-rose-100 hover:shadow-xl hover:border-rose-300 transition-all text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <Camera className="w-8 h-8 text-rose-500" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">
                  Pre-Wedding Shoots
                </h3>
                <p className="text-slate-600 font-medium mb-6">
                  Planning a shoot at scenic locations around {cityName}? Hire
                  our comfortable cabs for the whole day to carry your outfits,
                  equipment, and crew easily.
                </p>
              </div>
            </div>

            {/* HYPER-LOCAL WEDDING VENUES & PICKUP ZONES */}
            {hub.venuesAndAreas.length > 0 && (
              <div className="mt-14 rounded-3xl bg-purple-50/70 border border-purple-100 p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <Building2 className="w-5 h-5 text-purple-700 shrink-0" />
                  <h3 className="text-lg font-black text-slate-900">
                    Wedding Venue, Hotel &amp; Station Pickup Coverage in{" "}
                    {cityName} ({hub.state})
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {hub.venuesAndAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-purple-200 text-xs font-semibold text-slate-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* WHY CHOOSE US (Royal Theme) */}
        <section className="py-20 bg-purple-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,119,6,0.15),transparent_50%)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="md:w-1/2 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-black uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" /> The Khatu Rides Promise
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                  Zero Transport Stress on Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
                    Wedding Day
                  </span>
                </h2>
                <p className="text-lg text-purple-200 leading-relaxed font-medium">
                  We know that during Indian weddings, managing cars and drivers
                  is the most stressful job. Let us handle it! Our dedicated
                  Wedding Transport Coordinator ensures every cab arrives on
                  time, clean, and ready to serve your guests in {cityName}.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-purple-800">
                  {[
                    "Chauffeurs in Formal Attire",
                    "Impeccably Clean & Odor-free Cabs",
                    "Dedicated Coordinator for Bulk Bookings",
                    "Transparent Pricing (No Last-Minute Surprises)",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <span className="font-bold text-sm text-purple-100">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <a
                    href={`tel:${activePhoneTel || PHONE}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-black text-slate-950 shadow-lg hover:bg-amber-300 transition"
                  >
                    <PhoneCall className="w-4 h-4" /> Call {activePhoneDisplay}
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 text-sm font-black text-white shadow-lg hover:bg-green-700 transition"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp Wedding Desk
                  </a>
                </div>
              </div>

              {/* Premium Fleet Highlight */}
              <div className="md:w-1/2 w-full">
                <div className="bg-white/10 backdrop-blur-md rounded-[32px] p-8 md:p-10 border border-white/20 shadow-2xl relative overflow-hidden">
                  <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                    <CarFront className="text-amber-500" /> Recommended Wedding
                    Fleet
                  </h3>

                  <div className="space-y-6">
                    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between hover:bg-white/10 transition-colors">
                      <div>
                        <h4 className="text-xl font-bold text-amber-400">
                          Toyota Innova Crysta
                        </h4>
                        <p className="text-sm text-purple-200 mt-1">
                          For Groom Entry &amp; VIP Relatives (7 Seater)
                        </p>
                      </div>
                      <CarFront className="w-8 h-8 text-white/50" />
                    </div>

                    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between hover:bg-white/10 transition-colors">
                      <div>
                        <h4 className="text-xl font-bold text-amber-400">
                          Maruti Ertiga / Carens
                        </h4>
                        <p className="text-sm text-purple-200 mt-1">
                          For Baarat &amp; Family Logistics (6+1 Seater)
                        </p>
                      </div>
                      <CarFront className="w-8 h-8 text-white/50" />
                    </div>

                    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between hover:bg-white/10 transition-colors">
                      <div>
                        <h4 className="text-xl font-bold text-amber-400">
                          Premium Sedans
                        </h4>
                        <p className="text-sm text-purple-200 mt-1">
                          Ciaz / Dzire for quick errands &amp; couples
                        </p>
                      </div>
                      <CarFront className="w-8 h-8 text-white/50" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20 bg-white border-t border-purple-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                Wedding Booking FAQs in {cityName}
              </h2>
            </div>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-purple-50 p-8 rounded-3xl border border-purple-100 shadow-sm"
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

        {/* KEYWORD CLOUD */}
        <section className="py-12 bg-purple-950 border-t border-purple-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-2 mb-8">
              <Search className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-white">
                Popular Wedding Searches in {cityName}
              </h3>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {seoKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-4 py-2 bg-purple-900 border border-purple-800 rounded-full text-xs sm:text-sm font-semibold text-purple-200 hover:border-amber-400 hover:text-amber-300 transition-colors cursor-default"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* INTERNAL LINKING: OTHER WEDDING CITIES & LOCAL RENTALS */}
        <section className="py-12 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-900">
              Explore Wedding Car Rentals &amp; Local Cabs in Other Cities
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Bulk wedding guest cabs, bridal cars, and hourly rentals across
              Chhattisgarh, Odisha, Jharkhand &amp; UP.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href={`/car-rental/${hub.slug}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-purple-400 hover:bg-purple-50"
              >
                <span className="text-sm font-bold text-slate-800">
                  Local Hourly Car Rental in {cityName}
                </span>
                <ArrowRight className="w-4 h-4 text-purple-700 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/taxi-service-in-${hub.slug}`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-purple-400 hover:bg-purple-50"
              >
                <span className="text-sm font-bold text-slate-800">
                  24/7 Taxi Service in {cityName}
                </span>
                <ArrowRight className="w-4 h-4 text-purple-700 transition group-hover:translate-x-1" />
              </Link>
              {nearbyHubs.slice(0, 4).map((other) => (
                <Link
                  key={other.slug}
                  href={`/wedding-taxi/${other.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-purple-400 hover:bg-purple-50"
                >
                  <span className="text-sm font-bold text-slate-800">
                    Wedding Car Rental in {other.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-purple-700 transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}