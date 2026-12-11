"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Car,
  CheckCircle2,
  Headset,
  Luggage,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import type { FleetVehicle } from "@/components/FleetInteractiveShowcase";

export default function FleetHeroShowcase({
  vehicles,
  korbaPhone,
  raipurPhone,
  whatsapp,
}: {
  vehicles: FleetVehicle[];
  korbaPhone: string;
  raipurPhone: string;
  whatsapp: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mobileFabOpen, setMobileFabOpen] = useState(false);

  const activeVehicle = vehicles[selectedIndex] ?? vehicles[0];

  const heroWhatsappUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Hello Khatu Rides Travels Co., I want to book ${activeVehicle.name} (${activeVehicle.category}). Please share availability and fare details.`
  )}`;

  return (
    <>
      <style jsx>{`
        @keyframes gradientShift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes beamSweep {
          0% {
            transform: translateX(-120%) skewX(-22deg);
          }
          100% {
            transform: translateX(260%) skewX(-22deg);
          }
        }
        @keyframes floatSlow {
          0%,
          100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-18px) scale(1.06);
          }
        }
        @keyframes highwayDash {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 96px 0;
          }
        }
        .hero-animated-bg {
          background: linear-gradient(
            125deg,
            #040c1e 0%,
            #0a275c 35%,
            #103778 65%,
            #061533 100%
          );
          background-size: 240% 240%;
          animation: gradientShift 12s ease infinite;
        }
        .hero-beam {
          animation: beamSweep 7s ease-in-out infinite;
        }
        .hero-orb-float {
          animation: floatSlow 8s ease-in-out infinite;
        }
        .hero-road-lines {
          background-image: repeating-linear-gradient(
            90deg,
            rgba(251, 191, 36, 0.55) 0px,
            rgba(251, 191, 36, 0.55) 42px,
            transparent 42px,
            transparent 96px
          );
          animation: highwayDash 2.4s linear infinite;
        }
      `}</style>

      <section className="hero-animated-bg relative overflow-hidden text-white">
        {/* Continuous Animated Background Orbs, Light Beam & Grid */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="hero-orb-float absolute -right-28 -top-28 h-[520px] w-[520px] rounded-full bg-amber-400/20 blur-[110px]" />
          <div
            className="hero-orb-float absolute -bottom-36 -left-28 h-[520px] w-[520px] rounded-full bg-cyan-400/20 blur-[120px]"
            style={{ animationDelay: "3s" }}
          />
          <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/25 blur-[100px]" />

          {/* Sweeping Light Beam */}
          <div className="hero-beam absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-300/[0.08] to-transparent" />

          {/* Subtle Tech Grid */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24">
          <div className="grid items-center gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:gap-12">
            {/* LEFT: High-Converting Copy & Direct Actions */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/45 bg-amber-400/15 px-3.5 py-1.5 shadow-[0_0_25px_rgba(251,191,36,0.2)] backdrop-blur-md">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[#051229]">
                    <Car size={12} />
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-[.18em] text-amber-300">
                    Chhattisgarh&apos;s 24/7 Verified Fleet
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur-md">
                  <Star size={12} className="fill-amber-400 text-amber-400" />
                  4.9★ Rated (72+ Reviews)
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-.03em] sm:text-5xl lg:text-[62px]">
                The Right Cab
                <span className="mt-1 block bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  For Every Journey.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm font-medium leading-7 text-slate-200 sm:text-base sm:leading-8">
                Choose from sanitized AC{" "}
                <strong className="text-amber-300">Toyota Innova Crysta</strong>,{" "}
                <strong className="text-white">Maruti Ertiga</strong>,{" "}
                <strong className="text-white">Maruti Swift Dzire</strong>, and{" "}
                <strong className="text-white">Mahindra Scorpio</strong> for
                one-way drops, round trips, Raipur &amp; Jharsuguda airport
                transfers, and corporate travel across Chhattisgarh.
              </p>

              {/* Quick Highlight Chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Zero Return Fare on One-Way",
                  "Commercial Permit & GST Bill",
                  "Verified Highway Chauffeurs",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm"
                  >
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Desktop / Tablet Primary CTAs */}
              <div className="mt-7 hidden gap-3.5 sm:flex">
                <a
                  href={heroWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-7 text-xs font-black uppercase tracking-[.12em] text-white shadow-[0_16px_40px_rgba(37,211,102,.32)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#20bd5b] hover:shadow-[0_22px_50px_rgba(37,211,102,.45)]"
                >
                  <MessageCircle size={18} />
                  Book {activeVehicle.name}
                  <ArrowRight size={15} />
                </a>

                <a
                  href={`tel:${korbaPhone}`}
                  className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 px-7 text-xs font-black uppercase tracking-[.12em] text-[#051229] shadow-[0_16px_40px_rgba(245,196,0,.30)] transition-all duration-300 hover:-translate-y-1 hover:brightness-105 hover:shadow-[0_22px_50px_rgba(245,196,0,.42)]"
                >
                  <Phone size={17} />
                  Call Dispatch Now
                </a>
              </div>

              {/* Trust Footer Row */}
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/15 pt-5">
                <span className="flex items-center gap-2 text-[11px] font-bold text-slate-200">
                  <Award size={15} className="text-amber-400" />
                  10+ Years Offline Trust
                </span>
                <span className="flex items-center gap-2 text-[11px] font-bold text-slate-200">
                  <ShieldCheck size={15} className="text-emerald-400" />
                  No Hidden Tolls / Charges
                </span>
                <span className="flex items-center gap-2 text-[11px] font-bold text-slate-200">
                  <BadgeCheck size={15} className="text-cyan-300" />
                  Korba • Raipur • Bilaspur • Raigarh
                </span>
              </div>
            </div>

            {/* RIGHT: Full-Frame Stretched Interactive 4-Vehicle Showroom Stage */}
            <div className="relative">
              {/* Outer Vibrant Halo */}
              <div className="pointer-events-none absolute -inset-2 rounded-[36px] bg-gradient-to-r from-amber-400/25 via-cyan-400/20 to-amber-400/25 blur-2xl" />

              <div className="relative overflow-hidden rounded-[32px] border border-white/20 bg-gradient-to-b from-white/[0.13] to-white/[0.04] p-3.5 shadow-[0_30px_90px_rgba(0,0,0,.5)] backdrop-blur-xl sm:p-5">
                {/* Full-Bleed Stretched Vehicle Frame */}
                <div className="group relative h-[260px] w-full overflow-hidden rounded-[24px] border border-white/15 bg-gradient-to-br from-[#0e2d66] via-[#091d44] to-[#040d21] sm:h-[320px]">
                  {/* Top Overlay Badges Inside Frame */}
                  <div className="absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-[#051229]/80 px-3 py-1 text-[10px] font-black uppercase tracking-[.16em] text-amber-300 backdrop-blur-md">
                      <Sparkles size={12} />
                      {activeVehicle.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-[#051229]/80 px-3 py-1 text-[10px] font-bold text-emerald-300 backdrop-blur-md">
                      <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
                      Ready for Dispatch
                    </span>
                  </div>

                  {/* Full-Frame Stretched Vehicle Image */}
                  <img
                    key={activeVehicle.name}
                    src={activeVehicle.heroImage || activeVehicle.image}
                    alt={`${activeVehicle.name} - ${activeVehicle.category} taxi in Chhattisgarh`}
                    className="h-full w-full object-fill transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Animated Highway Strip at Frame Bottom */}
                  <div className="hero-road-lines absolute inset-x-0 bottom-0 z-10 h-1 opacity-80" />

                  {/* Bottom Gradient Vignette + Vehicle Name Overlay */}
                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 bg-gradient-to-t from-[#040c1e]/95 via-[#040c1e]/65 to-transparent px-4 pb-3.5 pt-12">
                    <div>
                      <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                        {activeVehicle.name}
                      </h2>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-200">
                        {activeVehicle.ideal}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <div className="rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 text-center backdrop-blur-md">
                        <div className="flex items-center justify-center gap-1 text-[9px] font-bold text-amber-300">
                          <Users size={11} />
                          Seats
                        </div>
                        <p className="text-xs font-black text-white">
                          {activeVehicle.seats}
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 text-center backdrop-blur-md">
                        <div className="flex items-center justify-center gap-1 text-[9px] font-bold text-amber-300">
                          <Luggage size={11} />
                          Bags
                        </div>
                        <p className="text-xs font-black text-white">
                          {activeVehicle.luggage}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4-Vehicle Interactive Selector Tabs */}
                <div className="mt-3.5">
                  <p className="mb-2 text-[9px] font-black uppercase tracking-[.18em] text-amber-200/80">
                    Tap to Switch Fleet Vehicle
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {vehicles.map((car, idx) => {
                      const isSelected = idx === selectedIndex;
                      return (
                        <button
                          key={car.name}
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className={`group/tab flex flex-col items-center overflow-hidden rounded-2xl border p-2 text-center transition-all duration-200 ${
                            isSelected
                              ? "border-amber-400 bg-gradient-to-b from-amber-400/25 to-amber-400/10 shadow-[0_8px_24px_rgba(251,191,36,0.28)]"
                              : "border-white/15 bg-white/[0.06] hover:border-white/30 hover:bg-white/[0.12]"
                          }`}
                        >
                          <div className="h-11 w-full overflow-hidden rounded-lg">
                            <img
                              src={car.image}
                              alt={car.name}
                              className="h-full w-full object-fill transition-transform duration-300 group-hover/tab:scale-105"
                            />
                          </div>
                          <span
                            className={`mt-1.5 text-[10px] font-black leading-tight ${
                              isSelected ? "text-amber-300" : "text-white"
                            }`}
                          >
                            {car.name
                              .replace("Maruti ", "")
                              .replace("Toyota ", "")
                              .replace("Mahindra ", "")}
                          </span>
                          <span className="text-[8px] font-semibold text-slate-300">
                            {car.seats}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          MOBILE ONLY: ICON-ONLY EXPANDABLE CALL & WHATSAPP FLOATING BUTTON
      ============================================================ */}
      <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 md:hidden">
        {/* Expanded Icon-Only Actions */}
        <div
          className={`flex flex-col items-center gap-3 transition-all duration-300 ${
            mobileFabOpen
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-4 scale-75 opacity-0"
          }`}
        >
          {/* WhatsApp Icon Only */}
          <a
            href={heroWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-transform active:scale-95"
          >
            <MessageCircle size={24} />
          </a>

          {/* Call Icon Only */}
          <a
            href={`tel:${raipurPhone || korbaPhone}`}
            aria-label="Call Khatu Rides"
            className="flex h-13 w-13 items-center justify-center rounded-full bg-[#063B8F] text-amber-400 shadow-[0_10px_28px_rgba(6,59,143,0.45)] transition-transform active:scale-95"
          >
            <Phone size={22} />
          </a>
        </div>

        {/* Main Toggle Icon Button */}
        <button
          type="button"
          onClick={() => setMobileFabOpen((prev) => !prev)}
          aria-label={mobileFabOpen ? "Close quick contact" : "Open quick contact"}
          aria-expanded={mobileFabOpen}
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-300 bg-[#071A3A] text-amber-400 shadow-[0_14px_34px_rgba(7,26,58,0.45)] transition-transform duration-300 active:scale-95"
        >
          {mobileFabOpen ? <X size={24} /> : <Headset size={24} />}
        </button>
      </div>
    </>
  );
}