// app/payment-terms/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  CreditCard,
  Wallet,
  Receipt,
  ShieldCheck,
  Phone,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Scale,
  FileCheck2,
  Landmark,
  AlertCircle,
  ChevronRight,
  MessageCircle,
  ArrowRight,
  MapPin,
  Mail,
  BadgeIndianRupee,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";

/* =========================================================
   SITE & BILLING CONFIGURATION (NON-WWW CANONICAL SYNCED)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/payment-terms`;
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
    "Payment Terms & Billing Policy | Transparent Cab Fares & GST | Khatu Rides Travels Co.",
  description:
    "Read the official Payment Terms & Billing Policy of Khatu Rides Travels Co. (khaturidescg.in). Clear guidelines on booking advances, one-way cab settlements, tolls, interstate permits, Razorpay/UPI payments, refunds, and GST corporate billing across Korba, Raipur, Bilaspur & Chhattisgarh.",
  keywords: [
    "Khatu Rides Travels Co. payment terms",
    "khaturidescg.in billing policy",
    "one way cab payment rules Chhattisgarh",
    "taxi booking advance and refund policy Korba Raipur",
    "corporate cab GST billing Chhattisgarh",
    "NTPC BALCO SECL cab vendor billing terms",
    "outstation taxi toll state tax rules India",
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
    title: "Payment Terms & Billing Policy | Khatu Rides Travels Co.",
    description:
      "Transparent payment modes, advance rules, toll/permit clarity, refund timelines, and GST invoicing terms for taxi bookings in Chhattisgarh.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. - Payment Terms & Billing Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Payment Terms & Billing Policy | Khatu Rides Travels Co.",
    description:
      "Clear billing rules, UPI/Razorpay modes, and GST corporate terms for Khatu Rides Travels Co.",
    images: [OG_IMAGE],
  },
};

/* =========================================================
   BILLING MATRIX & FAQs (AEO FEATURED SNIPPET READY)
========================================================= */

const billingMatrix = [
  {
    serviceType: "One-Way Intercity Drop",
    advancePolicy: "Nominal token or zero advance (route dependent)",
    balanceSettlement: "Upon pickup or trip completion",
    tollsAndTax: "Disclosed upfront (inclusive or actuals as quoted)",
    gstInvoice: "Available on request",
  },
  {
    serviceType: "Airport & Railway Transfer",
    advancePolicy: "Token advance for early-morning / odd-hour slots",
    balanceSettlement: "At drop point via UPI, Razorpay, or Cash",
    tollsAndTax: "Airport parking & highway tolls clearly itemized",
    gstInvoice: "Available on request",
  },
  {
    serviceType: "Multi-Day Outstation & Tours",
    advancePolicy: "15%–25% booking & fuel/permit working advance",
    balanceSettlement: "Milestone installments or at tour completion",
    tollsAndTax: "Interstate tax, tolls & parking as per quote",
    gstInvoice: "Available on request",
  },
  {
    serviceType: "Corporate, PSU & Monthly Fleet",
    advancePolicy: "As per executed PO / vendor credit agreement",
    balanceSettlement: "15–30 days credit cycle against duty slips",
    tollsAndTax: "Billed with supporting FASTag / toll receipts",
    gstInvoice: "100% GST-compliant tax invoice",
  },
];

const paymentMethods = [
  {
    title: "UPI & QR Instant Pay",
    detail: "Google Pay, PhonePe, Paytm, BHIM & all bank UPI apps",
  },
  {
    title: "Razorpay Payment Gateway",
    detail: "Debit/Credit Cards, Net Banking & instant payment links",
  },
  {
    title: "Bank Transfer (NEFT / RTGS / IMPS)",
    detail: "Direct current-account transfers for corporate & bulk bookings",
  },
  {
    title: "Cash to Assigned Chauffeur",
    detail: "Accepted at pickup/drop with digital WhatsApp/email receipt",
  },
];

