// app/refund-policy/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  RotateCcw,
  ShieldCheck,
  CreditCard,
  AlertTriangle,
  Phone,
  Banknote,
  Scale,
  Clock,
  Globe,
  CheckCircle2,
  CalendarClock,
  ChevronRight,
  MessageCircle,
  ArrowRight,
  MapPin,
  Mail,
  FileWarning,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";

/* =========================================================
   SITE & LEGAL CONFIGURATION (NON-WWW CANONICAL SYNCED)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/refund-policy`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const KORBA_PHONE_TEL = "+919893694232";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const RAIPUR_PHONE_TEL = "+919244137353";
const WHATSAPP = "919244137353";
const PRIMARY_EMAIL = "khaturides@gmail.com";
const SUPPORT_EMAIL = "support@khaturidescg.in";
const LAST_UPDATED = "11 December 2026";

/* =========================================================
   METADATA (SEO, AEO & GEO)
========================================================= */

export const metadata: Metadata = {
  title:
    "Cancellation & Refund Policy | Cab Booking Refunds & Credit Notes | Khatu Rides Travels Co.",
  description:
    "Official Cancellation & Refund Policy of Khatu Rides Travels Co. (khaturidescg.in). Review cancellation slabs (>48 hrs, 24-48 hrs, <24 hrs), Razorpay 7-working-day source refunds, 6-month Travel Credit Notes for cash bookings, and Korba/Raipur grievance contacts.",
  keywords: [
    "Khatu Rides Travels Co. refund policy",
    "khaturidescg.in cancellation policy",
    "cab booking cancellation charges Chhattisgarh",
    "Razorpay taxi refund timeline India",
    "one way cab cancellation rules Korba Raipur",
    "travel credit note taxi booking Chhattisgarh",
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
    title: "Cancellation & Refund Policy | Khatu Rides Travels Co.",
    description:
      "Clear cancellation tiers, Razorpay source-account refund timelines, Travel Credit Note rules, and grievance redressal for Khatu Rides Travels Co.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. - Cancellation & Refund Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cancellation & Refund Policy | Khatu Rides Travels Co.",
    description:
      "Official cab cancellation slabs, online refund timelines, and Travel Credit Note guidelines.",
    images: [OG_IMAGE],
  },
};

/* =========================================================
   CANCELLATION TIERS MATRIX & FAQs (AEO READY)
========================================================= */

const cancellationTiers = [
  {
    window: "More than 48 Hours Before Pickup",
    deduction: "20% Administrative & Processing Fee",
    refundOutcome:
      "80% of advance refunded to original source (online) or issued as Travel Credit Note (cash)",
    notes: "Non-refundable state permits already issued are adjusted separately",
  },
  {
    window: "24 to 48 Hours Before Pickup",
    deduction: "50% of Advance Amount Forfeited",
    refundOutcome:
      "50% of advance refunded to original source (online) or issued as Travel Credit Note (cash)",
    notes: "Covers reserved vehicle & chauffeur holding allocation",
  },
  {
    window: "Less than 24 Hours Before Pickup / No-Show",
    deduction: "100% of Advance Amount Forfeited",
    refundOutcome: "No refund or credit note applicable",
    notes: "Applies to late cancellations, passenger no-show, or post-dispatch cancellation",
  },
];

