// app/puri-to-raipur-cab/page.tsx
"use client";

import React, { useState, useEffect, useMemo } from "react";
import Script from "next/script";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  ChevronRight,
  Plus,
  Sparkles,
  ShieldCheck,
  Route,
  Plane,
  TrainFront,
  Star,
} from "lucide-react";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/Footer";
import TrackedWhatsAppButton from "@/components/TrackedWhatsAppButton";
import TrackedCallButton from "@/components/TrackedCallButton";
import FareCalculator from "@/components/FareCalculator";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import {
  VEHICLES,
  calculateFare,
  type BookingType,
  type VehicleType,
  type ServiceType,
} from "@/lib/fareCalculator"; // <-- Yahan apni central fare engine file ka exact path rakhein

// Firebase initialization
import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  Firestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let db: Firestore | null = null;
if (typeof window !== "undefined") {
  try {
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
  } catch (error) {
    console.error("Firebase initialization failed:", error);
  }
}

/* =========================================================
   SITE & CONTACT CONFIGURATION (NON-WWW CANONICAL SYNCED)
========================================================= */

const SITE_URL = "https://khaturidescg.in";
const PAGE_URL = `${SITE_URL}/puri-to-raipur-cab`;
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const RAIPUR_PHONE = "9244137353";
const RAIPUR_PHONE_DISPLAY = "+91 92441 37353";
const KORBA_PHONE = "9893694232";
const KORBA_PHONE_DISPLAY = "+91 98936 94232";
const WHATSAPP = "919244137353";
const OG_IMAGE = `${SITE_URL}/hero/main%20image.png`;

type FareOption = {
  id: string;
  vehicleType: VehicleType;
  vehicleLabel: string;
  vehicleImage: string;
  finalFare: number;
  strikeFare?: number;
  fareText: string;
  billedDistance: number;
  durationMinutes: number;
  allowedKmsLimit?: number;
  discountPercent?: number;
};

type PopupData = {
  fareOptions: FareOption[];
  pickup: string;
  drop: string;
  bookingType: BookingType;
  serviceType: ServiceType;
  pickupDate: string;
  pickupTime: string;
  returnDate?: string;
  returnTime?: string;
};

type SuccessReceipt = {
  invoiceId: string;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  vehicle: string;
  amount: number;
  paymentMode: "50% ADVANCE" | "FULL PAYMENT";
};

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 3.25C9.04 3.25 3.4 8.89 3.4 15.85c0 2.22.58 4.31 1.69 6.14L3.25 28.75l6.94-1.8a12.5 12.5 0 0 0 5.81 1.43h.01c6.95 0 12.59-5.64 12.59-12.6C28.6 8.89 22.96 3.25 16 3.25Z"
        fill="currentColor"
      />
      <path
        d="M11.05 9.85c.25-.28.53-.3.77-.3.2 0 .42 0 .61.01.2.01.46-.08.72.47.26.56.9 2.19.98 2.35.08.16.13.35.02.56-.1.2-.15.35-.3.54-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.07 1.3 2.37 1.45.3.15.48.13.66-.08.18-.2.76-.89.96-1.2.2-.31.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.23.57.36.08.13.08.77-.18 1.5-.25.72-1.47 1.38-2.03 1.46-.52.08-1.18.12-1.9-.12-.44-.15-1-.32-1.72-.64-3.03-1.3-5-4.33-5.15-4.53-.15-.2-1.23-1.64-1.23-3.13 0-1.48.77-2.2 1.05-2.5Z"
        fill="white"
      />
    </svg>
  );
}

// PURI LANDMARKS CAROUSEL DATA
const PURI_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1604085572451-d68a0d0a5223?auto=format&fit=crop&w=1200&q=80",
    title: "Shree Jagannath Temple, Puri",
    desc: "Begin your return journey from the holy abode of Lord Jagannath with punctual doorstep pickup in Puri.",
  },
  {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    title: "Puri Golden Beach & Marine Drive",
    desc: "Hassle-free hotel and resort pickup along Puri Marine Drive & Chakratirtha Road towards Chhattisgarh.",
  },
  {
    url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
    title: "Bhubaneswar, Sambalpur & NH-53 Corridor",
    desc: "Smooth highway transit via Bhubaneswar, Angul, Sambalpur, Bargarh & Mahasamund directly to Raipur.",
  },
  {
    url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    title: "Puri Railway Station & Konark Circuit",
    desc: "Direct pickups from Puri Station, Konark Sun Temple, or Bhubaneswar Airport (BBI) to Chhattisgarh.",
  },
];

