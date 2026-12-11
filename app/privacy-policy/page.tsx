// app/privacy-policy/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Database,
  Phone,
  Globe,
  CheckCircle2,
  FileText,
  Scale,
  Clock,
  Mail,
  MapPin,
  ChevronRight,
  MessageCircle,
  ArrowRight,
  Building2,
  UserCheck,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";

/* =========================================================
   SITE & LEGAL CONFIGURATION (NON-WWW CANONICAL SYNCED)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/privacy-policy`;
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
    "Privacy Policy | Data Protection & Customer Privacy | Khatu Rides Travels Co.",
  description:
    "Read the official Privacy Policy of Khatu Rides Travels Co. (khaturidescg.in). Learn how we collect, protect, and process customer booking data, payments, WhatsApp communications, and analytics under Indian IT & DPDP Act 2023 guidelines across Korba, Raipur, Bilaspur & Chhattisgarh.",
  keywords: [
    "Khatu Rides Travels Co. privacy policy",
    "khaturidescg.in privacy policy",
    "taxi booking data privacy Chhattisgarh",
    "cab booking customer data protection India",
    "DPDP Act 2023 compliant travel agency Chhattisgarh",
    "Khatu Rides Korba Raipur contact details",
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
    title: "Privacy Policy | Khatu Rides Travels Co. (khaturidescg.in)",
    description:
      "Transparent privacy, data security, payment protection, and customer rights policy for taxi and outstation cab bookings across Chhattisgarh.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. - Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Khatu Rides Travels Co.",
    description:
      "How Khatu Rides Travels Co. safeguards your personal, booking, and payment details across Chhattisgarh.",
    images: [OG_IMAGE],
  },
};

/* =========================================================
   POLICY DATA & FAQs
========================================================= */

const collectedData = [
  {
    label: "Full Name & Contact Number",
    purpose: "Booking confirmation, driver coordination & trip alerts",
  },
  {
    label: "Pickup & Drop Addresses",
    purpose: "Exact doorstep, railway station, or airport terminal dispatch",
  },
  {
    label: "Travel Date, Time & Flight/Train Info",
    purpose: "On-time scheduling & arrival delay tracking",
  },
  {
    label: "Passenger Count & Vehicle Preference",
    purpose: "Assigning suitable Sedan, MUV, or SUV capacity",
  },
  {
    label: "Payment & GST Billing Records",
    purpose: "Fare settlement, UPI/Razorpay verification & GST invoices",
  },
  {
    label: "WhatsApp, Call & Form Enquiries",
    purpose: "Fare quotations, itinerary updates & customer support",
  },
  {
    label: "Corporate / PSU Duty Slips",
    purpose: "Authorized vendor billing for corporate & plant travel",
  },
  {
    label: "Device & Analytics Telemetry",
    purpose: "Website speed, fare calculator accuracy & security logs",
  },
];

const policyFaqs = [
  {
    question:
      "Does Khatu Rides Travels Co. sell or rent customer phone numbers or travel details?",
    answer:
      "No. Khatu Rides Travels Co. never sells, rents, or trades your personal information, mobile number, or travel itinerary to third-party telemarketers or data brokers. Your contact details are shared strictly with your assigned commercial chauffeur and dispatch coordinator for trip execution.",
  },
  {
    question:
      "How is my online payment and UPI / Razorpay transaction data protected?",
    answer:
      "Online payments initiated via Razorpay, UPI, or bank transfer are processed through encrypted, PCI-DSS compliant payment channels. We do not store your debit/credit card CVV, net-banking passwords, or UPI PIN on our servers—we retain only transaction reference IDs and invoice records for accounting and GST compliance.",
  },
  {
    question:
      "Why do you collect flight numbers or railway train details for airport and station pickups?",
    answer:
      "For pickups at Swami Vivekananda Airport (Raipur), Veer Surendra Sai Airport (Jharsuguda), Bilaspur Airport, or railway stations, flight/train details allow our dispatch team to monitor arrival delays and schedule your cab without unnecessary waiting charges.",
  },
  {
    question:
      "How can I request correction or deletion of my personal booking data?",
    answer:
      "Under Indian data protection principles (DPDP Act, 2023), you can request access, correction, or deletion of non-statutory personal records by emailing khaturides@gmail.com or calling +91 98936 94232 / +91 92441 37353. Statutory tax and GST invoices are retained only as required under Indian tax laws.",
  },
  {
    question:
      "Does khaturidescg.in use cookies or Google Analytics?",
    answer:
      "Yes. Our website uses essential functional cookies along with privacy-configured Google Analytics 4 (with IP anonymization) and Google Ads conversion measurement to understand popular routes and improve booking speed. You can control or clear cookies anytime through your browser settings.",
  },
];