const refundFaqs = [
  {
    question:
      "How many days does it take to receive a Razorpay or online cab booking refund?",
    answer:
      "Once your cancellation request is verified and approved under our cancellation tiers, the net refundable amount (after applicable administrative deductions) is initiated back to your original payment source within 7 working days. Final credit reflection depends on your bank or UPI/card issuer's settlement cycle.",
  },
  {
    question:
      "What are the exact cancellation charges if I cancel my cab booking?",
    answer:
      "If you cancel more than 48 hours before scheduled departure, 20% of the advance is deducted as an administrative/processing fee and 80% is refunded. If you cancel between 24 and 48 hours prior to pickup, 50% of the advance is forfeited. Cancellations within 24 hours of pickup or passenger no-shows result in 100% advance forfeiture.",
  },
  {
    question:
      "Can I get a cash refund if I paid my booking advance in cash?",
    answer:
      "No. Bookings paid in cash are not refunded in physical currency. For eligible cancellations (>48 hours or 24–48 hours prior to pickup), Khatu Rides Travels Co. issues a Travel Credit Note equal to the net refundable value, which you can redeem on any future local, airport, or outstation cab booking within 6 months.",
  },
  {
    question:
      "What happens if my flight at Raipur or Jharsuguda Airport or my train is delayed?",
    answer:
      "Flight or train delays are not treated as cancellations when you notify our dispatch desk (+91 98936 94232 or +91 92441 37353) with your updated arrival schedule before the original pickup time. We reschedule your cab pickup window accordingly.",
  },
  {
    question:
      "What if Khatu Rides Travels Co. cancels a confirmed booking due to an unforeseen breakdown or emergency?",
    answer:
      "In the rare event that we are unable to provide an equivalent replacement cab due to mechanical breakdown, extreme weather, or force majeure, you receive a 100% full refund of your advance payment (or immediate full credit note) with zero administrative deduction.",
  },
  {
    question:
      "Which court has legal jurisdiction over refund or payment disputes?",
    answer:
      "All bookings and refund disputes governed by this policy are subject to the exclusive jurisdiction of the courts in Korba, Chhattisgarh. Customers must first complete our formal grievance redressal process via khaturides@gmail.com before initiating any bank chargeback.",
  },
];

