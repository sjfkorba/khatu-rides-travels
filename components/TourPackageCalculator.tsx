
"use client";

import React, { useMemo, useState } from "react";
import {
  PICKUP_HUBS,
  TOUR_DESTINATIONS,
  HIGHWAY_DISTANCE_MATRIX,
  VEHICLES,
  PRICING_CONSTANTS,
} from "@/lib/tourPackageData";

import {
  MapPin,
  Navigation,
  CalendarDays,
  Clock3,
  CarFront,
  CheckCircle2,
  ShieldCheck,
  Send,
  Gauge,
  Route,
  AlertCircle,
  RotateCcw,
  Users,
  Luggage,
  Check,
} from "lucide-react";

const WHATSAPP_NUMBER = "919244137353";
const BUSINESS_NAME = "Khatu Rides Travels Co.";

export default function TourPackageCalculator() {
  // ROUTE
  const [pickupHubId, setPickupHubId] = useState("korba");
  const [destinationId, setDestinationId] = useState("mainpat");

  const [boardingPoint, setBoardingPoint] = useState(
    PICKUP_HUBS[0].defaultBoardingPoints[0]
  );

  const selectedPickupHub = useMemo(
    () => PICKUP_HUBS.find((h) => h.id === pickupHubId) ?? PICKUP_HUBS[0],
    [pickupHubId]
  );

  const selectedDestination = useMemo(
    () =>
      TOUR_DESTINATIONS.find((d) => d.id === destinationId) ??
      TOUR_DESTINATIONS[0],
    [destinationId]
  );

  // SCHEDULE
  const [pickupDate, setPickupDate] = useState("2026-12-04");
  const [pickupTime, setPickupTime] = useState("08:00");
  const [dropDate, setDropDate] = useState("2026-12-06");
  const [dropTime, setDropTime] = useState("20:00");

  // SIGHTSEEING
  const [selectedSpotIds, setSelectedSpotIds] = useState<string[]>(() =>
    TOUR_DESTINATIONS[0].spots
      .filter((s) => s.defaultSelected)
      .map((s) => s.id)
  );

  // VEHICLE
  const [vehicleId, setVehicleId] = useState<
    "dzire" | "ertiga" | "crysta"
  >("dzire");

  const [hasToll, setHasToll] = useState(true);

  // ROUTE HANDLERS
  const handlePickupChange = (id: string) => {
    setPickupHubId(id);

    const hub = PICKUP_HUBS.find((h) => h.id === id);

    if (hub?.defaultBoardingPoints.length) {
      setBoardingPoint(hub.defaultBoardingPoints[0]);
    }

    const route = HIGHWAY_DISTANCE_MATRIX[id]?.[destinationId];

    if (route) setHasToll(route.hasToll);
  };

  const handleDestinationChange = (id: string) => {
    setDestinationId(id);

    const destination = TOUR_DESTINATIONS.find((d) => d.id === id);

    if (destination) {
      setSelectedSpotIds(
        destination.spots
          .filter((s) => s.defaultSelected)
          .map((s) => s.id)
      );
    }

    const route = HIGHWAY_DISTANCE_MATRIX[pickupHubId]?.[id];

    if (route) setHasToll(route.hasToll);
  };

  const toggleSpot = (id: string) => {
    setSelectedSpotIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // DATE VALIDATION
  const isInvalidDateRange = useMemo(() => {
    if (!pickupDate || !dropDate || !pickupTime || !dropTime) {
      return true;
    }

    const start = new Date(`${pickupDate}T${pickupTime}`);
    const end = new Date(`${dropDate}T${dropTime}`);

    return (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end <= start
    );
  }, [pickupDate, pickupTime, dropDate, dropTime]);

  // PRICING ENGINE - NO DISCOUNT
  const calculation = useMemo(() => {
    const startDay = new Date(`${pickupDate}T00:00:00`);
    const endDay = new Date(`${dropDate}T00:00:00`);

    const diffDays = Math.round(
      (endDay.getTime() - startDay.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    const totalDays = Math.max(1, diffDays + 1);

    const dropHour = parseInt(dropTime.split(":")[0], 10);

    const lateNightExtra =
      !Number.isNaN(dropHour) && dropHour >= 22 ? 1 : 0;

    const totalNights = Math.max(
      0,
      totalDays - 1 + lateNightExtra
    );

    const highwayInfo =
      HIGHWAY_DISTANCE_MATRIX[pickupHubId]?.[destinationId] ?? {
        oneWayKm: 200,
        hasToll: true,
        routeNote: "Standard National Highway Corridor",
      };

    const localCircuitKm = selectedDestination.spots
      .filter((s) => selectedSpotIds.includes(s.id))
      .reduce((sum, s) => sum + s.circuitKm, 0);

    const rawTotalKm =
      highwayInfo.oneWayKm * 2 +
      localCircuitKm +
      PRICING_CONSTANTS.BUFFER_KM;

    const dailyMinSlab = selectedDestination.isOutOfState
      ? PRICING_CONSTANTS.MIN_DAILY_KM_OUT_OF_STATE
      : PRICING_CONSTANTS.MIN_DAILY_KM_INTRA_STATE;

    const includedKmLimit = Math.max(
      rawTotalKm,
      totalDays * dailyMinSlab
    );

    const vehicle =
      VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0];

    const runningKmCost =
      includedKmLimit * vehicle.perKmRate;

    const vehicleRentCost =
      totalDays * vehicle.perDayRent;

    const driverFoodingCost =
      totalDays * PRICING_CONSTANTS.DRIVER_FOODING_PER_DAY;

    const nightHaltCost =
      totalNights * PRICING_CONSTANTS.NIGHT_HALT_PER_NIGHT;

    const tollCost = hasToll
      ? Math.round(
          includedKmLimit *
            PRICING_CONSTANTS.TOLL_MULTIPLIER_PER_KM
        )
      : 0;

    const payableTotal =
      runningKmCost +
      vehicleRentCost +
      driverFoodingCost +
      nightHaltCost +
      tollCost;

    return {
      totalDays,
      totalNights,
      highwayInfo,
      includedKmLimit,
      vehicle,
      payableTotal,
    };
  }, [
    pickupDate,
    dropDate,
    dropTime,
    pickupHubId,
    destinationId,
    selectedDestination,
    selectedSpotIds,
    vehicleId,
    hasToll,
  ]);

  const selectedSpotNames = selectedDestination.spots
    .filter((s) => selectedSpotIds.includes(s.id))
    .map((s) => s.name);

  // WHATSAPP
  const whatsappBookingUrl = useMemo(() => {
    const message = [
      `Hello ${BUSINESS_NAME}, I want to book a Tour Package.`,
      "",
      `Pickup City: ${selectedPickupHub.name}`,
      `Pickup Point: ${boardingPoint}`,
      `Destination: ${selectedDestination.name}`,
      `Departure: ${pickupDate} at ${pickupTime}`,
      `Return: ${dropDate} at ${dropTime}`,
      `Duration: ${calculation.totalDays} Days / ${calculation.totalNights} Nights`,
      `Vehicle: ${calculation.vehicle.name}`,
      `Sightseeing: ${selectedSpotNames.join(", ") || "Standard Sightseeing"}`,
      `Included Distance: ${calculation.includedKmLimit} km`,
      `Extra KM: Rs. ${calculation.vehicle.perKmRate}/km`,
      `Highway Toll: ${hasToll ? "Included" : "Not Included"}`,
      `Final Package Fare: Rs. ${calculation.payableTotal.toLocaleString("en-IN")}`,
      "",
      "Please confirm vehicle availability and booking.",
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }, [
    selectedPickupHub,
    boardingPoint,
    selectedDestination,
    pickupDate,
    pickupTime,
    dropDate,
    dropTime,
    calculation,
    selectedSpotNames,
    hasToll,
  ]);

  // RESET
  const resetCalculator = () => {
    setPickupHubId("korba");
    setDestinationId("mainpat");
    setBoardingPoint(PICKUP_HUBS[0].defaultBoardingPoints[0]);
    setPickupDate("2026-12-04");
    setPickupTime("08:00");
    setDropDate("2026-12-06");
    setDropTime("20:00");
    setVehicleId("dzire");
    setHasToll(true);
    setSelectedSpotIds(
      TOUR_DESTINATIONS[0].spots
        .filter((s) => s.defaultSelected)
        .map((s) => s.id)
    );
  };

  // STYLES
  const inputClass =
    "w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

  const labelClass =
    "mb-1.5 block text-[10px] font-extrabold uppercase tracking-wider text-slate-500";

  const sectionTitle =
    "flex items-center gap-2 text-sm font-black text-slate-900";

  const panelClass =
    "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm";

  return (
    <section className="mx-auto w-full max-w-[1500px] px-3 py-3 sm:px-5 lg:h-[calc(100svh-100px)] lg:min-h-[680px] lg:max-h-[900px] lg:overflow-hidden">

      {/* HEADER */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500 text-white">
              <Navigation className="h-4 w-4" />
            </span>

            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-orange-600">
                Khatu Rides Travels Co.
              </p>
              <h2 className="text-lg font-black leading-tight text-slate-950 sm:text-xl">
                Tour Package Planner
              </h2>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-green-50 px-3 py-2 text-[10px] font-bold text-green-700 sm:flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            Direct Booking
          </span>

          <button
            type="button"
            onClick={resetCalculator}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* LIVE ROUTE BAR */}
      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-orange-100 bg-orange-50/70 px-3 py-2.5">
        <MapPin className="h-4 w-4 shrink-0 text-orange-600" />
        <span className="text-xs font-black text-slate-900">
          {selectedPickupHub.name}
        </span>
        <span className="text-slate-400">→</span>
        <span className="text-xs font-black text-orange-700">
          {selectedDestination.name}
        </span>
        <span className="ml-auto text-[10px] font-semibold text-slate-500">
          {calculation.totalDays} Days / {calculation.totalNights} Nights
        </span>
      </div>

      {/* MAIN THREE COLUMN LAYOUT */}
      <div className="grid items-start gap-3 lg:h-[calc(100%-100px)] lg:min-h-0 lg:grid-cols-[1.05fr_1.05fr_0.9fr]">

        {/* COLUMN 1: ROUTE + SCHEDULE */}
        <div className="space-y-3">

          {/* ROUTE */}
          <div className={panelClass}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className={sectionTitle}>
                <MapPin className="h-4 w-4 text-orange-500" />
                01. Route Details
              </h3>
              <span className="text-[9px] font-bold text-slate-400">
                PICKUP & DROP
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <label className={labelClass}>Pickup City</label>
                <select
                  value={pickupHubId}
                  onChange={(e) => handlePickupChange(e.target.value)}
                  className={inputClass}
                >
                  <optgroup label="Major Pickup Hubs">
                    {PICKUP_HUBS.filter((h) => h.isPrimaryHub).map((hub) => (
                      <option key={hub.id} value={hub.id}>
                        {hub.name} — {hub.badge}
                      </option>
                    ))}
                  </optgroup>

                  <optgroup label="Other Connected Cities">
                    {PICKUP_HUBS.filter((h) => !h.isPrimaryHub).map((hub) => (
                      <option key={hub.id} value={hub.id}>
                        {hub.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label className={labelClass}>Boarding / Pickup Point</label>
                <select
                  value={boardingPoint}
                  onChange={(e) => setBoardingPoint(e.target.value)}
                  className={inputClass}
                >
                  {selectedPickupHub.defaultBoardingPoints.map((point) => (
                    <option key={point} value={point}>
                      {point}
                    </option>
                  ))}
                  <option value="Doorstep Home / Hotel Pickup">
                    Doorstep Home / Hotel Pickup
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Tour Destination</label>
                <select
                  value={destinationId}
                  onChange={(e) => handleDestinationChange(e.target.value)}
                  className={inputClass}
                >
                  <optgroup label="Chhattisgarh & MP">
                    {TOUR_DESTINATIONS.filter(
                      (d) => !d.isOutOfState || d.id === "amarkantak"
                    ).map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.name} ({dest.state})
                      </option>
                    ))}
                  </optgroup>

                  <optgroup label="Outstation Destinations">
                    {TOUR_DESTINATIONS.filter(
                      (d) => d.isOutOfState && d.id !== "amarkantak"
                    ).map((dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.name} ({dest.state})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-2.5">
                <Route className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                <p className="text-[10px] leading-relaxed text-slate-600">
                  {calculation.highwayInfo.routeNote}
                </p>
              </div>
            </div>
          </div>

          {/* SCHEDULE */}
          <div className={panelClass}>
            <div className="mb-3">
              <h3 className={sectionTitle}>
                <CalendarDays className="h-4 w-4 text-orange-500" />
                02. Travel Schedule
              </h3>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="mb-2 flex items-center gap-1.5 text-[10px] font-black uppercase text-slate-700">
                  <Navigation className="h-3.5 w-3.5 text-orange-500" />
                  Departure
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass}>Date</label>
                    <input
                      type="date"
                      value={pickupDate}
                      onChange={(e) => {
                        setPickupDate(e.target.value);
                        if (dropDate < e.target.value) {
                          setDropDate(e.target.value);
                        }
                      }}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Time</label>
                    <input
                      type="time"
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <p className="mb-2 flex items-center gap-1.5 text-[10px] font-black uppercase text-slate-700">
                  <Clock3 className="h-3.5 w-3.5 text-orange-500" />
                  Return
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass}>Date</label>
                    <input
                      type="date"
                      min={pickupDate}
                      value={dropDate}
                      onChange={(e) => setDropDate(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Time</label>
                    <input
                      type="time"
                      value={dropTime}
                      onChange={(e) => setDropTime(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {isInvalidDateRange && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-2 text-[10px] font-bold text-red-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Return must be later than departure.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* COLUMN 2: VEHICLE + SIGHTSEEING + TOLL */}
        <div className="space-y-3">

          {/* VEHICLE */}
          <div className={panelClass}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className={sectionTitle}>
                <CarFront className="h-4 w-4 text-orange-500" />
                03. Select Your Cab
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {VEHICLES.map((vehicle) => {
                const active = vehicle.id === vehicleId;

                return (
                  <button
                    key={vehicle.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVehicleId(vehicle.id)}
                    className={`relative rounded-xl border p-2.5 text-left transition ${
                      active
                        ? "border-orange-500 bg-orange-50 ring-1 ring-orange-400"
                        : "border-slate-200 bg-white hover:border-orange-200"
                    }`}
                  >
                    {active && (
                      <CheckCircle2 className="absolute right-2 top-2 h-3.5 w-3.5 text-orange-600" />
                    )}

                    <CarFront className={`mb-2 h-6 w-6 ${
                      active ? "text-orange-600" : "text-slate-400"
                    }`} />

                    <p className="text-xs font-black text-slate-900">
                      {vehicle.name}
                    </p>

                    <p className="mt-0.5 text-[9px] font-semibold text-slate-500">
                      {vehicle.subtitle}
                    </p>

                    <div className="mt-2 border-t border-slate-200 pt-2">
                      <p className="text-[9px] text-slate-500">
                        {vehicle.seats}
                      </p>
                      <p className="mt-1 text-[10px] font-black text-orange-700">
                        ₹{vehicle.perKmRate}/km
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SIGHTSEEING */}
          <div className={panelClass}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className={sectionTitle}>
                <Navigation className="h-4 w-4 text-orange-500" />
                04. Sightseeing
              </h3>

              <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[9px] font-black text-orange-700">
                {selectedSpotIds.length} SELECTED
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedDestination.spots.map((spot) => {
                const active = selectedSpotIds.includes(spot.id);

                return (
                  <button
                    key={spot.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSpot(spot.id)}
                    className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-[10px] font-bold transition ${
                      active
                        ? "border-orange-300 bg-orange-50 text-orange-800"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />}
                    {spot.name}
                  </button>
                );
              })}
            </div>

            {selectedDestination.spots.length === 0 && (
              <p className="text-xs text-slate-400">
                No sightseeing spots configured for this destination.
              </p>
            )}
          </div>

          {/* TOLL */}
          <div className={panelClass}>
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-orange-500" />
              <h3 className="text-xs font-black text-slate-900">
                Highway Toll Preference
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setHasToll(true)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold ${
                  hasToll
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                Yes, Include Toll
              </button>

              <button
                type="button"
                onClick={() => setHasToll(false)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold ${
                  !hasToll
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-600"
                }`}
              >
                No Toll
              </button>
            </div>
          </div>
        </div>

        {/* COLUMN 3: LIVE QUOTATION */}
        <div className="h-full">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-xl">

            <div className="border-b border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500">
                  <Gauge className="h-5 w-5 text-white" />
                </span>

                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-orange-400">
                    Live Calculation
                  </p>
                  <h3 className="text-base font-black">
                    Your Trip Summary
                  </h3>
                </div>
              </div>
            </div>

            <div className="space-y-4 p-4">

              {/* DISTANCE */}
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-400">
                  <Route className="h-4 w-4 text-orange-400" />
                  Included Distance
                </div>

                <p className="mt-1.5 text-3xl font-black text-white">
                  {calculation.includedKmLimit.toLocaleString("en-IN")}
                  <span className="ml-1 text-sm font-bold text-slate-400">
                    km
                  </span>
                </p>

                <p className="mt-1 text-[10px] text-slate-400">
                  Round trip + sightseeing + applicable minimum KM
                </p>
              </div>

              {/* VEHICLE SUMMARY */}
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <CarFront className="h-4 w-4 text-orange-400" />
                  <p className="mt-2 text-[9px] font-bold uppercase text-slate-400">
                    Vehicle
                  </p>
                  <p className="mt-1 text-sm font-black">
                    {calculation.vehicle.name}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <CalendarDays className="h-4 w-4 text-orange-400" />
                  <p className="mt-2 text-[9px] font-bold uppercase text-slate-400">
                    Duration
                  </p>
                  <p className="mt-1 text-sm font-black">
                    {calculation.totalDays} Days
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {calculation.totalNights} Nights
                  </p>
                </div>
              </div>

              {/* INCLUDED ITEMS */}
              <div>
                <p className="mb-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Package Inclusions
                </p>

                <div className="space-y-2">
                  {[
                    "Private AC vehicle",
                    "Driver allowance",
                    "Night halt allowance",
                    hasToll ? "Highway toll included" : "Toll not included",
                    "Pickup and drop",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-[10px] font-semibold text-slate-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* EXTRA KM */}
              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-3 py-2.5">
                <span className="text-[10px] font-semibold text-slate-400">
                  Extra KM Charge
                </span>
                <span className="text-sm font-black text-orange-400">
                  ₹{calculation.vehicle.perKmRate}/km
                </span>
              </div>

              {/* FINAL FARE */}
              <div className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-orange-300">
                  Total Package Fare
                </p>

                <p className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                  ₹{calculation.payableTotal.toLocaleString("en-IN")}
                </p>

                <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
                  Final estimated fare based on selected vehicle,
                  trip duration, distance and toll preference.
                </p>
              </div>

              {/* WHATSAPP CTA */}
              <a
                href={
                  isInvalidDateRange
                    ? undefined
                    : whatsappBookingUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={isInvalidDateRange}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-xs font-black transition ${
                  isInvalidDateRange
                    ? "pointer-events-none bg-slate-700 text-slate-400"
                    : "bg-green-600 text-white shadow-lg hover:bg-green-500 active:scale-[0.98]"
                }`}
              >
                <Send className="h-4 w-4" />
                Confirm Booking on WhatsApp
              </a>

              <div className="flex items-center justify-center gap-1.5 text-[9px] font-semibold text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-green-400" />
                Khatu Rides Travels Co. · Direct Assistance
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