const paymentFaqs = [
  {
    question:
      "Do I need to pay the full cab fare in advance when booking with Khatu Rides Travels Co.?",
    answer:
      "No. For most local and one-way intercity routes across Korba, Raipur, Bilaspur, Raigarh, and Ambikapur, only a small confirmation token (or zero advance for regular local pickups) is needed to lock your cab. The remaining balance is settled via UPI, Razorpay, bank transfer, or cash upon boarding or at trip completion.",
  },
  {
    question:
      "Are highway tolls, parking fees, and interstate border taxes included in the quoted fare?",
    answer:
      "Before dispatching your vehicle, our booking desk shares a clear fare breakdown specifying whether your quote is All-Inclusive or Base Fare + Actuals (FASTag tolls, airport/station parking, and interstate commercial tax for Odisha, Jharkhand, MP, UP, Bihar, or Maharashtra). There are no surprise charges at the end of the journey.",
  },
  {
    question:
      "What happens to my advance payment if my flight/train is delayed or I need to reschedule?",
    answer:
      "If your flight at Raipur (RPR) or Jharsuguda (JRG) or train is delayed, we adjust your pickup time at no extra penalty when informed in advance. For rescheduling, your booking token is carried forward to your revised travel date subject to vehicle availability.",
  },
  {
    question:
      "Can corporate clients, hospitals, hotels, and PSU vendors get monthly credit billing with GST invoices?",
    answer:
      "Yes. Registered companies, travel desks, and PSU contractors (such as NTPC, BALCO, SECL, JSPL, and NMDC) can onboard with Khatu Rides Travels Co. for monthly or fortnightly credit billing backed by signed duty slips, FASTag toll proofs, and GST-compliant invoices.",
  },
  {
    question:
      "How does customer ledger adjustment work for repeat travellers or multiple bookings?",
    answer:
      "For repeat retail clients, travel agents, and corporate accounts, we maintain a transparent digital ledger recording every advance, installment, extra-km usage, and final settlement. Any unutilized advance from a modified trip can be adjusted directly against your next booking or refunded to your source account.",
  },
  {
    question:
      "What should I do if I notice a discrepancy in my trip bill or UPI/Razorpay payment?",
    answer:
      "Please report any billing or transaction query within 7 days of trip completion by emailing khaturides@gmail.com or calling +91 98936 94232 / +91 92441 37353 with your booking ID and payment reference number. Our accounts team verifies GPS/odometer logs and resolves valid discrepancies promptly.",
  },
];