// RAW ROUTE SPECS FOR CENTRAL FARE ENGINE COMPUTATION
const RAW_CG_ROUTES = [
  {
    name: "Puri to Raipur One-Way Cab",
    origin: "Puri",
    destination: "Raipur",
    km: 580,
    time: "11 - 12 Hours",
    href: "/cabs/raipur",
    highway: "via Bhubaneswar, Sambalpur & NH-53",
  },
  {
    name: "Puri to Bilaspur Cab",
    origin: "Puri",
    destination: "Bilaspur",
    km: 690,
    time: "13 - 14 Hours",
    href: "/cabs/bilaspur",
    highway: "via Sambalpur, Jharsuguda & Raigarh",
  },
  {
    name: "Puri to Korba Cab",
    origin: "Puri",
    destination: "Korba",
    km: 630,
    time: "12.5 - 13.5 Hours",
    href: "/cabs/korba",
    highway: "via Sambalpur, Jharsuguda & Kharsia",
  },
  {
    name: "Puri to Durg & Bhilai Cab",
    origin: "Puri",
    destination: "Bhilai",
    km: 620,
    time: "12 - 13 Hours",
    href: "/cabs/durg-bhilai",
    highway: "via Mahasamund, Raipur & NH-53",
  },
  {
    name: "Puri to Raigarh Cab",
    origin: "Puri",
    destination: "Raigarh",
    km: 490,
    time: "9.5 - 10.5 Hours",
    href: "/cabs/raigarh",
    highway: "via Angul, Sambalpur & Jharsuguda",
  },
  {
    name: "Puri to Ambikapur Cab",
    origin: "Puri",
    destination: "Ambikapur",
    km: 745,
    time: "14 - 15 Hours",
    href: "/cabs/ambikapur",
    highway: "via Jharsuguda, Raigarh & Pathalgaon",
  },
];

const FAQS = [
  {
    q: "How much time and distance does a taxi take from Puri to Raipur?",
    a: "The road distance from Puri (Odisha) to Raipur (Chhattisgarh) is approx. 580 km via Bhubaneswar, Angul, Sambalpur, Bargarh, and Mahasamund (NH-53), taking around 11 to 12 hours by AC cab with comfortable rest stops.",
  },
  {
    q: "Are Odisha–Chhattisgarh interstate permits and highway tolls included?",
    a: "Yes! All our commercial sedans and SUVs carry valid Odisha–Chhattisgarh interstate permits. We provide transparent fare quotes with zero hidden charges.",
  },
  {
    q: "Can I book a direct cab from Puri to Korba, Bilaspur, Raigarh, or Bhilai?",
    a: "Yes. Besides Raipur and Swami Vivekananda Airport (Mana), we operate direct one-way and round-trip cabs from Puri & Bhubaneswar to Raigarh (~490 km), Korba (~630 km), Bilaspur (~690 km), Durg, and Bhilai (~620 km).",
  },
  {
    q: "Can I book online with 50% advance or get instant confirmation on WhatsApp?",
    a: "Yes! Use the live Fare Calculator above to check exact sedan, Ertiga, and Innova Crysta fares, then either book instantly on WhatsApp or pay 50% advance online via Razorpay with instant receipt generation.",
  },
  {
    q: "Do you also provide Raipur to Puri Jagannath Dham tour packages?",
    a: "Yes! Round-trip and multi-day Puri–Konark–Bhubaneswar–Chilika pilgrimage cab packages are available starting from Raipur, Korba, Bilaspur, Durg-Bhilai, and Raigarh.",
  },
];