export default function RefundPolicyPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    "Hello Khatu Rides Travels Co., I need assistance with a booking cancellation, reschedule, or refund status."
  )}`;

  // Unified SEO + AEO + GEO Schema (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Cancellation & Refund Policy | Khatu Rides Travels Co.",
        description:
          "Official Cancellation & Refund Policy of Khatu Rides Travels Co. (khaturidescg.in) governing cancellation slabs, Razorpay 7-working-day refunds, 6-month Travel Credit Notes, and grievance redressal.",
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
            name: "Refund Policy",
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
        email: PRIMARY_EMAIL,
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
        mainEntity: refundFaqs.map((faq) => ({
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
              <span className="text-amber-300">Cancellation &amp; Refund Policy</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-2 text-xs font-black uppercase tracking-wider text-amber-300">
              <Scale size={15} />
              Legal Cancellation, Refund &amp; Credit Note Policy
            </div>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Cancellation &amp;
              <span className="block text-amber-400">
                Official Refund Policy
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
              These terms constitute a clear, legally binding agreement
              between the customer and <strong>{BUSINESS_NAME}</strong> (
              <span className="text-amber-300">khaturidescg.in</span>)
              governing cab booking cancellations, Razorpay online refund
              timelines, Travel Credit Notes, and rescheduling across Korba,
              Raipur, Bilaspur, Raigarh, Ambikapur, Jagdalpur, and interstate
              routes.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Clock size={14} className="text-amber-400" />
                Effective Date: {LAST_UPDATED}
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Globe size={14} className="text-amber-400" />
                Canonical URL: khaturidescg.in/refund-policy
              </span>

              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-slate-200">
                <Scale size={14} className="text-emerald-400" />
                Jurisdiction: Korba, Chhattisgarh (India)
              </span>
            </div>
          </div>
        </section>

        {/* ============================================================
            AEO FEATURED SNIPPET: CANCELLATION TIERS SUMMARY TABLE
        ============================================================ */}
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="max-w-3xl">
              <span className="text-[10px] font-black uppercase tracking-[.2em] text-amber-600">
                Cancellation Schedule at a Glance
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Cancellation Tiers &amp; Refund Eligibility
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Refund eligibility depends on how many hours before your
                scheduled pickup time you submit a cancellation request.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                <thead className="bg-[#071A3A] text-xs font-black uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-5 py-4">Cancellation Window</th>
                    <th className="px-5 py-4">Deduction / Forfeiture</th>
                    <th className="px-5 py-4">Refund / Credit Outcome</th>
                    <th className="px-5 py-4">Operational Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {cancellationTiers.map((tier) => (
                    <tr
                      key={tier.window}
                      className="transition-colors hover:bg-amber-50/40"
                    >
                      <td className="px-5 py-4 font-black text-slate-950">
                        {tier.window}
                      </td>
                      <td className="px-5 py-4 font-bold text-amber-700">
                        {tier.deduction}
                      </td>
                      <td className="px-5 py-4 text-slate-700">
                        {tier.refundOutcome}
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-500">
                        {tier.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ============================================================
              DETAILED LEGAL & OPERATIONAL CLAUSES
          ============================================================ */}
          <div className="mt-10 space-y-7">
            <PolicyCard
              icon={<CreditCard size={22} />}
              title="1. Online & Razorpay Refund Protocol (7 Working Days)"
            >
              <p>
                For all advance or full payments processed online via{" "}
                <strong>Razorpay</strong>, UPI, debit/credit card, or net
                banking, approved cancellations are subject to the applicable
                administrative deduction listed in Section 4. Upon verification
                and approval of a cancellation request, the net refundable
                amount is initiated back to the{" "}
                <strong>original payment method (source account)</strong>{" "}
                within <strong>7 working days</strong>. Final credit posting
                timelines may vary slightly depending on your issuing bank or
                payment network.
              </p>
            </PolicyCard>

            <PolicyCard
              icon={<AlertTriangle size={22} />}
              title="2. Administrative & Fleet Blocking Fees"
            >
              <p>
                Once a booking is confirmed, <strong>{BUSINESS_NAME}</strong>{" "}
                locks a commercial vehicle, assigns a verified chauffeur, and
                declines competing trip enquiries for that time slot. Therefore,
                cancellations incur a non-refundable administrative and fleet
                allocation fee calculated strictly on the time remaining prior
                to your scheduled departure. Any interstate commercial road tax
                or airport entry permit already purchased specifically for your
                trip is non-refundable at actuals.
              </p>
            </PolicyCard>

            <PolicyCard
              icon={<Banknote size={22} />}
              title="3. Cash Booking & 6-Month Travel Credit Note Policy"
            >
              <p>
                Bookings where the advance was paid in physical cash are
                non-refundable in currency format. In the event of a valid
                cancellation eligible under our cancellation slabs,{" "}
                <strong>{BUSINESS_NAME}</strong> issues a documented{" "}
                <strong>&ldquo;Travel Credit Note&rdquo;</strong> equivalent to
                the net refundable amount. This Travel Credit Note remains valid
                for <strong>6 months (180 days)</strong> from the date of issue
                and can be redeemed toward any future local, airport transfer,
                one-way drop, or outstation cab booking under the same customer
                account.
              </p>
            </PolicyCard>

            <PolicyCard
              icon={<RotateCcw size={22} />}
              title="4. Cancellation Tiers & Advance Forfeiture Slabs"
            >
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-emerald-600"
                  />
                  <span>
                    <strong>More than 48 Hours Prior to Pickup:</strong>{" "}
                    Eligible for 80% refund (minus a mandatory{" "}
                    <strong>20% administrative/processing fee</strong>).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-amber-600"
                  />
                  <span>
                    <strong>24 to 48 Hours Prior to Pickup:</strong>{" "}
                    <strong>50% of the advance amount</strong> will be
                    forfeited; the remaining 50% is refunded (online) or issued
                    as a Travel Credit Note (cash).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileWarning
                    size={17}
                    className="mt-1 shrink-0 text-rose-600"
                  />
                  <span>
                    <strong>Less than 24 Hours Prior to Pickup / No-Show:</strong>{" "}
                    <strong>100% of the advance amount</strong> will be
                    forfeited. If the passenger is unreachable at the pickup
                    location for more than 45 minutes past scheduled pickup
                    time, the trip is classified as a No-Show.
                  </span>
                </li>
              </ul>
            </PolicyCard>

            <PolicyCard
              icon={<CalendarClock size={22} />}
              title="5. Flight/Train Delays, Rescheduling & Operator Cancellations"
            >
              <ul className="space-y-2.5 text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Verified Flight or Train Delays:</strong> If your
                    flight at Raipur Airport (RPR), Jharsuguda Airport (JRG),
                    or train is delayed and you inform our dispatch desk in
                    advance, we adjust your pickup schedule without treating it
                    as a cancellation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-[#063B8F]"
                  />
                  <span>
                    <strong>Operator-Side Cancellation Guarantee:</strong> If{" "}
                    <strong>{BUSINESS_NAME}</strong> cancels a confirmed trip
                    due to an unforeseen mechanical issue or operational
                    emergency without providing a replacement vehicle, the
                    customer receives a <strong>100% full refund</strong> of
                    the advance paid with zero deductions.
                  </span>
                </li>
              </ul>
            </PolicyCard>

            <PolicyCard
              icon={<ShieldCheck size={22} />}
              title="6. Legal Dispute, Chargebacks & Exclusive Jurisdiction"
            >
              <p>
                By confirming a booking on <strong>khaturidescg.in</strong> or
                via our phone/WhatsApp desks, the customer agrees that{" "}
                <strong>{BUSINESS_NAME}</strong> is not liable for indirect,
                incidental, or consequential losses resulting from trip
                cancellations or delays caused by traffic, weather, or road
                closures. Any legal disputes arising out of or relating to this
                policy shall be subject to the exclusive jurisdiction of the
                competent courts in <strong>Korba, Chhattisgarh</strong>.
                Initiating bank or payment-gateway chargebacks without first
                exhausting our formal refund and grievance process constitutes
                a breach of these booking terms.
              </p>
            </PolicyCard>

            <PolicyCard
              icon={<Phone size={22} />}
              title="7. Formal Cancellation & Grievance Redressal Desk"
            >
              <p>
                To submit a time-stamped cancellation request or escalate a
                refund status query, please contact our official desk with
                your Booking ID, passenger name, travel date, and payment
                reference:
              </p>

              <div className="mt-4 space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-800">
                <p className="font-black text-slate-950">{BUSINESS_NAME}</p>
                <p className="flex items-start gap-2">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />
                  <span>
                    <strong>Head Office:</strong> Bus Stand Road, Korba,
                    Chhattisgarh – 495684 | <strong>Airport Hub:</strong> Mana
                    Airport &amp; Station Road, Raipur – 492001
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={16} className="shrink-0 text-amber-600" />
                  <span>
                    <strong>Support &amp; Refund Email:</strong>{" "}
                    
                    <a
                      href={`mailto:${PRIMARY_EMAIL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {PRIMARY_EMAIL}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} className="shrink-0 text-amber-600" />
                  <span>
                    <strong>Official Dispatch:</strong>{" "}
                    <a
                      href={`tel:${KORBA_PHONE_TEL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {KORBA_PHONE_DISPLAY}
                    </a>{" "}
                    (Korba) |{" "}
                    <a
                      href={`tel:${RAIPUR_PHONE_TEL}`}
                      className="font-bold text-[#063B8F] hover:underline"
                    >
                      {RAIPUR_PHONE_DISPLAY}
                    </a>{" "}
                    (Raipur)
                  </span>
                </p>
              </div>
            </PolicyCard>
          </div>

          {/* ============================================================
              INTERACTIVE FAQ SECTION (AEO & VOICE SEARCH READY)
          ============================================================ */}
          <div className="mt-12 rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="max-w-2xl">
              <span className="text-[10px] font-black uppercase tracking-[.2em] text-amber-600">
                Refund &amp; Cancellation Help
              </span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Quick answers on Razorpay refund timelines, cancellation slabs,
                and 6-month Travel Credit Notes.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              {refundFaqs.map((faq) => (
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
              BOTTOM SUPPORT & POLICY NAVIGATION BANNER
          ============================================================ */}
          <div className="mt-10 rounded-[28px] bg-gradient-to-r from-[#071A3A] via-[#063B8F] to-[#071A3A] p-7 text-white shadow-xl sm:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-amber-300">
                  24/7 Booking Support
                </span>
                <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                  Need to Modify or Reschedule Your Cab?
                </h2>
                <p className="mt-3 text-sm leading-7 text-blue-100">
                  Contact our dispatch team as early as possible to reschedule
                  your pickup time or update your itinerary smoothly.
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
                  WhatsApp Support Desk
                </a>
                <Link
                  href="/payment-terms"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-xs font-black uppercase tracking-wider text-white transition hover:bg-white/20"
                >
                  View Payment Terms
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