// app/terms-and-conditions/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Car,
  CreditCard,
  AlertTriangle,
  Phone,
  Clock,
  Globe,
  CheckCircle2,
  Luggage,
  Navigation,
  Scale,
  UserCheck,
  ChevronRight,
  MessageCircle,
  ArrowRight,
  MapPin,
  Mail,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";

/* =========================================================
   SITE & LEGAL CONFIGURATION (NON-WWW CANONICAL SYNCED)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/terms-and-conditions`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const KORBA_PHONE_TEL = "+919893694232";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const RAIPUR_PHONE_TEL = "+919244137353";
const WHATSAPP = "919244137353";
const EMAIL = "khaturides@gmail.com";
const LAST_UPDATED = "11 December 2026";

/* =========================================================
   METADATA (SEO, AEO & GEO)
========================================================= */

export const metadata: Metadata = {
  title:
    "Terms & Conditions | Cab Booking Rules & Passenger Guidelines | Khatu Rides Travels Co.",
  description:
    "Read the official Terms & Conditions of Khatu Rides Travels Co. (khaturidescg.in). Clear, plain-English guidelines on one-way & round-trip cab bookings, airport pickups, luggage limits, AC & ghat driving rules, tolls, rescheduling, and passenger safety across Korba, Raipur, Bilaspur & Chhattisgarh.",
  keywords: [
    "Khatu Rides Travels Co. terms and conditions",
    "khaturidescg.in booking terms",
    "cab booking rules Chhattisgarh",
    "one way taxi terms Korba Raipur Bilaspur",
    "outstation taxi passenger guidelines India",
    "airport pickup waiting time rules Raipur Jharsuguda",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-IN": PAGE_URL,
    },
  },
  other: {
    "geo.region": "IN-CT",
    "geo.placename": "Korba, Raipur, Bilaspur, Chhattisgarh, India",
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
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: BUSINESS_NAME,
    title: "Terms & Conditions | Khatu Rides Travels Co. (khaturidescg.in)",
    description:
      "Plain-English booking rules, vehicle allocation standards, airport/station pickup instructions, and passenger responsibilities across Chhattisgarh.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. - Terms & Conditions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Khatu Rides Travels Co.",
    description:
      "Clear booking instructions, luggage rules, and service terms for Khatu Rides Travels Co.",
    images: [OG_IMAGE],
  },
};

/* =========================================================
   PASSENGER QUICK HANDBOOK & FAQs (AEO READY)
========================================================= */

const passengerQuickRules = [
  {
    icon: Clock,
    title: "Pickup & Waiting Buffer",
    summary:
      "Your cab typically arrives 10–15 minutes before departure. Doorstep pickups include a complimentary 30-minute grace window (45 minutes for tracked flights at Raipur or Jharsuguda Airport) before waiting charges apply.",
  },
  {
    icon: Luggage,
    title: "Seating & Luggage Capacity",
    summary:
      "Sedans (Swift Dzire) comfortably seat up to 4 passengers with 2–3 medium bags. MUVs/SUVs (Ertiga, Innova Crysta, Scorpio) seat up to 6–7 passengers with 3–4 bags. Rooftop luggage loading is subject to highway safety norms.",
  },
  {
    icon: Navigation,
    title: "Route & Mid-Way Stops",
    summary:
      "One-way drop fares cover direct point-to-point travel along the primary highway corridor. Short refreshment or washroom breaks are always welcome; however, major route detours or extra city pick-ups/drops incur additional distance charges.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Legal Travel Standards",
    summary:
      "All vehicles carry valid commercial permits, fitness certificates, and insurance. Carrying illegal goods, hazardous materials, inflammable items, or exceeding registered seating capacity is strictly prohibited under Indian Motor Vehicles laws.",
  },
];