export default function PuriToRaipurTaxiPage() {
  const [popupData, setPopupData] = useState<PopupData | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [successReceipt, setSuccessReceipt] = useState<SuccessReceipt | null>(null);
  const [paymentLoadingId, setPaymentLoadingId] = useState<string | null>(null);
  const [selectedVehicleType, setSelectedVehicleType] = useState<VehicleType>("sedan");
  const [paymentSplitMode, setPaymentSplitMode] = useState<Record<string, "full" | "half">>({});

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [showUserForm, setShowUserForm] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const computedRoutes = useMemo(() => {
    return RAW_CG_ROUTES.map((route) => {
      const sedanFare = calculateFare({
        distance: route.km,
        vehicleType: "sedan",
        bookingType: "oneway",
        pickup: route.origin,
        drop: route.destination,
      }).finalFare;

      const crystaFare = calculateFare({
        distance: route.km,
        vehicleType: "crysta",
        bookingType: "oneway",
        pickup: route.origin,
        drop: route.destination,
      }).finalFare;

      return {
        ...route,
        distance: `~${route.km} KM`,
        startPrice: formatINR(sedanFare),
        sedanFare,
        crystaFare,
      };
    });
  }, []);

  const minRouteFare = useMemo(
    () => Math.min(...computedRoutes.map((r) => r.sedanFare)),
    [computedRoutes]
  );
  const maxRouteFare = useMemo(
    () => Math.max(...computedRoutes.map((r) => r.crystaFare)),
    [computedRoutes]
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % PURI_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const convertToIndianDate = (dateString: string) => {
    if (!dateString) return "--/--/----";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  const formatTimeToAMPM = (timeString: string) => {
    if (!timeString) return "--:-- --";
    let [hours, minutes] = timeString.split(":").map(Number);
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${ampm}`;
  };

  const getDynamicKmsLimitDisplay = (opt: FareOption): number => {
    if (
      !popupData ||
      popupData.bookingType !== "roundtrip" ||
      !popupData.returnDate ||
      !popupData.returnTime
    ) {
      return opt.billedDistance;
    }
    try {
      const start = new Date(`${popupData.pickupDate}T${popupData.pickupTime}`);
      const end = new Date(`${popupData.returnDate}T${popupData.returnTime}`);
      const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      const days = Math.max(1, Math.ceil(hours / 24));
      const calculatedLimit = days * 250;
      return calculatedLimit > opt.billedDistance ? calculatedLimit : opt.billedDistance;
    } catch {
      return opt.billedDistance;
    }
  };

  const handleOnlinePaymentCheckout = async (option: FareOption) => {
    if (!popupData) return;
    if (!customerName.trim() || !customerPhone.trim() || customerPhone.length < 10) {
      alert("⚠️ Kripya sahi Naam aur 10-digit Mobile Number darj karein!");
      return;
    }

    setPaymentLoadingId(option.id);
    const mode = paymentSplitMode[option.id] || "full";
    const totalFareValue = option.finalFare;
    const processAmount = mode === "half" ? Math.round(totalFareValue / 2) : totalFareValue;

    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: processAmount,
          pickup: popupData.pickup,
          drop: popupData.drop,
          vehicleLabel: option.vehicleLabel,
        }),
      });
      const orderData = await res.json();
      if (!res.ok) throw new Error(orderData.error || "Order generation error");

      const paymentObject = new (
        window as unknown as {
          Razorpay: new (opts: unknown) => { open: () => void };
        }
      ).Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: orderData.amount,
        currency: "INR",
        name: BUSINESS_NAME,
        description: `${option.vehicleLabel} Route Allocation`,
        order_id: orderData.orderId,
        prefill: { name: customerName, contact: customerPhone },
        theme: { color: "#ea580c" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/verify-booking", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              pickup: popupData.pickup,
              drop: popupData.drop,
              bookingType: popupData.bookingType,
              pickupDate: popupData.pickupDate,
              pickupTime: popupData.pickupTime,
              vehicleLabel: option.vehicleLabel,
              amount: processAmount,
            }),
          });
          const verifyData = await verifyRes.json();

          if (verifyRes.ok && verifyData.success) {
            const finalInvoiceId =
              verifyData.invoiceId ||
              `KR-${Math.floor(100000 + Math.random() * 900000)}`;

            if (db) {
              await addDoc(collection(db, "bookings"), {
                invoiceId: finalInvoiceId,
                customerName,
                customerPhone,
                pickup: popupData.pickup,
                drop: popupData.drop,
                bookingType: popupData.bookingType,
                serviceType: popupData.serviceType,
                pickupDate: popupData.pickupDate,
                pickupTime: popupData.pickupTime,
                returnDate: popupData.returnDate || null,
                vehicleLabel: option.vehicleLabel,
                amountPaid: processAmount,
                paymentMode: mode === "half" ? "50% ADVANCE" : "FULL PAYMENT",
                razorpayPaymentId: response.razorpay_payment_id,
                createdAt: serverTimestamp(),
              });
            }

            setShowPopup(false);
            setShowUserForm(false);
            setSuccessReceipt({
              invoiceId: finalInvoiceId,
              pickup: popupData.pickup,
              drop: popupData.drop,
              date: convertToIndianDate(popupData.pickupDate),
              time: formatTimeToAMPM(popupData.pickupTime),
              vehicle: option.vehicleLabel,
              amount: processAmount,
              paymentMode: mode === "half" ? "50% ADVANCE" : "FULL PAYMENT",
            });
          }
        },
      });
      paymentObject.open();
    } catch (error: unknown) {
      const msg =
        error instanceof Error ? error.message : "Payment interface failed";
      alert(msg);
    } finally {
      setPaymentLoadingId(null);
    }
  };

  const handleWhatsAppManualRedirect = (option: FareOption) => {
    if (!popupData) return;

    const textPayload = `Hello ${BUSINESS_NAME},

I would like to book an outstation taxi from Puri to Chhattisgarh. Details below:

*ROUTE MANIFEST:*
- From: ${popupData.pickup}
- To: ${popupData.drop}
- Vehicle: ${option.vehicleLabel}
- Trip Type: ${popupData.bookingType.toUpperCase()}
- Date & Time: ${convertToIndianDate(
      popupData.pickupDate
    )} at ${formatTimeToAMPM(popupData.pickupTime)}

*ESTIMATED FARE:*
- Total Fare: Rs. ${option.finalFare.toLocaleString("en-IN")}.00

Please confirm availability and cab details. Thank you!`;

    const cleanFormattedUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      textPayload
    )}`;
    window.open(cleanFormattedUrl, "_blank");
  };

  // Unified SEO + AEO + GEO Knowledge Graph (@graph)
  // Page-scoped LocalBusiness + TravelAgency with AggregateRating & AggregateOffer
  // bound strictly to this route's canonical URL so Google displays 4.9★ + starting price
  // with zero canonical errors.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: `Puri to Raipur Taxi Service @ ${formatINR(
          minRouteFare
        )} | One-Way & Round-Trip Cab | ${BUSINESS_NAME}`,
        description:
          "Book 24/7 Puri to Raipur, Bilaspur, Korba, Durg-Bhilai & Raigarh interstate AC cabs (Swift Dzire, Ertiga, Innova Crysta) with Khatu Rides Travels Co.",
        inLanguage: "en-IN",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${PAGE_URL}#service`,
        },
        mainEntity: {
          "@id": `${PAGE_URL}#localbusiness`,
        },
        breadcrumb: {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "main p"],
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
            name: "Raipur Taxi Service",
            item: `${SITE_URL}/cabs/raipur`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Puri to Raipur Cab",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${PAGE_URL}#localbusiness`,
        name: `${BUSINESS_NAME} - Puri to Raipur Interstate Cab`,
        url: PAGE_URL,
        image: OG_IMAGE,
        logo: `${SITE_URL}/logo.png`,
        telephone: `+91-${RAIPUR_PHONE}`,
        email: "khaturides@gmail.com",
        priceRange: `${formatINR(minRouteFare)} - ${formatINR(maxRouteFare)}`,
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
          { "@type": "City", name: "Puri" },
          { "@type": "City", name: "Bhubaneswar" },
          { "@type": "City", name: "Raipur" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Durg" },
          { "@type": "City", name: "Bhilai" },
          { "@type": "City", name: "Raigarh" },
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
        "@id": `${PAGE_URL}#service`,
        name: "Puri to Raipur & Chhattisgarh Interstate Taxi Service",
        serviceType: "Interstate Outstation Taxi Service",
        url: PAGE_URL,
        provider: {
          "@id": `${PAGE_URL}#localbusiness`,
        },
        areaServed: [
          { "@type": "City", name: "Puri" },
          { "@type": "City", name: "Bhubaneswar" },
          { "@type": "City", name: "Raipur" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Durg" },
          { "@type": "City", name: "Bhilai" },
          { "@type": "City", name: "Raigarh" },
        ],
        description: `24/7 interstate one-way and round-trip AC cab service from Puri (Odisha) to Raipur, Bilaspur, Korba, Durg-Bhilai & Raigarh (~580 km, 11-12 hrs) starting @ ${formatINR(
          minRouteFare
        )} with zero hidden charges.`,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: String(minRouteFare),
          highPrice: String(maxRouteFare),
          availability: "https://schema.org/InStock",
          offerCount: "3",
          url: PAGE_URL,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  const selectedOption = popupData?.fareOptions.find(
    (item) => item.vehicleType === selectedVehicleType
  );
  const totalPricingBase = selectedOption ? selectedOption.finalFare : 0;
  const currentSelectedMode =
    selectedOption && paymentSplitMode[selectedOption.id]
      ? paymentSplitMode[selectedOption.id]
      : "full";
  const displayPayNowNumber =
    currentSelectedMode === "half"
      ? Math.round(totalPricingBase / 2)
      : totalPricingBase;

  const defaultWaUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    "Namaste Khatu Rides Travels Co., I want to book a taxi from Puri to Raipur / Chhattisgarh. Please share availability and fare."
  )}`;

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-x-hidden bg-[#fffaf5] text-slate-900">
        <Script
          id="razorpay-checkout-js"
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* =====================================================
            ANIMATED HERO + LIVE FARE CALCULATOR
        ===================================================== */}
        <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#061735] via-[#0a2351] to-[#0f2f6b] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-28 top-6 h-80 w-80 animate-pulse rounded-full bg-amber-400/20 blur-[110px]" />
            <div className="absolute -right-24 top-20 h-96 w-96 animate-pulse rounded-full bg-sky-500/20 blur-[130px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-[1440px] px-3 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold text-slate-300"
            >
              <Link href="/" className="hover:text-amber-300 transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <Link
                href="/cabs/raipur"
                className="hover:text-amber-300 transition-colors"
              >
                Raipur Cabs
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-amber-300">Puri to Raipur Taxi</span>
            </nav>

            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-white/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin text-amber-300"
                  style={{ animationDuration: "8s" }}
                />
                Odisha ↔ Chhattisgarh Corridor (~580 KM) • Starts @ {formatINR(minRouteFare)}
              </div>

              <h1 className="mt-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Puri to Raipur Taxi Service &amp;{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Instant Cab Fare Estimator
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-6 text-slate-200 sm:text-base sm:leading-7">
                Book 24/7 one-way &amp; round-trip AC cabs from Shree Jagannath
                Puri, Konark &amp; Bhubaneswar to Raipur, Bilaspur, Korba,
                Durg-Bhilai &amp; Raigarh with zero hidden charges.
              </p>

              {/* Quick Action Bar */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <TrackedCallButton
                  href={`tel:+91${RAIPUR_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-500 px-5 text-xs font-black text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  <Phone size={15} fill="currentColor" />
                  Raipur Desk: {RAIPUR_PHONE_DISPLAY}
                </TrackedCallButton>

                <TrackedCallButton
                  href={`tel:+91${KORBA_PHONE}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-xs font-black text-white backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <Phone size={15} className="text-amber-300" />
                  North CG Desk: {KORBA_PHONE_DISPLAY}
                </TrackedCallButton>

                <TrackedWhatsAppButton
                  href={defaultWaUrl}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-black text-white shadow-lg shadow-emerald-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600"
                >
                  <WhatsAppIcon size={17} />
                  WhatsApp Booking
                </TrackedWhatsAppButton>
              </div>
            </div>

            {/* EMBEDDED FARE CALCULATOR DOCK */}
            <div
              className="mx-auto mt-7 max-w-[1240px] rounded-2xl border border-white/60 bg-white p-3 text-slate-900 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:rounded-[28px] sm:p-5 lg:p-6"
              id="fare-calculator"
            >
              <FareCalculator
                onFareCalculated={(data) => {
                  setPopupData(data);
                  setSelectedVehicleType("sedan");
                  setShowPopup(true);
                  setShowUserForm(false);
                  setPaymentSplitMode({});
                }}
              />
            </div>

            {/* LIVE METRICS STRIP */}
            <div className="mx-auto mt-6 grid max-w-[1240px] grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
              {[
                ["~580 KM", "Puri → Raipur via NH-53"],
                ["11-12 Hrs", "Direct Highway Drive"],
                ["4.9 ★", "Google Verified Rating"],
                [`${formatINR(minRouteFare)}+`, "Starting One-Way Fare"],
              ].map(([stat, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center backdrop-blur-md"
                >
                  <p className="text-xl font-black text-amber-300 sm:text-2xl">
                    {stat}
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            PURI LANDMARKS CAROUSEL (LIGHT SaaS CARD)
        ===================================================== */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-orange-800">
              Pickup Points Across Puri &amp; Odisha
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Doorstep Pickup Across{" "}
              <span className="text-orange-600">Puri &amp; Bhubaneswar</span>
            </h2>
            <p className="mt-2 text-xs text-slate-600 sm:text-sm">
              From Shree Jagannath Temple &amp; Marine Drive hotels to Puri
              Station and Bhubaneswar Airport — travel straight to Chhattisgarh.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-xl">
            <div className="relative h-[300px] w-full sm:h-[420px]">
              {PURI_IMAGES.map((img, idx) => (
                <div
                  key={img.title}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    idx === currentSlide ? "z-10 opacity-100" : "z-0 opacity-0"
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
                  <div className="absolute bottom-7 left-6 right-6 z-20 max-w-2xl sm:left-12 sm:right-12">
                    <span className="mb-2 inline-block rounded-full bg-orange-500 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                      Spot 0{idx + 1} of 0{PURI_IMAGES.length}
                    </span>
                    <h3 className="text-2xl font-black text-white sm:text-3xl">
                      {img.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {img.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute bottom-4 right-6 z-30 flex gap-2">
              {PURI_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === currentSlide
                      ? "w-8 bg-orange-500"
                      : "w-2.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            PURI TO CHHATTISGARH ROUTES MATRIX (INTERNAL LINKING)
        ===================================================== */}
        <section className="border-y border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-orange-800">
                  <Route className="h-3.5 w-3.5" /> Interstate Connectivity
                </span>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Popular Routes from{" "}
                  <span className="text-orange-600">Puri to Chhattisgarh</span>
                </h2>
              </div>
              <p className="max-w-md text-xs text-slate-600 sm:text-sm">
                Direct intercity cabs from Puri &amp; Bhubaneswar to all major
                commercial and industrial hubs of Chhattisgarh with zero hidden
                charges.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {computedRoutes.map((route) => (
                <article
                  key={route.name}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-2xs transition hover:-translate-y-1 hover:border-orange-300 hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <Link
                        href={route.href}
                        className="text-lg font-black text-slate-950 hover:text-orange-600"
                      >
                        {route.name}
                      </Link>
                      <span className="shrink-0 rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold text-orange-800">
                        {route.startPrice}+
                      </span>
                    </div>

                    <div className="mb-5 space-y-1.5 text-xs font-medium text-slate-600">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-orange-500" />
                        Distance: {route.distance} ({route.highway})
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-orange-500" />
                        Est. Time: {route.time}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={route.href}
                      className="flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-extrabold text-slate-800 transition hover:bg-slate-900 hover:text-white"
                    >
                      Destination Hub
                    </Link>
                    <TrackedWhatsAppButton
                      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
                        `Hello Khatu Rides Travels Co., I want to book ${route.name} (${route.distance}, Starting @ ${route.startPrice}). Please share vehicle availability and best fare.`
                      )}`}
                      className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-orange-500 text-xs font-black text-white transition hover:bg-orange-600"
                    >
                      Book Now <ArrowRight size={13} />
                    </TrackedWhatsAppButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            GOOGLE REVIEWS
        ===================================================== */}
        <section className="border-b border-slate-200 bg-[#fffaf5] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                  4.9★ Rated Interstate Cab Service
                </span>
                <h2 className="mt-2 text-3xl font-black text-slate-950">
                  What Our Pilgrimage &amp; Outstation Travellers Say
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  <Star size={17} fill="currentColor" />
                  <Star size={17} fill="currentColor" />
                  <Star size={17} fill="currentColor" />
                  <Star size={17} fill="currentColor" />
                  <Star size={17} fill="currentColor" />
                </div>
                <span className="text-xs font-black text-slate-700">
                  4.9 / 5 Google Reviews
                </span>
              </div>
            </div>
            <ReviewsCarousel />
          </div>
        </section>

        {/* =====================================================
            ROUTE GUIDE & FAQs
        ===================================================== */}
        <section className="mx-auto max-w-4xl space-y-10 px-4 py-16">
          <div className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-xs sm:p-10 sm:text-base">
            <div>
              <h2 className="mb-3 text-2xl font-black text-slate-950 sm:text-3xl">
                Complete Guide to Booking Puri to Raipur Taxi Service
              </h2>
              <p className="mb-3">
                Traveling from the sacred coastal city of Puri in Odisha to the
                capital city of Raipur in Chhattisgarh spans approximately{" "}
                <strong>580 kilometers</strong> via NH-53 and takes roughly{" "}
                <strong>11 to 12 hours</strong> by AC cab (starting @{" "}
                <strong>
                  {computedRoutes[0]?.startPrice ?? formatINR(minRouteFare)}
                </strong>
                ). Booking a private taxi with{" "}
                <strong>{BUSINESS_NAME}</strong> guarantees door-to-door pickup
                from your Puri hotel, temple gate, or Puri Railway Station
                straight to your address or Swami Vivekananda Airport in Raipur
                with zero hidden charges.
              </p>
              <p>
                Whether you are returning from Jagannath Dham darshan with
                senior citizens, traveling with family luggage, or planning a
                round-trip pilgrimage from Chhattisgarh to Puri–Konark, our
                sanitized Swift Dzire, Maruti Ertiga, and Toyota Innova Crysta
                fleet ensures a comfortable highway journey.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Odisha–CG Commercial Permits",
                  desc: "All vehicles carry valid interstate permits with upfront toll & border tax clarity.",
                },
                {
                  icon: Plane,
                  title: "Airport & Station Sync",
                  desc: "Pickups from Puri Station, Bhubaneswar Airport (BBI) & drops at Raipur Airport.",
                },
                {
                  icon: TrainFront,
                  title: "Flexible Halts & Rest Stops",
                  desc: "Stop comfortably at Bhubaneswar, Sambalpur, or Bargarh on your schedule.",
                },
                {
                  icon: CheckCircle2,
                  title: "24/7 Dispatch Control",
                  desc: "Live trip monitoring and direct phone/WhatsApp support throughout the journey.",
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4"
                  >
                    <div className="flex items-center gap-2 font-black text-slate-950">
                      <Icon className="h-4 w-4 text-orange-600" />
                      {feat.title}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">{feat.desc}</p>
                  </div>
                );
              })}
            </div>

            <div>
              <h3 className="mb-3 text-xl font-black text-slate-950">
                The Route Map &amp; Key Highway Milestones
              </h3>
              <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700">
                <li>
                  <strong>Puri to Bhubaneswar / Cuttack (65 km):</strong> Smooth
                  4-lane coastal highway via Pipli.
                </li>
                <li>
                  <strong>Dhenkanal &amp; Angul Belt (160 km):</strong>{" "}
                  Scenic forest &amp; industrial highway corridor across central
                  Odisha.
                </li>
                <li>
                  <strong>Sambalpur &amp; Bargarh (190 km):</strong> Crossing
                  western Odisha toward the Chhattisgarh border.
                </li>
                <li>
                  <strong>Saraipali, Mahasamund to Raipur (165 km):</strong>{" "}
                  Entering Chhattisgarh via NH-53 with doorstep drop anywhere in
                  Raipur, Bhilai, Bilaspur, or Korba.
                </li>
              </ol>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-black text-slate-950">
                Frequently Asked Questions (FAQs)
              </h3>
              <div className="space-y-3">
                {FAQS.map((faq, idx) => (
                  <details
                    key={faq.q}
                    open={idx === 0}
                    className="group rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 open:border-orange-300 open:bg-white"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-black text-slate-950 [&::-webkit-details-marker]:hidden">
                      <span>{faq.q}</span>
                      <ChevronRight
                        size={17}
                        className="shrink-0 text-orange-600 transition-transform group-open:rotate-90"
                      />
                    </summary>
                    <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            MOBILE EXPANDABLE FLOATING CALL + WHATSAPP BUTTON
        ===================================================== */}
        <details className="group fixed bottom-5 right-4 z-50 md:hidden">
          <summary
            aria-label="Quick Call and WhatsApp Options"
            className="flex h-14 w-14 cursor-pointer list-none items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-[0_12px_30px_rgba(234,88,12,0.45)] transition-transform duration-300 active:scale-95 [&::-webkit-details-marker]:hidden"
          >
            <div className="relative flex items-center justify-center">
              <Phone
                size={22}
                strokeWidth={2.6}
                className="transition-all duration-300 group-open:scale-0 group-open:opacity-0"
              />
              <Plus
                size={26}
                strokeWidth={2.8}
                className="absolute scale-0 opacity-0 transition-all duration-300 group-open:rotate-45 group-open:scale-100 group-open:opacity-100"
              />
            </div>
          </summary>

          <div className="absolute bottom-16 right-0 flex w-52 flex-col gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-2xl backdrop-blur-xl">
            <TrackedCallButton
              href={`tel:+91${RAIPUR_PHONE}`}
              className="flex h-11 items-center gap-2.5 rounded-xl bg-orange-500 px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
                <Phone size={15} fill="currentColor" />
              </span>
              <div className="text-left leading-tight">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-orange-100">
                  Booking Desk
                </span>
                <span>{RAIPUR_PHONE}</span>
              </div>
            </TrackedCallButton>

            <TrackedWhatsAppButton
              href={defaultWaUrl}
              className="flex h-11 items-center gap-2.5 rounded-xl bg-[#25D366] px-3.5 text-xs font-black text-white shadow-sm transition active:scale-95"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
                <WhatsAppIcon size={17} />
              </span>
              <div className="text-left leading-tight">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-100">
                  Instant Quote
                </span>
                <span>WhatsApp</span>
              </div>
            </TrackedWhatsAppButton>
          </div>
        </details>

        {/* =====================================================
            POPUP ENGINE BLOCK (FARE OPTIONS & RAZORPAY CHECKOUT)
        ===================================================== */}
        <AnimatePresence>
          {showPopup && popupData && (
            <div className="fixed inset-0 z-[999] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-2 backdrop-blur-xs sm:p-4">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                className="my-auto flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white text-left text-slate-900 shadow-2xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-100 px-5 py-4 text-xs font-bold text-slate-700">
                  <div>
                    Route:{" "}
                    <span className="block text-sm font-black text-slate-950 sm:inline">
                      {popupData.pickup.split(",")[0]} -{" "}
                      {popupData.drop.split(",")[0]}
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <div>
                      Trip:{" "}
                      <span className="rounded bg-orange-100 px-2 py-0.5 text-[11px] font-black uppercase text-orange-700">
                        {popupData.bookingType}
                      </span>
                    </div>
                    <div>
                      Date:{" "}
                      <span className="font-black text-slate-950">
                        {convertToIndianDate(popupData.pickupDate)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPopup(false)}
                    className="text-sm font-black text-slate-400 transition-colors hover:text-slate-900"
                  >
                    ✕ Close
                  </button>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/40 p-4 sm:p-6">
                  {!showUserForm ? (
                    <div className="flex flex-col gap-4">
                      {popupData.fareOptions.map((opt) => {
                        if (
                          !["sedan", "ertiga", "crysta"].includes(
                            opt.vehicleType
                          )
                        )
                          return null;
                        const dynamicLimitKms = getDynamicKmsLimitDisplay(opt);
                        const extraRatePerKm =
                          opt.vehicleType === "sedan"
                            ? VEHICLES.sedan.oneWayB2CRate
                            : opt.vehicleType === "ertiga"
                            ? VEHICLES.ertiga.oneWayB2CRate
                            : VEHICLES.crysta.oneWayB2CRate;

                        return (
                          <div
                            key={opt.id}
                            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition hover:shadow-md"
                          >
                            <div className="w-full bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-center text-[10px] font-black uppercase tracking-wider text-white sm:text-xs">
                              🔥 Make Online Advance Payment and Get 10% Base
                              Fare Discount On Eligible Routes Instantly
                            </div>

                            <div className="flex flex-col items-center justify-between gap-4 p-4 sm:flex-row sm:p-5">
                              <div className="flex w-full flex-col items-center gap-4 text-center sm:w-auto sm:flex-row sm:gap-6 sm:text-left">
                                <img
                                  src={VEHICLES[opt.vehicleType]?.image}
                                  alt={opt.vehicleLabel}
                                  className="mx-auto h-20 w-32 shrink-0 object-contain sm:mx-0 sm:h-24 sm:w-36"
                                />
                                <div>
                                  <h4 className="text-lg font-black text-slate-900">
                                    {opt.vehicleLabel}
                                  </h4>
                                  <p className="mt-0.5 text-xs font-medium text-slate-400">
                                    or equivalent |{" "}
                                    {opt.vehicleType === "sedan" ? "4" : "6"}+1
                                    Seater AC Cab
                                  </p>
                                  <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 text-[10px] font-bold sm:justify-start">
                                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-500">
                                      👤 Allowance Included
                                    </span>
                                    <span className="rounded bg-orange-50 px-2 py-0.5 text-orange-700">
                                      📦 Kms Limit: {dynamicLimitKms} KM
                                    </span>
                                    <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-700">
                                      ⚡ Base Rate: ₹{extraRatePerKm}/KM
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex w-full flex-col items-center justify-center text-center sm:w-auto sm:items-end sm:text-right">
                                <div className="mb-2">
                                  <span className="block text-[10px] font-black uppercase text-slate-400">
                                    Estimated Total Fare:
                                  </span>
                                  <div className="text-3xl font-black text-slate-950">
                                    ₹{opt.finalFare.toLocaleString("en-IN")}
                                  </div>
                                </div>
                                <div className="flex w-full min-w-[200px] flex-col gap-2 sm:w-auto">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleWhatsAppManualRedirect(opt)
                                    }
                                    className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-center text-xs font-black uppercase tracking-widest text-white shadow-md transition hover:bg-emerald-700"
                                  >
                                    💬 Book On WhatsApp
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedVehicleType(opt.vehicleType);
                                      setPaymentSplitMode((p) => ({
                                        ...p,
                                        [opt.id]: "half",
                                      }));
                                      setShowUserForm(true);
                                    }}
                                    className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-2.5 text-center text-xs font-bold uppercase text-slate-700 transition hover:bg-slate-200"
                                  >
                                    Book Online
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-md sm:p-6">
                      <div className="mb-5 text-center">
                        <span className="rounded bg-orange-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-orange-600">
                          Secure Form
                        </span>
                        <h4 className="mt-2 text-base font-black text-slate-900">
                          Enter Details to Complete Booking
                        </h4>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-black uppercase text-slate-700">
                            Customer Full Name
                          </label>
                          <input
                            type="text"
                            placeholder="Type customer name..."
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold focus:border-orange-500 focus:outline-none"
                          />
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-black uppercase text-slate-700">
                            Mobile Number
                          </label>
                          <input
                            type="tel"
                            maxLength={10}
                            placeholder="Enter 10-digit phone number..."
                            value={customerPhone}
                            onChange={(e) =>
                              setCustomerPhone(e.target.value.replace(/\D/g, ""))
                            }
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold focus:border-orange-500 focus:outline-none"
                          />
                        </div>

                        {selectedOption && (
                          <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                            <span className="mb-2 block text-[10px] font-black uppercase text-slate-400">
                              Split Booking Matrix
                            </span>
                            <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-1">
                              <button
                                type="button"
                                onClick={() =>
                                  setPaymentSplitMode((p) => ({
                                    ...p,
                                    [selectedOption.id]: "half",
                                  }))
                                }
                                className={`rounded-lg py-2 text-center text-[11px] font-black uppercase ${
                                  currentSelectedMode === "half"
                                    ? "bg-orange-600 text-white"
                                    : "text-slate-500"
                                }`}
                              >
                                50% Advance
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPaymentSplitMode((p) => ({
                                    ...p,
                                    [selectedOption.id]: "full",
                                  }))
                                }
                                className={`rounded-lg py-2 text-center text-[11px] font-black uppercase ${
                                  currentSelectedMode === "full"
                                    ? "bg-slate-900 text-white"
                                    : "text-slate-500"
                                }`}
                              >
                                Full Pay
                              </button>
                            </div>
                            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                              <div>
                                <span className="block text-[10px] font-black uppercase text-slate-400">
                                  Payable Now
                                </span>
                                <span className="text-xl font-black text-slate-900">
                                  ₹{displayPayNowNumber.toLocaleString("en-IN")}
                                </span>
                              </div>
                              <span className="rounded border bg-white px-2 py-1 text-[10px] font-bold text-slate-500">
                                {selectedOption.vehicleLabel}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setShowUserForm(false)}
                            className="w-full rounded-xl border border-slate-300 bg-slate-100 py-3.5 text-xs font-bold uppercase text-slate-700"
                          >
                            ↩ Back
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              selectedOption &&
                              handleOnlinePaymentCheckout(selectedOption)
                            }
                            disabled={paymentLoadingId !== null}
                            className="w-full rounded-xl bg-orange-600 py-3.5 text-xs font-black uppercase text-white hover:bg-orange-700 disabled:opacity-50"
                          >
                            {paymentLoadingId ? "Syncing..." : "Book Online"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* =====================================================
            SUCCESS RECEIPT MODAL
        ===================================================== */}
        <AnimatePresence>
          {successReceipt && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-xs">
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                className="w-full max-w-md overflow-hidden rounded-2xl bg-white text-slate-900 shadow-2xl"
              >
                <div className="border-b border-emerald-100 bg-emerald-50 px-5 py-5 text-center">
                  <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-700">
                    ✓
                  </div>
                  <h3 className="text-lg font-black text-slate-950">
                    Allocation Confirmed
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Your route details have been securely recorded.
                  </p>
                </div>
                <div className="space-y-4 p-5 text-left">
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                    <div className="mb-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                      Invoice Summary
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-900">
                        Invoice ID:
                      </span>{" "}
                      <span>{successReceipt.invoiceId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-900">Vehicle:</span>{" "}
                      <span>{successReceipt.vehicle}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-900">Pickup:</span>{" "}
                      <span className="max-w-[180px] truncate">
                        {successReceipt.pickup}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-900">
                        Drop Point:
                      </span>{" "}
                      <span className="max-w-[180px] truncate">
                        {successReceipt.drop}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-black text-slate-950">
                      <span>Amount Paid ({successReceipt.paymentMode}):</span>{" "}
                      <span>
                        ₹{successReceipt.amount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSuccessReceipt(null)}
                    className="h-11 w-full rounded-xl bg-slate-950 text-xs font-black uppercase tracking-wider text-white shadow"
                  >
                    Close Panel
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <Footer />
      </main>
    </>
  );
}