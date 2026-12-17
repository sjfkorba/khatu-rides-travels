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
      oneWay: faresByVehicle.sedan.oneWay,
      roundTrip: faresByVehicle.sedan.roundTrip,
    },
    {
      key: "ertiga",
      name: "Maruti Ertiga (MUV)",
      tag: "Family 7-Seater • 6+1 AC",
      oneWay: faresByVehicle.ertiga.oneWay,
      roundTrip: faresByVehicle.ertiga.roundTrip,
    },
    {
      key: "crysta",
      name: "Toyota Innova Crysta",
      tag: "Premium MUV • 6+1 Captain Comfort",
      oneWay: faresByVehicle.crysta.oneWay,
      roundTrip: faresByVehicle.crysta.roundTrip,
    },
  ];

  const getWhatsAppLink = (carName: string, fare: number) => {
    const text = encodeURIComponent(
      `Hello Khatu Rides Travels Co., I want to book ${carName} from ${origin} to ${destination} (Est. One-Way Fare: ${formatINR(
        fare
      )}). Please confirm availability.`
    );
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  };

  return (
    <section
      aria-label={`${origin} to ${destination} Starting Taxi Fare`}
      className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-[28px] border border-amber-300/70 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
        {/* Top Highlight Header */}
        <div className="flex flex-col justify-between gap-4 bg-gradient-to-r from-[#071A3A] via-[#0B2859] to-[#063B8F] px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-amber-300">
              <IndianRupee size={12} /> Transparent One-Way &amp; Round-Trip Tariff
            </span>
            <h2 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">
              {origin} to {destination} Taxi Fare Starting @{" "}
              <span className="text-amber-400">{startingFareFormatted}</span>
            </h2>
            <p className="mt-1 text-xs text-blue-100">
              Includes 10% B2C online booking discount • Zero return fare • No
              hidden charges
            </p>
          </div>

          {/* Distance & Time Pills */}
          <div className="flex flex-wrap gap-2.5">
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                <Navigation size={11} /> Distance
              </p>
              <p className="mt-0.5 text-sm font-black">{distanceLabel}</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                <Clock size={11} /> Travel Time
              </p>
              <p className="mt-0.5 text-sm font-black">{durationLabel}</p>
            </div>
          </div>
        </div>

        {/* Vehicle-Wise Fare Breakdown Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-black uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-6 py-3.5">AC Cab Category</th>
                <th className="px-6 py-3.5">One-Way Starting Fare</th>
                <th className="px-6 py-3.5">Same-Day Round Trip</th>
                <th className="px-6 py-3.5 text-right">Instant Booking</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vehicleRows.map((row) => (
                <tr
                  key={row.key}
                  className="transition-colors hover:bg-amber-50/40"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#063B8F]">
                        <CarFront size={18} />
                      </span>
                      <div>
                        <p className="font-black text-slate-950">{row.name}</p>
                        <p className="text-xs font-medium text-slate-500">
                          {row.tag}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className="text-lg font-black text-[#063B8F]">
                      {formatINR(row.oneWay)}
                    </span>
                    <span className="ml-1.5 rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      Zero Return Fare
                    </span>
                  </td>

                  <td className="px-6 py-4 font-bold text-slate-700">
                    {formatINR(row.roundTrip)}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <a
                        href={getWhatsAppLink(row.name, row.oneWay)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#16a34a] px-3.5 py-2 text-xs font-black text-white transition hover:bg-green-700"
                      >
                        <MessageCircle size={13} />
                        Book
                      </a>
                      <a
                        href={`tel:${phoneTel}`}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 transition hover:border-amber-400"
                      >
                        <Phone size={13} />
                        Call
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Guarantee & Direct Links Strip */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 text-xs sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-semibold text-slate-600">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <ShieldCheck size={15} />
              Zero Hidden Charges
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-[#063B8F]" />
              Route: {highwayCorridor}
            </span>
          </div>

          <div className="flex items-center gap-4 font-bold">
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