const termsFaqs = [
  {
    question:
      "When is my taxi booking officially confirmed with Khatu Rides Travels Co.?",
    answer:
      "Your booking is confirmed once our dispatch desk verifies vehicle availability for your date/route, receives any applicable confirmation advance, and shares your booking confirmation message via WhatsApp, SMS, or email. Chauffeur name, mobile number, and vehicle registration details are typically shared 2 to 4 hours before pickup (or the previous evening for early-morning airport departures).",
  },
  {
    question:
      "Can my booked car model be upgraded or substituted in rare situations?",
    answer:
      "We always aim to dispatch the exact model you selected (such as Maruti Swift Dzire, Maruti Ertiga, Toyota Innova Crysta, or Mahindra Scorpio). In rare operational emergencies—such as a sudden mechanical issue or road blockade—we may arrange an equivalent or higher-category AC vehicle at no extra cost to ensure your journey is not delayed.",
  },
  {
    question:
      "Does the AC stay on throughout the journey, including hill stations like Mainpat or Amarkantak?",
    answer:
      "Yes, air-conditioning operates throughout highway and city driving in all AC bookings. On steep ghat climbs—such as Mainpat, Amarkantak, or Keshkal Ghat—the chauffeur may temporarily switch off the AC if required to prevent engine overheating and maintain safe hill-climbing torque.",
  },
  {
    question:
      "What if I need to add an extra pickup point or change my drop location mid-trip?",
    answer:
      "Simply inform our dispatch desk (+91 98936 94232 or +91 92441 37353) before taking a detour. We will calculate the revised kilometer difference and share an updated fare quote transparently so there is zero confusion at drop-off.",
  },
  {
    question:
      "Are pets allowed inside Khatu Rides cabs?",
    answer:
      "Small, well-behaved pets in secure travel carriers may be permitted on select private outstation bookings if approved in advance at the time of reservation. Unannounced pets or any damage/soiling to upholstery may attract a professional interior sanitization fee.",
  },
  {
    question:
      "Where can I check your exact payment, cancellation, and refund rules?",
    answer:
      "For complete details on booking advances, UPI/Razorpay payments, and GST corporate invoicing, please review our Payment Terms page (/payment-terms). For cancellation time slabs, 7-working-day online refunds, and 6-month Travel Credit Notes, please refer to our Refund Policy page (/refund-policy).",
  },
];

