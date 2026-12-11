"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Car,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

export function ContactReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function ContactInteractiveHub({
  korbaPhone,
  korbaPhoneDisplay,
  korbaWhatsapp,
  raipurPhone,
  raipurPhoneDisplay,
  raipurWhatsapp,
}: {
  korbaPhone: string;
  korbaPhoneDisplay: string;
  korbaWhatsapp: string;
  raipurPhone: string;
  raipurPhoneDisplay: string;
  raipurWhatsapp: string;
}) {
  const [selectedHub, setSelectedHub] = useState<"korba" | "raipur">("korba");
  const [pickupCity, setPickupCity] = useState("Korba");
  const [dropCity, setDropCity] = useState("Raipur Airport (Mana)");
  const [tripType, setTripType] = useState("One-Way Drop (Zero Return Fare)");
  const [vehicleType, setVehicleType] = useState("Maruti Swift Dzire (4+1 AC)");

  const handleHubSwitch = (hub: "korba" | "raipur") => {
    setSelectedHub(hub);
    if (hub === "korba") {
      setPickupCity("Korba");
      setDropCity("Raipur Airport (Mana)");
    } else {
      setPickupCity("Raipur Airport (Mana)");
      setDropCity("Korba");
    }
  };

  const activeWhatsapp =
    selectedHub === "korba" ? korbaWhatsapp : raipurWhatsapp;
  const activePhone = selectedHub === "korba" ? korbaPhone : raipurPhone;
  const activePhoneDisplay =
    selectedHub === "korba" ? korbaPhoneDisplay : raipurPhoneDisplay;

  const customWhatsappUrl = `https://wa.me/${activeWhatsapp}?text=${encodeURIComponent(
    `Hello Khatu Rides Travels Co. (${
      selectedHub === "korba" ? "Korba HQ" : "Raipur Hub"
    }), I want to book a cab.\n\nPickup: ${pickupCity}\nDrop: ${dropCity}\nTrip Type: ${tripType}\nVehicle: ${vehicleType}\n\nPlease share availability and best fare.`
  )}`;

  return (
    <>
      <style jsx>{`
        @keyframes heroGradientFlow {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes heroLightSweep {
          0% {
            transform: translateX(-120%) skewX(-20deg);
          }
          100% {
            transform: translateX(260%) skewX(-20deg);
          }
        }
        @keyframes orbDrift {
          0%,
          100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-16px) scale(1.05);
          }
        }
        .contact-hero-bg {
          background: linear-gradient(
            130deg,
            #040c1f 0%,
            #08214e 38%,
            #0d3272 68%,
            #05132c 100%
          );
          background-size: 220% 220%;
          animation: heroGradientFlow 12s ease infinite;
        }
        .contact-beam {
          animation: heroLightSweep 7.5s ease-in-out infinite;
        }
        .contact-orb {
          animation: orbDrift 8s ease-in-out infinite;
        }
      `}</style>

      <section className="contact-hero-bg relative overflow-hidden text-white">
        {/* Ambient Animated Glows & Grid */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="contact-orb absolute -right-32 -top-32 h-[540px] w-[540px] rounded-full bg-amber-400/15 blur-[115px]" />
          <div
            className="contact-orb absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full bg-cyan-400/15 blur-[115px]"
            style={{ animationDelay: "3s" }}
          />
          <div className="contact-beam absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-300/[0.08] to-transparent" />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_.94fr] lg:gap-12">
            {/* LEFT: Hero Headline, Dual Branch CTAs & Trust Signals */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-2 backdrop-blur-md">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[#051229]">
                    <Phone size={12} />
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-[.18em] text-amber-300">
                    Direct 24/7 Dispatch — Korba &amp; Raipur
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-bold text-white backdrop-blur-md">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  4.9★ Rated (72+ Reviews)
                </span>
              </div>

              <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.05] tracking-[-.03em] sm:text-5xl lg:text-[62px]">
                Your Journey Starts
                <span className="mt-1 block bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  With One Quick Call.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm font-medium leading-7 text-slate-200 sm:text-base sm:leading-8">
                Connect directly with <strong>Khatu Rides Travels Co.</strong>{" "}
                at our <strong>Korba Head Office (Bus Stand Road)</strong> or{" "}
                <strong>Raipur Airport Hub (Mana)</strong> for instant
                one-way cab quotes, airport pickups, round-trip packages, and
                GST-billed corporate rentals across Chhattisgarh.
              </p>

              {/* Live Dispatch Guarantee Box */}
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-md">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-emerald-400"
                />
                <p className="text-xs font-semibold leading-6 text-slate-200">
                  Backed by{" "}
                  <strong className="text-white">
                    10+ years of offline transport trust
                  </strong>{" "}
                  — speak directly with our Korba &amp; Raipur dispatchers with
                  zero automated call-center delays.
                </p>
              </div>

              {/* Dual-Branch Direct Call Buttons */}
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${korbaPhone}`}
                  className="group flex items-center justify-between rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 px-5 py-4 text-[#051229] shadow-[0_16px_40px_rgba(245,196,0,.24)] transition-all duration-300 hover:-translate-y-1 hover:brightness-105"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#051229] text-amber-400">
                      <Phone size={18} />
                    </span>
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-wider text-[#051229]/75">
                        Korba Head Office
                      </p>
                      <p className="text-sm font-black">{korbaPhoneDisplay}</p>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <a
                  href={`tel:${raipurPhone}`}
                  className="group flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 hover:bg-white/15"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#063B8F] text-amber-300">
                      <Plane size={18} />
                    </span>
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-wider text-amber-300">
                        Raipur Airport Hub
                      </p>
                      <p className="text-sm font-black">{raipurPhoneDisplay}</p>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>

              {/* Trust Strip */}
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/15 pt-5">
                <span className="flex items-center gap-2 text-[11px] font-bold text-slate-200">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  Zero Return Fare on One-Way
                </span>
                <span className="flex items-center gap-2 text-[11px] font-bold text-slate-200">
                  <BadgeCheck size={14} className="text-cyan-300" />
                  GST Invoicing Ready
                </span>
                <span className="flex items-center gap-2 text-[11px] font-bold text-slate-200">
                  <Award size={14} className="text-amber-400" />
                  10+ Years Experience
                </span>
              </div>
            </div>

            {/* RIGHT: Interactive Instant WhatsApp Quote & Dispatch Card */}
            <div className="relative">
              <div className="pointer-events-none absolute -inset-2 rounded-[36px] bg-gradient-to-r from-amber-400/25 via-cyan-400/20 to-amber-400/25 blur-2xl" />

              <div className="relative overflow-hidden rounded-[32px] border border-white/20 bg-gradient-to-b from-white/[0.12] to-white/[0.04] p-5 shadow-[0_30px_90px_rgba(0,0,0,.42)] backdrop-blur-xl sm:p-7">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[10px] font-black uppercase tracking-[.16em] text-amber-300">
                    <Sparkles size={12} />
                    Instant Fare &amp; Cab Enquiry
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-bold text-emerald-300">
                    <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
                    Online 24/7
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-black tracking-tight text-white sm:text-2xl">
                  Get a Direct Quote on WhatsApp
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Select your nearest dispatch desk and route details below.
                </p>

                {/* Branch Switcher */}
                <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl border border-white/15 bg-[#040c1f]/70 p-1.5">
                  <button
                    type="button"
                    onClick={() => handleHubSwitch("korba")}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition-all ${
                      selectedHub === "korba"
                        ? "bg-amber-400 text-[#051229] shadow"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <MapPin size={13} />
                    Korba HQ Desk
                  </button>

                  <button
                    type="button"
                    onClick={() => handleHubSwitch("raipur")}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition-all ${
                      selectedHub === "raipur"
                        ? "bg-[#063B8F] text-white shadow"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Plane size={13} />
                    Raipur Airport Hub
                  </button>
                </div>

                {/* Quick Trip Fields */}
                <div className="mt-4 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300">
                        Pickup Location
                      </label>
                      <input
                        type="text"
                        value={pickupCity}
                        onChange={(e) => setPickupCity(e.target.value)}
                        placeholder="e.g. Korba / Raipur Airport"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#040c1f]/80 px-3.5 py-2.5 text-xs font-bold text-white placeholder-slate-400 outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300">
                        Drop Destination
                      </label>
                      <input
                        type="text"
                        value={dropCity}
                        onChange={(e) => setDropCity(e.target.value)}
                        placeholder="e.g. Bilaspur / Ambikapur"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#040c1f]/80 px-3.5 py-2.5 text-xs font-bold text-white placeholder-slate-400 outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300">
                        Trip Type
                      </label>
                      <select
                        value={tripType}
                        onChange={(e) => setTripType(e.target.value)}
                        aria-label="Select trip type"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#040c1f]/90 px-3 py-2.5 text-xs font-bold text-white outline-none focus:border-amber-400"
                      >
                        <option value="One-Way Drop (Zero Return Fare)">
                          One-Way Drop
                        </option>
                        <option value="Airport Pickup / Drop">
                          Airport Transfer
                        </option>
                        <option value="Round-Trip Outstation">
                          Round-Trip Outstation
                        </option>
                        <option value="Corporate / GST Cab">
                          Corporate / GST Cab
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300">
                        Preferred Cab
                      </label>
                      <select
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        aria-label="Select preferred vehicle"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#040c1f]/90 px-3 py-2.5 text-xs font-bold text-white outline-none focus:border-amber-400"
                      >
                        <option value="Maruti Swift Dzire (4+1 AC)">
                          Swift Dzire (4+1)
                        </option>
                        <option value="Maruti Ertiga (6+1 AC)">
                          Maruti Ertiga (6+1)
                        </option>
                        <option value="Toyota Innova Crysta (6+1 AC)">
                          Innova Crysta (6+1)
                        </option>
                        <option value="Mahindra Scorpio (6+1 AC)">
                          Mahindra Scorpio (6+1)
                        </option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={customWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-xs font-black uppercase tracking-wider text-white shadow-[0_12px_30px_rgba(37,211,102,.32)] transition-all hover:-translate-y-0.5 hover:bg-[#20bd5b]"
                  >
                    <MessageCircle size={17} />
                    Send on WhatsApp
                  </a>

                  <a
                    href={`tel:${activePhone}`}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-4 text-xs font-black uppercase tracking-wider text-[#051229] transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                  >
                    <Phone size={15} />
                    Call {activePhoneDisplay}
                  </a>
                </div>

                {/* Bottom Mini Info */}
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] font-semibold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Car size={13} className="text-amber-400" />
                    Sanitized AC Cabs
                  </span>
                  <span>Average reply: &lt; 5 mins</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}