export default function PrivacyPolicyPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    "Hello Khatu Rides Travels Co., I have a query regarding my booking / privacy policy."
  )}`;

  // Unified SEO + AEO + GEO Schema (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Privacy Policy | Khatu Rides Travels Co.",
        description:
          "Official Privacy Policy of Khatu Rides Travels Co. (khaturidescg.in) explaining data collection, payment security, DPDP Act 2023 compliance, and customer privacy rights.",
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
            name: "Privacy Policy",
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
        mainEntity: policyFaqs.map((faq) => ({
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
              <span className="text-amber-300">Privacy Policy</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-2 text-xs font-black uppercase tracking-wider text-amber-300">
              <ShieldCheck size={15} />
              Legal, Data Protection &amp; DPDP Compliance
            </div>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Privacy Policy &amp;
              <span className="block text-amber-400">
                Customer Data Protection
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
              At <strong>{BUSINESS_NAME}</strong> (
              <span className="text-amber-300">khaturidescg.in</span>), customer
              trust and data confidentiality are foundational to every journey.
              This Privacy Policy explains how we collect, use, store, and
              safeguard your information when you book one-way cabs, airport
              transfers, outstation taxis, or corporate rentals across
              Chhattisgarh and neighbouring states.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Clock size={14} className="text-amber-400" />
                Last Updated: {LAST_UPDATED}
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Globe size={14} className="text-amber-400" />
                Canonical Domain: khaturidescg.in
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Scale size={14} className="text-emerald-400" />
                Jurisdiction: Korba &amp; Raipur, Chhattisgarh (India)
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================
            CORE PRIVACY PROMISE BANNER
        ============================================================ */}
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-[28px] bg-gradient-to-r from-[#071A3A] via-[#063B8F] to-[#071A3A] p-7 text-white shadow-xl sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-amber-300">
                  Zero Data Selling Guarantee
                </span>
                <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                  Our Commitment to Your Privacy
                </h2>
                <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                  We never sell, rent, or monetize customer mobile numbers,
                  pickup addresses, or travel histories. Your information is
                  processed strictly for verified cab dispatch, driver
                  coordination, transparent billing, and customer support.
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  Data Fiduciary
                </p>
                <p className="mt-1 text-base font-black">{BUSINESS_NAME}</p>
                <p className="mt-1 text-xs text-slate-200">
                  Bus Stand Road, Korba (C.G.)
                </p>
                <p className="mt-0.5 text-xs text-slate-200">
                  Mana Airport Hub, Raipur (C.G.)
                </p>
              </div>
            </div>
          </div>

          {/* ============================================================
              MAIN LEGAL SECTIONS
          ============================================================ */}
          <div className="mt-10 space-y-7">
            {/* 1. Legal Basis & Scope */}
            <PolicyCard
              icon={<Scale size={22} />}
              title="1. Legal Foundation & Scope (DPDP Act 2023 & IT Act 2000)"
            >
              <p>
                This Privacy Policy is published in accordance with applicable
                Indian data protection and electronic commerce laws, including
                the{" "}
                <strong>
                  Digital Personal Data Protection Act, 2023 (DPDP Act)
                </strong>{" "}
                and the{" "}
                <strong>Information Technology Act, 2000</strong> (read with
                the SPDI Rules). It applies to all visitors, passengers,
                corporate clients, and travel partners interacting with{" "}
                <strong>https://khaturidescg.in</strong>, our live fare
                calculator, WhatsApp booking desk, and telephone dispatch
                channels across Chhattisgarh, Odisha, Jharkhand, Madhya
                Pradesh, Uttar Pradesh, Bihar, and Maharashtra.
              </p>
            </PolicyCard>

            {/* 2. Information We Collect */}
            <div className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  <Database size={22} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-950 sm:text-2xl">
                    2. Personal &amp; Booking Information We Collect
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Collected only when you request a fare quote, book a cab,
                    or contact our support team.
                  </p>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {collectedData.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-emerald-600"
                      size={18}
                    />
                    <div>
                      <p className="text-sm font-black text-slate-900">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        {item.purpose}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Lawful Purpose of Processing */}
            <PolicyCard
              icon={<Globe size={22} />}
              title="3. How We Use Your Information (Purpose Limitation)"
            >
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Cab Dispatch &amp; Chauffeur Coordination:</strong>{" "}
                    Assigning verified commercial drivers and sharing pickup
                    coordinates, passenger contact numbers, and drop timings.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Airport &amp; Railway Station Tracking:</strong>{" "}
                    Monitoring flight or train arrival schedules for Raipur
                    Airport (RPR), Jharsuguda Airport (JRG), Bilaspur, and
                    major junctions.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Invoicing, GST &amp; Corporate Compliance:</strong>{" "}
                    Generating trip receipts, corporate duty slips, and GST
                    invoices for NTPC, BALCO, SECL, JSPL, NMDC, and private
                    clients.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Safety, Dispute Resolution &amp; Support:</strong>{" "}
                    Resolving lost-and-found queries, route adjustments, or
                    billing clarifications.
                  </span>
                </li>
              </ul>
            </PolicyCard>

            {/* 4. Payment Information & Gateway Security */}
            <PolicyCard
              icon={<Lock size={22} />}
              title="4. Payment Processing, Razorpay & UPI Security"
            >
              <p>
                When you pay an advance token or trip fare online via{" "}
                <strong>Razorpay</strong>, UPI, or bank transfer, your
                financial credentials are handled directly by regulated,
                PCI-DSS compliant payment gateways.{" "}
                <strong>{BUSINESS_NAME}</strong> never accesses or stores your
                card numbers, CVV, or banking passwords. We maintain only
                payment confirmation IDs, transaction timestamps, and invoice
                ledgers for accounting and statutory tax audits.
              </p>
            </PolicyCard>

            {/* 5. Controlled Data Sharing */}
            <PolicyCard
              icon={<Building2 size={22} />}
              title="5. Limited Disclosure & Third-Party Service Providers"
            >
              <p>
                We share customer information strictly on a need-to-know basis
                with:
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  • <strong>Assigned Commercial Drivers &amp; Fleet Partners:</strong>{" "}
                  Only your name, pickup/drop location, and mobile number
                  required to complete your scheduled ride.
                </li>
                <li>
                  • <strong>Payment &amp; Cloud Infrastructure Providers:</strong>{" "}
                  Secure hosting (Vercel), database/email relay services, and
                  Razorpay for booking notifications and settlements.
                </li>
                <li>
                  • <strong>Statutory &amp; Law Enforcement Authorities:</strong>{" "}
                  Only when legally mandated under Indian motor vehicle, tax,
                  or law-enforcement regulations.
                </li>
              </ul>
            </PolicyCard>

            {/* 6. Cookies, Google Analytics & Conversion Measurement */}
            <PolicyCard
              icon={<FileText size={22} />}
              title="6. Cookies, Google Analytics 4 & Advertising Measurement"
            >
              <p>
                Our website uses essential cookies to keep the route fare
                calculator responsive, alongside{" "}
                <strong>Google Analytics 4 (with IP anonymization)</strong> and{" "}
                <strong>Google Ads conversion tracking</strong> to measure
                call/WhatsApp lead performance and improve page speed across
                mobile networks in Chhattisgarh. You may disable or clear
                browser cookies at any time without blocking access to our
                phone or WhatsApp booking numbers.
              </p>
            </PolicyCard>

            {/* 7. WhatsApp & Direct Communication Consent */}
            <PolicyCard
              icon={<Phone size={22} />}
              title="7. WhatsApp, Call & SMS Communication Consent"
            >
              <p>
                When you submit a fare enquiry on{" "}
                <strong>khaturidescg.in</strong>, initiate a WhatsApp chat, or
                call our Korba (<strong>{KORBA_PHONE_DISPLAY}</strong>) or
                Raipur (<strong>{RAIPUR_PHONE_DISPLAY}</strong>) dispatch
                desks, you consent to receive transactional trip quotations,
                driver/vehicle details, live location coordination, and
                post-trip invoice or feedback messages.
              </p>
            </PolicyCard>

            {/* 8. Data Retention & Customer Rights */}
            <PolicyCard
              icon={<UserCheck size={22} />}
              title="8. Data Retention & Your Rights Under Indian Law"
            >
              <p>
                Active trip records are retained only for operational support,
                customer service history, and mandatory GST/income-tax record
                keeping under Indian law. As a customer, you have the right to:
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  • <strong>Access &amp; Correction:</strong> Request a copy of
                  your booking details or update inaccurate contact/GST
                  information.
                </li>
                <li>
                  • <strong>Consent Withdrawal &amp; Erasure:</strong> Request
                  deletion of non-mandatory contact records once active trips
                  and statutory billing obligations are concluded.
                </li>
              </ul>
            </PolicyCard>
          </div>

          {/* ============================================================
              EASY-TO-READ FAQ SECTION (AEO & VOICE SEARCH READY)
          ============================================================ */}
          <div className="mt-14 rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="max-w-2xl">
              <span className="text-[10px] font-black uppercase tracking-[.2em] text-amber-600">
                Quick Privacy Answers
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Clear answers about how your booking details, phone number, and
                online payments are protected.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              {policyFaqs.map((faq) => (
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
              GRIEVANCE & CONTACT OFFICER CARD
          ============================================================ */}
          <div className="mt-10 rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#063B8F]">
                  Data Protection &amp; Grievance Contact
                </span>
                <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
                  {BUSINESS_NAME}
                </h2>

                <div className="space-y-2 text-sm text-slate-700">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-amber-600"
                    />
                    <span>
                      <strong>Head Office:</strong> Bus Stand Road, Korba,
                      Chhattisgarh – 495684 | <strong>Airport Hub:</strong>{" "}
                      Mana Airport &amp; Station Road, Raipur – 492001
                    </span>
                  </p>

                  <p className="flex items-center gap-2.5">
                    <Phone size={17} className="shrink-0 text-amber-600" />
                    <span>
                      Korba Desk:{" "}
                      <a
                        href={`tel:${KORBA_PHONE_TEL}`}
                        className="font-bold text-[#063B8F] hover:underline"
                      >
                        {KORBA_PHONE_DISPLAY}
                      </a>{" "}
                      | Raipur Desk:{" "}
                      <a
                        href={`tel:${RAIPUR_PHONE_TEL}`}
                        className="font-bold text-[#063B8F] hover:underline"
                      >
                        {RAIPUR_PHONE_DISPLAY}
                      </a>
                    </span>
                  </p>

                  <p className="flex items-center gap-2.5">
                    <Mail size={17} className="shrink-0 text-amber-600" />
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

                  <p className="flex items-center gap-2.5">
                    <Globe size={17} className="shrink-0 text-amber-600" />
                    <span>
                      Official Website:{" "}
                      <Link
                        href="/"
                        className="font-bold text-[#063B8F] hover:underline"
                      >
                        https://khaturidescg.in
                      </Link>
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-3">
                <a
                  href={`mailto:${EMAIL}?subject=Privacy%20%26%20Data%20Request%20-%20Khatu%20Rides`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#071A3A] px-6 text-xs font-black uppercase tracking-wider text-amber-400 transition hover:bg-[#063B8F] hover:text-white"
                >
                  <Mail size={15} />
                  Email Privacy Desk
                </a>
                <Link
                  href="/fleet"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-6 text-xs font-black uppercase tracking-wider text-slate-800 transition hover:border-amber-400 hover:bg-amber-50"
                >
                  Explore Cab Fleet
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
              Book a Safe, Verified Cab in Chhattisgarh
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm text-blue-100 sm:text-base">
              24/7 one-way taxis, Raipur &amp; Jharsuguda airport transfers,
              outstation family cabs, and GST-billed corporate rentals.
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

function PolicyCard({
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