export default function PaymentTermsPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    "Hello Khatu Rides Travels Co., I have a query regarding cab fare, payment modes, or GST billing."
  )}`;

  // Unified SEO + AEO + GEO Schema (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Payment Terms & Billing Policy | Khatu Rides Travels Co.",
        description:
          "Official Payment Terms & Billing Policy of Khatu Rides Travels Co. (khaturidescg.in) covering advances, one-way cab settlements, tolls, interstate permits, Razorpay/UPI, refunds, and corporate GST billing.",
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
            name: "Payment Terms",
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
        paymentAccepted: "Cash, UPI, Credit Card, Debit Card, Bank Transfer, Razorpay",
        currenciesAccepted: "INR",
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
        mainEntity: paymentFaqs.map((faq) => ({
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
              <span className="text-amber-300">Payment Terms</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-2 text-xs font-black uppercase tracking-wider text-amber-300">
              <BadgeIndianRupee size={15} />
              Transparent Billing, Advances &amp; GST Policy
            </div>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Payment Terms &amp;
              <span className="block text-amber-400">
                Billing Transparency Policy
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
              At <strong>{BUSINESS_NAME}</strong> (
              <span className="text-amber-300">khaturidescg.in</span>), every
              fare quote is structured for complete clarity—no hidden driver
              allowances, no unexpected return-fare charges on one-way drops,
              and documented digital settlements across Korba, Raipur,
              Bilaspur, Raigarh, Ambikapur, Jagdalpur, and interstate routes.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Clock size={14} className="text-amber-400" />
                Effective Date: {LAST_UPDATED}
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Globe size={14} className="text-amber-400" />
                Official Portal: khaturidescg.in
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Scale size={14} className="text-emerald-400" />
                Currency: INR (₹) • GST Billing Enabled
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================
            AEO FEATURED SNIPPET: AT-A-GLANCE BILLING MATRIX
        ============================================================ */}
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="max-w-3xl">
              <span className="text-[10px] font-black uppercase tracking-[.2em] text-amber-600">
                Quick Reference Guide
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Payment &amp; Settlement Structure by Trip Type
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                How booking advances, balance payments, highway tolls, and GST
                invoices apply across our four core cab categories in
                Chhattisgarh.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                <thead className="bg-[#071A3A] text-xs font-black uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-5 py-4">Service Category</th>
                    <th className="px-5 py-4">Advance Policy</th>
                    <th className="px-5 py-4">Balance Settlement</th>
                    <th className="px-5 py-4">Tolls &amp; Permits</th>
                    <th className="px-5 py-4">GST Invoice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {billingMatrix.map((row) => (
                    <tr
                      key={row.serviceType}
                      className="transition-colors hover:bg-amber-50/40"
                    >
                      <td className="px-5 py-4 font-black text-slate-950">
                        {row.serviceType}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {row.advancePolicy}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {row.balanceSettlement}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {row.tollsAndTax}
                      </td>
                      <td className="px-5 py-4 font-bold text-[#063B8F]">
                        {row.gstInvoice}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ============================================================
              ACCEPTED PAYMENT MODES GRID
          ============================================================ */}
          <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <Landmark size={21} />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-950 sm:text-2xl">
                  Approved Payment Channels
                </h2>
                <p className="text-xs text-slate-500">
                  Pay securely via digital gateways or verified direct channels.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {paymentMethods.map((method) => (
                <div
                  key={method.title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />
                  <div>
                    <p className="text-sm font-black text-slate-900">
                      {method.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {method.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ============================================================
              DETAILED 10-POINT PAYMENT & BILLING TERMS
          ============================================================ */}
          <div className="mt-10 space-y-7">
            <TermsCard
              icon={<Wallet size={22} />}
              title="1. Booking Confirmation & Advance Payment"
            >
              <p>
                To lock vehicle allocation and chauffeur scheduling—especially
                during peak wedding seasons, festivals, early-morning airport
                transfers (Raipur Mana &amp; Jharsuguda JRG), or weekend tours
                to Mainpat and Amarkantak—customers may be requested to pay a
                booking confirmation advance. The exact advance amount is
                communicated upfront on WhatsApp or call and is{" "}
                <strong>100% adjusted against your final trip fare</strong>.
              </p>
            </TermsCard>

            <TermsCard
              icon={<Receipt size={22} />}
              title="2. Outstation Fuel, Toll & Interstate Permit Working Advance"
            >
              <p>
                For multi-day outstation journeys and interstate routes
                (including Odisha, Jharkhand, Madhya Pradesh, Uttar Pradesh,
                Bihar, and Maharashtra), a partial working advance (typically
                15%–25% of the estimated fare) may be requested at trip start to
                cover highway FASTag tolls, state entry commercial taxes, and
                fuel. Every rupee paid is itemized and deducted from your final
                settlement bill.
              </p>
            </TermsCard>

            <TermsCard
              icon={<CreditCard size={22} />}
              title="3. Flexible Milestone & Installment Settlements"
            >
              <p>
                Subject to prior approval from our dispatch desk, customers
                booking multi-day packages or long-distance drops may pay in
                agreed milestone installments (booking token, pickup start,
                mid-journey, and final drop). All partial receipts are
                acknowledged digitally and logged in your trip statement.
              </p>
            </TermsCard>

            <TermsCard
              icon={<Building2 size={22} />}
              title="4. Corporate, PSU & Institutional Credit Billing (GST)"
            >
              <p>
                <strong>{BUSINESS_NAME}</strong> provides dedicated fleet
                attachment and on-call cab billing for corporate houses,
                hospitals, hotels, and PSU contractors (including NTPC
                Jamnipali/Sipat, BALCO, SECL Dipka/Gevra/Kusmunda, JSPL Raigarh,
                and NMDC Nagarnar). Approved corporate accounts receive a{" "}
                <strong>15-to-30-day credit cycle</strong> supported by signed
                duty slips, odometer logs, toll proofs, and GST-compliant tax
                invoices. Delayed corporate settlements beyond the agreed credit
                period may attract standard late-payment charges or temporary
                credit hold.
              </p>
            </TermsCard>

            <TermsCard
              icon={<FileCheck2 size={22} />}
              title="5. Customer Ledger & Multi-Booking Reconciliation"
            >
              <p>
                For repeat individual travellers, travel partners, and corporate
                accounts, we maintain a centralized payment ledger. Where
                multiple trips, rescheduled bookings, or overlapping advances
                exist under the same customer account, credit balances and
                pending dues may be reconciled and adjusted transparently
                against current or subsequent trip invoices with prior
                intimation.
              </p>
            </TermsCard>

            <TermsCard
              icon={<Scale size={22} />}
              title="6. Extra Kilometers, Waiting Time & Night Halt Clarity"
            >
              <p>
                One-way drop fares are fixed point-to-point for the agreed
                pickup and drop addresses. For round-trip and hourly/local
                packages, any additional kilometers beyond the contracted slab,
                extended waiting hours requested by the passenger, or overnight
                chauffeur halt charges (if not already included in an
                all-inclusive package) are billed strictly at the pre-agreed
                per-km / per-hour rate shared before booking confirmation.
              </p>
            </TermsCard>

            <TermsCard
              icon={<AlertCircle size={22} />}
              title="7. Cancellation, Rescheduling & Advance Refund Rules"
            >
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Free Rescheduling:</strong> One-time date or time
                    rescheduling informed at least 6 hours before pickup (or
                    immediately upon confirmed flight/train delay) carries zero
                    rescheduling fee, subject to cab availability.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Advance Cancellation:</strong> Cancellations made
                    more than 12 hours prior to scheduled pickup qualify for a
                    full refund of your booking advance (minus any non-refundable
                    interstate permit already purchased on your behalf),
                    processed within 3–5 working days to the original payment
                    source.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Last-Minute Cancellation / No-Show:</strong> If a
                    cab is cancelled after vehicle dispatch or within 3 hours of
                    pickup, only actual dead-mileage / dispatch fuel costs are
                    deducted from the token advance.
                  </span>
                </li>
              </ul>
            </TermsCard>

            <TermsCard
              icon={<ShieldCheck size={22} />}
              title="8. Outstanding Balances & Account Suspension"
            >
              <p>
                All undisputed trip balances are payable in full upon completion
                of the journey or within the approved corporate credit window.{" "}
                <strong>{BUSINESS_NAME}</strong> reserves the right to pause new
                cab dispatches or credit privileges until overdue balances are
                cleared.
              </p>
            </TermsCard>

            <TermsCard
              icon={<Receipt size={22} />}
              title="9. Billing Queries & 7-Day Dispute Resolution Window"
            >
              <p>
                If you notice any calculation discrepancy in distance, toll
                receipts, or digital payment confirmation, please notify our
                billing desk within <strong>7 calendar days</strong> of trip
                completion along with your booking ID and UTR / Razorpay
                transaction reference. Every query is audited against GPS/trip
                sheets and resolved within 48 business hours.
              </p>
            </TermsCard>

            <TermsCard
              icon={<Phone size={22} />}
              title="10. Billing & Accounts Helpdesk Contact"
            >
              <p>
                For fare quotations, GST invoice requests, corporate vendor
                onboarding, or payment verification, reach our accounts and
                dispatch desks directly:
              </p>

              <div className="mt-4 space-y-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-5 text-sm text-slate-800">
                <p className="font-black text-slate-950">{BUSINESS_NAME}</p>
                <p className="flex items-start gap-2">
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
                <p className="flex items-center gap-2">
                  <Phone size={16} className="shrink-0 text-amber-600" />
                  <span>
                    Korba Billing/Dispatch:{" "}
                    <a
                      href={`tel:${KORBA_PHONE_TEL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {KORBA_PHONE_DISPLAY}
                    </a>{" "}
                    | Raipur Hub:{" "}
                    <a
                      href={`tel:${RAIPUR_PHONE_TEL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {RAIPUR_PHONE_DISPLAY}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={16} className="shrink-0 text-amber-600" />
                  <span>
                    Accounts &amp; GST Email:{" "}
                    <a
                      href={`mailto:${EMAIL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {EMAIL}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Globe size={16} className="shrink-0 text-amber-600" />
                  <span>
                    Website:{" "}
                    <Link
                      href="/"
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      https://khaturidescg.in
                    </Link>
                  </span>
                </p>
              </div>
            </TermsCard>
          </div>

          {/* ============================================================
              INTERACTIVE FAQ SECTION (AEO & VOICE SEARCH READY)
          ============================================================ */}
          <div className="mt-12 rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="max-w-2xl">
              <span className="text-[10px] font-black uppercase tracking-[.2em] text-amber-600">
                Payment &amp; Billing Help
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Everything you need to know about cab advances, tolls, refunds,
                and corporate GST billing.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              {paymentFaqs.map((faq) => (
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
              IMPORTANT BILLING NOTICE BANNER
          ============================================================ */}
          <div className="mt-10 rounded-[28px] bg-gradient-to-r from-[#071A3A] via-[#063B8F] to-[#071A3A] p-7 text-white shadow-xl sm:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-amber-300">
                  Official Billing Advisory
                </span>
                <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                  Always Request a Written WhatsApp or Email Fare Quote
                </h2>
                <p className="mt-3 text-sm leading-7 text-blue-100">
                  For complete peace of mind, ensure your fare breakup (base
                  fare, toll/parking inclusion, and advance receipt) is
                  confirmed via official WhatsApp or email from{" "}
                  <strong>{BUSINESS_NAME}</strong> before your trip begins.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-xs font-black uppercase tracking-wider text-white shadow-md transition hover:bg-[#20bd5b]"
                >
                  <MessageCircle size={16} />
                  Confirm Fare on WhatsApp
                </a>
                <Link
                  href="/privacy-policy"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-xs font-black uppercase tracking-wider text-white transition hover:bg-white/20"
                >
                  Read Privacy Policy
                  <ArrowRight size={14} />
                </Link>
              </div>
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