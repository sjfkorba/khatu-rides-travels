// components/RouteStartingFareCard.tsx

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  Clock,
  IndianRupee,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { formatINR, type RouteFareSummary } from "@/lib/routeFareHelper";

export default function RouteStartingFareCard({
  origin,
  destination,
  fareSummary,
  phoneTel,
  phoneDisplay,
  whatsappNumber,
}: {
  origin: string;
  destination: string;
  fareSummary: RouteFareSummary;
  phoneTel: string;
  phoneDisplay: string;
  whatsappNumber: string;
}) {
  const {
    distanceLabel,
    durationLabel,
    highwayCorridor,
    startingFareFormatted,
    faresByVehicle,
  } = fareSummary;

  const vehicleRows = [
    {
      key: "sedan",
      name: "Maruti Swift Dzire",
      tag: "Best Value • 4+1 AC Sedan",
      badge: "Most Popular",
      seats: "Up to 4 Pax",
      oneWay: faresByVehicle.sedan.oneWay,
      featured: true,
    },
    {
      key: "ertiga",
      name: "Maruti Ertiga (MUV)",
      tag: "Family 7-Seater • 6+1 AC",
      badge: "Family Pick",
      seats: "Up to 6–7 Pax",
      oneWay: faresByVehicle.ertiga.oneWay,
      featured: false,
    },
    {
      key: "crysta",
      name: "Toyota Innova Crysta",
      tag: "Premium MUV • 6+1 Captain Comfort",
      badge: "Executive",
      seats: "Up to 7 Pax",
      oneWay: faresByVehicle.crysta.oneWay,
      featured: false,
    },
  ];

  const getWhatsAppLink = (carName: string, fare: number) => {
    const text = encodeURIComponent(
      `Hello Khatu Rides Travels Co., I want to book a ONE-WAY ${carName} from ${origin} to ${destination} (Est. One-Way Fare: ${formatINR(
        fare
      )}). Please confirm availability.`
    );
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  };

  return (
    <section
      aria-label={`${origin} to ${destination} One-Way Taxi Fare`}
      className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-[0_20px_55px_rgba(7,26,58,0.08)]">
        {/* Top Highlight Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#071A3A] via-[#0A295E] to-[#063B8F] px-5 py-6 text-white sm:px-8 sm:py-7">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-amber-400/15 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/15 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-amber-300">
                  <IndianRupee size={12} /> One-Way Only Tariff
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold text-emerald-200">
                  <Sparkles size={11} /> Zero Return Fare
                </span>
              </div>

              <h2 className="text-xl font-black tracking-tight sm:text-2xl lg:text-[28px]">
                {origin} to {destination} One-Way Fare Starting @{" "}
                <span className="rounded-lg bg-amber-400/15 px-2 py-0.5 text-amber-300">
                  {startingFareFormatted}
                </span>
              </h2>

              <p className="text-xs text-blue-100/90 sm:text-sm">
                Pay for one-way drop only • 24/7 airport &amp; highway dispatch •
                Tolls &amp; state tax as applicable
              </p>
            </div>

            {/* Distance & Time Cards */}
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  <Navigation size={12} /> Distance
                </p>
                <p className="mt-0.5 text-sm font-black text-white">
                  {distanceLabel}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                  <Clock size={12} /> Travel Time
                </p>
                <p className="mt-0.5 text-sm font-black text-white">
                  {durationLabel}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Table View (md+) */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-black uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-7 py-4">AC Cab Category</th>
                <th className="px-7 py-4">One-Way Starting Fare</th>
                <th className="px-7 py-4 text-right">Instant Booking</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vehicleRows.map((row) => (
                <tr
                  key={row.key}
                  className="group transition-colors hover:bg-blue-50/40"
                >
                  <td className="px-7 py-5">
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-[#063B8F] transition group-hover:bg-[#063B8F] group-hover:text-white">
                        <CarFront size={20} />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-base font-black text-slate-950">
                            {row.name}
                          </p>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                              row.featured
                                ? "bg-amber-100 text-amber-800"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {row.badge}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-slate-500">
                          {row.tag} • {row.seats}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-7 py-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-2xl font-black tracking-tight text-[#063B8F]">
                        {formatINR(row.oneWay)}
                      </span>
                      <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                        Zero Return Fare
                      </span>
                    </div>
                  </td>

                  <td className="px-7 py-5 text-right">
                    <div className="inline-flex items-center gap-2.5">
                      <a
                        href={getWhatsAppLink(row.name, row.oneWay)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2 text-xs font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-green-700"
                      >
                        <MessageCircle size={14} />
                        Book One-Way
                      </a>
                      <a
                        href={`tel:${phoneTel}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:border-[#063B8F] hover:text-[#063B8F]"
                      >
                        <Phone size={14} />
                        Call
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Card View (< md) */}
        <div className="divide-y divide-slate-100 p-4 md:hidden">
          {vehicleRows.map((row) => (
            <div
              key={row.key}
              className="space-y-3.5 py-4 first:pt-1 last:pb-1"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#063B8F]">
                    <CarFront size={18} />
                  </span>
                  <div>
                    <p className="font-black text-slate-950">{row.name}</p>
                    <p className="text-xs text-slate-500">{row.tag}</p>
                  </div>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                  {row.badge}
                </span>
              </div>

              <div className="flex items-baseline justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    One-Way Fare
                  </p>
                  <p className="text-xl font-black text-[#063B8F]">
                    {formatINR(row.oneWay)}
                  </p>
                </div>
                <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                  Zero Return Fare
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={getWhatsAppLink(row.name, row.oneWay)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3 text-xs font-black text-white transition hover:bg-green-700"
                >
                  <MessageCircle size={14} />
                  Book One-Way
                </a>
                <a
                  href={`tel:${phoneTel}`}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-800 transition hover:border-[#063B8F]"
                >
                  <Phone size={14} />
                  Call Dispatch
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Guarantee & Direct Links Strip */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-200 bg-slate-50/80 px-5 py-4 text-xs sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-semibold text-slate-600">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <ShieldCheck size={15} />
              Zero Hidden Charges
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#063B8F]" />
              Corridor: {highwayCorridor}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-bold">
            <a
              href={`tel:${phoneTel}`}
              className="text-[#063B8F] hover:underline"
            >
              Dispatch: {phoneDisplay}
            </a>
            <Link
              href="/fleet"
              className="inline-flex items-center gap-1 text-amber-700 hover:underline"
            >
              Compare Fleet <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}