export default function TermsAndConditionsPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    "Hello Khatu Rides Travels Co., I have a question regarding cab booking terms and availability."
  )}`;

  // Unified SEO + AEO + GEO Schema (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Terms & Conditions | Khatu Rides Travels Co.",
        description:
          "Official Terms & Conditions of Khatu Rides Travels Co. (khaturidescg.in) governing cab bookings, vehicle allocation, passenger responsibilities, tolls, delays, and liability across Chhattisgarh.",
        inLanguage: "en-IN",
        dateModified: "2026-12-11",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${PAGE_URL}#localbusiness`,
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
            name: "Terms & Conditions",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${PAGE_URL}#localbusiness`,
        name: BUSINESS_NAME,
        url: PAGE_URL,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: "+91-9893694232",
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
        areaServed: [
          { "@type": "State", name: "Chhattisgarh" },
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Raipur" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Raigarh" },
          { "@type": "City", name: "Ambikapur" },
          { "@type": "City", name: "Jagdalpur" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: termsFaqs.map((faq) => ({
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
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
        {/* ============================================================
            UNIFIED SEO + AEO + GEO STRUCTURED DATA
        ============================================================ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* ============================================================
            HERO SECTION
        ============================================================ */}
        <section className="relative overflow-hidden bg-[#071A3A] text-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-36 -top-36 h-[500px] w-[500px] rounded-full bg-amber-400/15 blur-3xl" />
            <div className="absolute -bottom-44 -left-36 h-[480px] w-[480px] rounded-full bg-blue-500/15 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-300"
            >
              <Link href="/" className="transition hover:text-amber-400">
                Home
              </Link>
              <span>/</span>
              <span className="text-amber-300">Terms &amp; Conditions</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-2 text-xs font-black uppercase tracking-wider text-amber-300">
              <FileText size={15} />
              Clear Service Agreement &amp; Passenger Handbook
            </div>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Terms &amp; Conditions
              <span className="block text-amber-400">
                For Smooth, Hassle-Free Rides
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
              Welcome to <strong>{BUSINESS_NAME}</strong> (
              <span className="text-amber-300">khaturidescg.in</span>). We
              believe a great journey starts with clear expectations. These
              Terms &amp; Conditions explain in simple, straightforward
              language how bookings, vehicle allocations, airport/station
              pickups, fares, and passenger responsibilities work across
              Chhattisgarh and interstate highways.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Clock size={14} className="text-amber-400" />
                Last Updated: {LAST_UPDATED}
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Globe size={14} className="text-amber-400" />
                Official Portal: khaturidescg.in
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Scale size={14} className="text-emerald-400" />
                Jurisdiction: Korba, Chhattisgarh (India)
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================
            PASSENGER QUICK HANDBOOK (4 PRACTICAL RIDE RULES)
        ============================================================ */}
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[.2em] text-amber-600">
                <Sparkles size={12} /> Practical Travel Instructions
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Before You Board: 4 Helpful Ride Guidelines
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Whether you are catching an early-morning flight from Raipur
                or Jharsuguda, or heading out with family to Mainpat or
                Amarkantak, keeping these four essentials in mind helps your
                trip stay right on schedule.
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {passengerQuickRules.map((rule) => {
                const Icon = rule.icon;
                return (
                  <div
                    key={rule.title}
                    className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-amber-300/70 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3A] text-amber-400">
                        <Icon size={18} />
                      </div>
                      <h3 className="text-base font-black text-slate-900">
                        {rule.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                      {rule.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ============================================================
              DETAILED 12-CLAUSE SERVICE AGREEMENT
          ============================================================ */}
          <div className="mt-10 space-y-7">
            <TermsCard
              icon={<ShieldCheck size={22} />}
              title="1. Booking Confirmation & Dispatch Process"
            >
              <p>
                Submitting a web form or WhatsApp enquiry initiates a booking
                request. A reservation becomes officially confirmed only after{" "}
                <strong>{BUSINESS_NAME}</strong> verifies fleet availability
                for your travel date and route, confirms receipt of any
                required booking token, and sends a written confirmation via
                WhatsApp, SMS, or email. Assigned vehicle number and chauffeur
                contact details are typically shared 2 to 4 hours prior to
                pickup (or the evening before for early-morning trips).
              </p>
            </TermsCard>

            <TermsCard
              icon={<CreditCard size={22} />}
              title="2. Advance Payment & Balance Settlement"
            >
              <p>
                Depending on the route distance, vehicle category (Swift Dzire,
                Maruti Ertiga, Toyota Innova Crysta, or Mahindra Scorpio), and
                peak-season demand, a confirmation advance or working fuel/toll
                advance may be required. Every advance paid is{" "}
                <strong>100% adjusted against your final trip bill</strong>.
                Full billing and installment rules are governed by our{" "}
                <Link
                  href="/payment-terms"
                  className="font-bold text-[#063B8F] underline hover:text-amber-600"
                >
                  Payment Terms
                </Link>
                .
              </p>
            </TermsCard>

            <TermsCard
              icon={<Car size={22} />}
              title="3. Vehicle Allocation & Equivalent Upgrades"
            >
              <p>
                We make every effort to dispatch the exact cab model you
                reserved. However, in rare operational situations—such as an
                unforeseen mechanical breakdown, tyre puncture, or highway
                diversion—<strong>{BUSINESS_NAME}</strong> reserves the right
                to provide an equivalent or higher-category AC vehicle at no
                additional base fare so your travel schedule remains
                uninterrupted.
              </p>
            </TermsCard>

            <TermsCard
              icon={<Car size={22} />}
              title="4. Travel Charges, Tolls, Parking & State Permits"
            >
              <p>
                Your confirmed quotation specifies whether the fare is{" "}
                <strong>All-Inclusive</strong> or{" "}
                <strong>Base Fare + Actuals</strong>. Where not explicitly
                included in a fixed package, actual FASTag highway tolls,
                airport/railway station parking fees, interstate commercial
                border taxes (Odisha, Jharkhand, Madhya Pradesh, Uttar Pradesh,
                Bihar, Maharashtra), extra kilometers beyond the agreed slab,
                extended waiting time, or overnight driver allowance are
                payable at actual/agreed rates.
              </p>
            </TermsCard>

            <TermsCard
              icon={<AlertTriangle size={22} />}
              title="5. Traffic, Weather & Unforeseen Delays (Force Majeure)"
            >
              <p>
                While our chauffeurs plan routes proactively using live traffic
                updates, <strong>{BUSINESS_NAME}</strong> cannot be held
                liable for delays or missed connections caused by heavy monsoon
                rain, dense winter fog, highway construction, traffic jams,
                vehicle inspections, strikes, or government restrictions beyond
                our reasonable control. For airport drops at Raipur (RPR) or
                Jharsuguda (JRG), we recommend keeping an extra 45–60 minute
                travel buffer.
              </p>
            </TermsCard>

            <TermsCard
              icon={<UserCheck size={22} />}
              title="6. Customer Responsibilities & Accurate Trip Details"
            >
              <ul className="space-y-2.5 text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Exact Pickup &amp; Contact Info:</strong> Please
                    share a reachable mobile number, clear colony/landmark
                    address, and accurate flight or train number at the time of
                    booking.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Seating &amp; Luggage Limits:</strong> Passengers
                    must adhere to the vehicle&apos;s legal seating capacity
                    (4+1 for Sedans; 6+1 for MUVs/SUVs). Overloading luggage
                    that obstructs rear visibility or compromises suspension
                    safety is not permitted.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Lawful Conduct:</strong> Consumption of alcohol,
                    smoking inside the AC cabin, carrying contraband/arms, or
                    instructing the chauffeur to overspeed or violate traffic
                    laws is strictly prohibited.
                  </span>
                </li>
              </ul>
            </TermsCard>

            <TermsCard
              icon={<AlertTriangle size={22} />}
              title="7. Vehicle Care, Cleanliness & Damage Liability"
            >
              <p>
                Every cab is sanitized and inspected prior to dispatch.
                Customers are responsible for any physical damage to vehicle
                interiors/exteriors or excessive deep-cleaning/soiling costs
                (such as food/beverage spills or motion-sickness stains)
                caused by passengers during the trip. Please check all seats
                and boot space before exiting the cab—while our team assists
                with lost-and-found recovery, passengers remain responsible for
                their personal valuables and luggage.
              </p>
            </TermsCard>

            <TermsCard
              icon={<Phone size={22} />}
              title="8. Transactional Communication & Privacy"
            >
              <p>
                By booking a cab or submitting an enquiry on{" "}
                <strong>khaturidescg.in</strong>, you authorize{" "}
                <strong>{BUSINESS_NAME}</strong> and your assigned chauffeur to
                contact you via phone call, WhatsApp, or SMS for trip
                coordination, live location sharing, digital receipts, and
                post-trip support, in accordance with our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-bold text-[#063B8F] underline hover:text-amber-600"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </TermsCard>

            <TermsCard
              icon={<ShieldCheck size={22} />}
              title="9. Limitation of Liability & Exclusive Jurisdiction"
            >
              <p>
                To the maximum extent permitted under Indian law,{" "}
                <strong>{BUSINESS_NAME}</strong>&apos;s total aggregate
                liability for any claim arising out of a booking shall not
                exceed the total fare amount actually paid by the customer for
                that specific trip. We are not liable for indirect, incidental,
                or consequential losses, including missed flights, hotel
                forfeitures, or business appointments. All disputes are
                governed by the laws of India and fall under the exclusive
                jurisdiction of the courts in{" "}
                <strong>Korba, Chhattisgarh</strong>.
              </p>
            </TermsCard>

            <TermsCard
              icon={<FileText size={22} />}
              title="10. Related Policies & Modifications to Terms"
            >
              <p>
                These Terms &amp; Conditions work alongside our{" "}
                <Link
                  href="/payment-terms"
                  className="font-bold text-[#063B8F] underline hover:text-amber-600"
                >
                  Payment Terms
                </Link>
                ,{" "}
                <Link
                  href="/refund-policy"
                  className="font-bold text-[#063B8F] underline hover:text-amber-600"
                >
                  Cancellation &amp; Refund Policy
                </Link>
                , and{" "}
                <Link
                  href="/privacy-policy"
                  className="font-bold text-[#063B8F] underline hover:text-amber-600"
                >
                  Privacy Policy
                </Link>
                . <strong>{BUSINESS_NAME}</strong> reserves the right to
                update or refine these terms periodically to reflect new routes,
                safety regulations, or service enhancements. Continued use of
                our website or cab services constitutes acceptance of the
                published terms.
              </p>
            </TermsCard>
          </div>

          {/* ============================================================
              CONVERSATIONAL FAQ SECTION (AEO & VOICE SEARCH READY)
          ============================================================ */}
          <div className="mt-12 rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="max-w-2xl">
              <span className="text-[10px] font-black uppercase tracking-[.2em] text-amber-600">
                Common Passenger Questions
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Straightforward answers to everyday questions about cab
                confirmation, AC usage on hill roads, mid-trip stops, and
                luggage rules.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              {termsFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition open:border-amber-300 open:bg-white open:shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-black text-slate-900 sm:text-base">
                    <span>{faq.question}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 transition-transform group-open:rotate-90">
                      <ChevronRight size={15} />
                    </span>
                  </summary>
                  <div className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* ============================================================
              OFFICIAL CONTACT CARD
          ============================================================ */}
          <div className="mt-10 rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#063B8F]">
                  24/7 Customer Support &amp; Dispatch
                </span>
                <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
                  {BUSINESS_NAME}
                </h2>
                <p className="flex items-start gap-2 text-sm text-slate-700">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />
                  <span>
                    <strong>Korba Head Office:</strong> Bus Stand Road, Korba,
                    Chhattisgarh – 495684 | <strong>Raipur Hub:</strong> Mana
                    Airport &amp; Station Road, Raipur – 492001
                  </span>
                </p>
                <p className="flex items-center gap-2 text-sm text-slate-700">
                  <Phone size={16} className="shrink-0 text-amber-600" />
                  <span>
                    Korba:{" "}
                    <a
                      href={`tel:${KORBA_PHONE_TEL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {KORBA_PHONE_DISPLAY}
                    </a>{" "}
                    | Raipur:{" "}
                    <a
                      href={`tel:${RAIPUR_PHONE_TEL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {RAIPUR_PHONE_DISPLAY}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2 text-sm text-slate-700">
                  <Mail size={16} className="shrink-0 text-amber-600" />
                  <span>
                    Email:{" "}
                    <a
                      href={`mailto:${EMAIL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {EMAIL}
                    </a>
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3">
                <Link
                  href="/refund-policy"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#071A3A] px-6 text-xs font-black uppercase tracking-wider text-amber-400 transition hover:bg-[#063B8F] hover:text-white"
                >
                  Read Refund Policy
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/payment-terms"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-6 text-xs font-black uppercase tracking-wider text-slate-800 transition hover:border-amber-400 hover:bg-amber-50"
                >
                  Read Payment Terms
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            BOTTOM CTA
        ============================================================ */}
        <section className="bg-gradient-to-r from-[#071A3A] to-[#063B8F] text-white">
          <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 lg:py-16">
            <h2 className="text-3xl font-black sm:text-4xl">
              Ready to Book Your Next Cab in Chhattisgarh?
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100 sm:text-base">
              24/7 one-way taxis, Raipur &amp; Jharsuguda airport pickups,
              family tour cabs, and corporate fleet rentals with verified
              drivers.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-8 text-xs font-black uppercase tracking-wider text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#20bd5b]"
              >
                <MessageCircle size={18} />
                WhatsApp Booking
              </a>

              <a
                href={`tel:${KORBA_PHONE_TEL}`}
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-amber-400 px-8 text-xs font-black uppercase tracking-wider text-[#071A3A] shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-300"
              >
                <Phone size={17} />
                Call {KORBA_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function TermsCard({
  title,
  children,
  icon,
}: {
  title: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <article className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm transition hover:border-amber-300/70 hover:shadow-md sm:p-8">
      <div className="mb-4 flex items-center gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
          {icon}
        </div>
        <h2 className="text-xl font-black text-slate-950 sm:text-2xl">
          {title}
        </h2>
      </div>
      <div className="text-sm leading-8 text-slate-600 sm:text-[15px]">
        {children}
      </div>
    </article>
  );
}