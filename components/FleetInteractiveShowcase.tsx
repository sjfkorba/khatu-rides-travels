"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Luggage,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

export type FleetVehicle = {
  name: string;
  category: string;
  filterKey: "sedan" | "muv" | "suv";
  image: string;
  heroImage: string;
  seats: string;
  maxPassengers: number;
  luggage: string;
  rateHint: string;
  pricePerKm: string;
  ideal: string;
  description: string;
  features: string[];
  useCases: string[];
};

export function RevealOnScroll({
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

export default function FleetInteractiveShowcase({
  vehicles,
  phone,
  whatsapp,
}: {
  vehicles: FleetVehicle[];
  phone: string;
  whatsapp: string;
}) {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "sedan" | "muv" | "suv"
  >("all");
  const [passengers, setPassengers] = useState<number>(4);
  const [tripType, setTripType] = useState<string>("One-Way Drop");

  const filteredVehicles = useMemo(() => {
    if (activeFilter === "all") return vehicles;
    return vehicles.filter((v) => v.filterKey === activeFilter);
  }, [vehicles, activeFilter]);

  const recommendedVehicle = useMemo(() => {
    if (passengers <= 4 && tripType !== "Corporate / VIP") {
      return (
        vehicles.find((v) => v.name === "Maruti Dzire") ?? vehicles[0]
      );
    }
    if (tripType === "Corporate / VIP") {
      return (
        vehicles.find((v) => v.name === "Toyota Crysta") ?? vehicles[0]
      );
    }
    return (
      vehicles.find((v) => v.name === "Maruti Ertiga") ??
      vehicles.find((v) => v.name === "Toyota Crysta") ??
      vehicles[0]
    );
  }, [passengers, tripType, vehicles]);

  const buildVehicleWhatsapp = (vehicleName: string, customTrip?: string) => {
    const msg = encodeURIComponent(
      `Hello Khatu Rides Travels Co., I want to book ${vehicleName}.\n\nTrip Type: ${
        customTrip || tripType
      }\nPassengers: ${passengers}\n\nPlease share availability and best fare.`
    );
    return `https://wa.me/${whatsapp}?text=${msg}`;
  };

  return (
    <div className="mt-10 space-y-10">
      {/* Interactive Smart Cab Matcher Bar */}
      <div className="rounded-[28px] border border-slate-200/90 bg-gradient-to-r from-[#071A3A] via-[#0B2552] to-[#071A3A] p-6 text-white shadow-[0_20px_50px_rgba(7,26,58,0.16)] sm:p-7">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-[9px] font-black uppercase tracking-[.16em] text-amber-300">
              <Sparkles size={12} /> Smart Cab Selector
            </span>
            <h3 className="text-xl font-black tracking-tight sm:text-2xl">
              Not sure which cab fits your trip?
            </h3>
            <p className="text-xs text-slate-300">
              Select passenger count &amp; trip type for an instant recommendation.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:w-[62%]">
            {/* Passengers */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-300">
                Passengers
              </label>
              <div className="mt-2 flex gap-1.5">
                {[2, 4, 6, 7].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setPassengers(count)}
                    className={`flex-1 rounded-lg py-1.5 text-xs font-black transition ${
                      passengers === count
                        ? "bg-amber-400 text-[#071A3A] shadow"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {count === 7 ? "6+1" : `${count}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Trip Type */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-300">
                Journey Type
              </label>
              <select
                value={tripType}
                onChange={(e) => setTripType(e.target.value)}
                aria-label="Select journey type"
                className="mt-2 w-full rounded-lg border border-white/15 bg-[#071A3A] px-2.5 py-1.5 text-xs font-bold text-white outline-none focus:border-amber-400"
              >
                <option value="One-Way Drop">One-Way Drop</option>
                <option value="Airport Transfer">Airport Transfer</option>
                <option value="Round Trip">Round Trip</option>
                <option value="Corporate / VIP">Corporate / VIP</option>
              </select>
            </div>

            {/* Instant Match CTA */}
            <div className="flex flex-col justify-between rounded-2xl border border-amber-400/30 bg-amber-400/10 p-3.5">
              <div>
                <p className="text-[9px] font-black uppercase tracking-wider text-amber-300">
                  Best Match
                </p>
                <p className="mt-0.5 text-sm font-black text-white">
                  {recommendedVehicle.name}
                </p>
              </div>
              <a
                href={buildVehicleWhatsapp(recommendedVehicle.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-[#071A3A] transition hover:bg-amber-300"
              >
                Book {recommendedVehicle.name}
                <ArrowRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { key: "all", label: `All Fleet (${vehicles.length})` },
            { key: "sedan", label: "Comfort Sedan (4+1)" },
            { key: "muv", label: "Family MUV (6+1)" },
            { key: "suv", label: "Premium SUV (6+1)" },
          ].map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() =>
                  setActiveFilter(tab.key as "all" | "sedan" | "muv" | "suv")
                }
                className={`rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-[#071A3A] text-amber-400 shadow-md"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-amber-300 hover:bg-white hover:text-slate-950"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold text-slate-500">
          Showing{" "}
          <span className="font-black text-slate-900">
            {filteredVehicles.length}
          </span>{" "}
          verified commercial vehicles
        </p>
      </div>

      {/* Vehicle Cards Grid */}
      <div className="grid gap-7 lg:grid-cols-2">
        {filteredVehicles.map((vehicle, index) => (
          <RevealOnScroll key={vehicle.name} delay={index * 90}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_12px_45px_rgba(15,23,42,.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-[0_28px_75px_rgba(15,23,42,.12)]">
              {/* Top Shimmer Accent */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#071A3A] via-amber-400 to-[#063B8F] opacity-80 transition-opacity group-hover:opacity-100" />

              {/* Vehicle Image Stage */}
              <div className="relative overflow-hidden bg-gradient-to-b from-slate-100/90 via-slate-50 to-white">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-amber-400/15 blur-2xl transition-transform duration-500 group-hover:scale-125" />

                <div className="absolute left-4 top-4 z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/80 bg-white/95 px-3 py-2 text-[9px] font-black uppercase tracking-[.14em] text-slate-800 shadow-md backdrop-blur">
                    <Star
                      size={11}
                      className="fill-amber-400 text-amber-400"
                    />
                    {vehicle.category}
                  </span>
                </div>

                <div className="absolute right-4 top-4 z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#071A3A] px-3 py-2 text-[9px] font-black uppercase tracking-wider text-amber-400 shadow-md">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    24/7 Available
                  </span>
                </div>

                <div className="flex min-h-[250px] items-center justify-center px-5 pt-12 sm:min-h-[285px]">
                  <img
                    src={vehicle.image}
                    alt={`${vehicle.name} taxi cab for ${vehicle.category.toLowerCase()} service in Chhattisgarh`}
                    className="max-h-[235px] w-full object-contain drop-shadow-[0_22px_24px_rgba(15,23,42,.16)] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.045] sm:max-h-[265px]"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-[.18em] text-amber-600">
                        {vehicle.category}
                      </p>

                      <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-950">
                        {vehicle.name}
                      </h3>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071A3A] text-amber-400 transition-transform duration-300 group-hover:rotate-6">
                      <Car size={19} />
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5">
                    <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3">
                      <Users size={15} className="shrink-0 text-[#063B8F]" />
                      <div>
                        <p className="text-[7px] font-black uppercase tracking-wider text-slate-400">
                          Seating
                        </p>
                        <p className="text-[11px] font-black text-slate-800">
                          {vehicle.seats}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3">
                      <Luggage size={15} className="shrink-0 text-[#063B8F]" />
                      <div>
                        <p className="text-[7px] font-black uppercase tracking-wider text-slate-400">
                          Luggage
                        </p>
                        <p className="text-[11px] font-black text-slate-800">
                          {vehicle.luggage}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-amber-100 bg-amber-50/70 p-3">
                      <ShieldCheck
                        size={15}
                        className="shrink-0 text-amber-600"
                      />
                      <div>
                        <p className="text-[7px] font-black uppercase tracking-wider text-amber-700">
                          Pricing
                        </p>
                        <p className="text-[11px] font-black text-slate-900">
                          {vehicle.rateHint}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-5 text-xs font-medium leading-6 text-slate-500">
                    {vehicle.description}
                  </p>

                  {/* Ideal For */}
                  <div className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/60 p-4">
                    <p className="text-[8px] font-black uppercase tracking-[.16em] text-amber-700">
                      Best Suited For
                    </p>
                    <p className="mt-1.5 text-xs font-semibold leading-5 text-slate-700">
                      {vehicle.ideal}
                    </p>
                  </div>

                  {/* Feature Chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {vehicle.features.map((feature) => (
                      <span
                        key={feature}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[8px] font-black uppercase tracking-wider text-slate-600"
                      >
                        <CheckCircle2 size={11} className="text-emerald-500" />
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Use Cases */}
                  <div className="mt-5">
                    <p className="text-[8px] font-black uppercase tracking-[.16em] text-slate-400">
                      Suitable For
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                      {vehicle.useCases.map((item) => (
                        <span
                          key={item}
                          className="text-[10px] font-bold text-slate-600"
                        >
                          • {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-6 grid gap-2.5 pt-2 sm:grid-cols-2">
                  <a
                    href={buildVehicleWhatsapp(vehicle.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-[10px] font-black uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#20bd5b] hover:shadow-md"
                  >
                    <MessageCircle size={15} />
                    Book This Cab
                  </a>

                  <a
                    href={`tel:${phone}`}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#063B8F] px-4 text-[10px] font-black uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#052f70] hover:shadow-md"
                  >
                    <Phone size={15} />
                    Call To Enquire
                  </a>
                </div>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}