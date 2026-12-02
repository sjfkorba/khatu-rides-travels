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
  Calendar,
  Clock,
  MapPin,
  CarFront,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Send,
  Receipt,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Tag,
  Gauge,
  Check,
  Navigation,
} from "lucide-react";

const WHATSAPP_NUMBER = "919244137353";
const BUSINESS_NAME = "Khatu Rides Travels Co.";
const DISCOUNT_PERCENT = 15;

const STEPS = [
  { id: 1, title: "Route", subtitle: "Pickup & Destination" },
  { id: 2, title: "Schedule", subtitle: "Dates & Sightseeing" },
  { id: 3, title: "Vehicle", subtitle: "Cab & Toll Check" },
  { id: 4, title: "Quote", subtitle: "10% Off Summary" },
] as const;

export default function TourPackageCalculator() {
  // Multi-step Wizard State
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 1: Origin & Destination State
  const [pickupHubId, setPickupHubId] = useState<string>("korba");
  const selectedPickupHub = useMemo(
    () => PICKUP_HUBS.find((h) => h.id === pickupHubId) ?? PICKUP_HUBS[0],
    [pickupHubId]
  );
  const [boardingPoint, setBoardingPoint] = useState<string>(
    PICKUP_HUBS[0].defaultBoardingPoints[0]
  );

  const [destinationId, setDestinationId] = useState<string>("mainpat");
  const selectedDestination = useMemo(
    () => TOUR_DESTINATIONS.find((d) => d.id === destinationId) ?? TOUR_DESTINATIONS[0],
    [destinationId]
  );

  // Step 2: Dates & Sightseeing Spots State
  const [pickupDate, setPickupDate] = useState<string>("2026-12-04");
  const [pickupTime, setPickupTime] = useState<string>("08:00");
  const [dropDate, setDropDate] = useState<string>("2026-12-06");
  const [dropTime, setDropTime] = useState<string>("20:00");

  const [selectedSpotIds, setSelectedSpotIds] = useState<string[]>(() =>
    TOUR_DESTINATIONS[0].spots.filter((s) => s.defaultSelected).map((s) => s.id)
  );

  // Step 3: Vehicle & Toll Selection State
  const [vehicleId, setVehicleId] = useState<"dzire" | "ertiga" | "crysta">("dzire");
  const [hasToll, setHasToll] = useState<boolean>(true);

  // Handlers
  const handlePickupHubChange = (newHubId: string) => {
    setPickupHubId(newHubId);
    const hub = PICKUP_HUBS.find((h) => h.id === newHubId);
    if (hub && hub.defaultBoardingPoints.length > 0) {
      setBoardingPoint(hub.defaultBoardingPoints[0]);
    }
    const route = HIGHWAY_DISTANCE_MATRIX[newHubId]?.[destinationId];
    if (route) {
      setHasToll(route.hasToll);
    }
  };

  const handleDestinationChange = (newDestId: string) => {
    setDestinationId(newDestId);
    const dest = TOUR_DESTINATIONS.find((d) => d.id === newDestId);
    if (dest) {
      setSelectedSpotIds(dest.spots.filter((s) => s.defaultSelected).map((s) => s.id));
    }
    const route = HIGHWAY_DISTANCE_MATRIX[pickupHubId]?.[newDestId];
    if (route) {
      setHasToll(route.hasToll);
    }
  };

  const toggleSpot = (spotId: string) => {
    setSelectedSpotIds((prev) =>
      prev.includes(spotId) ? prev.filter((id) => id !== spotId) : [...prev, spotId]
    );
  };

  // Core Pricing & Distance Calculation Engine
  const calculation = useMemo(() => {
    const start = new Date(`${pickupDate}T${pickupTime || "08:00"}`);
    const end = new Date(`${dropDate}T${dropTime || "20:00"}`);

    const startDay = new Date(pickupDate);
    const endDay = new Date(dropDate);
    const diffDays = Math.round((endDay.getTime() - startDay.getTime()) / (1000 * 60 * 60 * 24));
    const totalDays = Math.max(1, diffDays + 1);

    const dropHour = parseInt((dropTime || "20:00").split(":")[0], 10);
    const lateNightExtra = !isNaN(dropHour) && dropHour >= 22 ? 1 : 0;
    const totalNights = Math.max(0, totalDays - 1 + lateNightExtra);

    const isInvalidDateRange = !isNaN(start.getTime()) && !isNaN(end.getTime()) && end < start;

    const highwayInfo = HIGHWAY_DISTANCE_MATRIX[pickupHubId]?.[destinationId] ?? {
      oneWayKm: 200,
      hasToll: true,
      routeNote: "Standard National Highway Corridor",
    };

    const upKm = highwayInfo.oneWayKm;
    const downKm = highwayInfo.oneWayKm;

    const localCircuitKm = selectedDestination.spots
      .filter((s) => selectedSpotIds.includes(s.id))
      .reduce((sum, s) => sum + s.circuitKm, 0);

    const rawTotalKm = upKm + downKm + localCircuitKm + PRICING_CONSTANTS.BUFFER_KM;

    const dailyMinSlab = selectedDestination.isOutOfState
      ? PRICING_CONSTANTS.MIN_DAILY_KM_OUT_OF_STATE
      : PRICING_CONSTANTS.MIN_DAILY_KM_INTRA_STATE;
    const minGuaranteedKm = totalDays * dailyMinSlab;

    // Included Package KM Limit
    const includedKmLimit = Math.max(rawTotalKm, minGuaranteedKm);

    const vehicle = VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0];

    // Internal Base Fare Calculation (Kept confidential from itemized UI)
    const runningKmCost = includedKmLimit * vehicle.perKmRate;
    const vehicleRentCost = totalDays * vehicle.perDayRent;
    const driverFoodingCost = totalDays * PRICING_CONSTANTS.DRIVER_FOODING_PER_DAY;
    const nightHaltCost = totalNights * PRICING_CONSTANTS.NIGHT_HALT_PER_NIGHT;
    const tollCost = hasToll
      ? Math.round(includedKmLimit * PRICING_CONSTANTS.TOLL_MULTIPLIER_PER_KM)
      : 0;

    const standardTotal =
      runningKmCost + vehicleRentCost + driverFoodingCost + nightHaltCost + tollCost;

    // 10% Instant Discount Calculation
    const discountAmount = Math.round((standardTotal * DISCOUNT_PERCENT) / 100);
    const payableTotal = standardTotal - discountAmount;

    return {
      totalDays,
      totalNights,
      isInvalidDateRange,
      highwayInfo,
      upKm,
      includedKmLimit,
      vehicle,
      standardTotal,
      discountAmount,
      payableTotal,
    };
  }, [
    pickupDate,
    pickupTime,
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

  const whatsappBookingUrl = useMemo(() => {
    const msg = [
      `Hello ${BUSINESS_NAME}, I would like to book this Tour Package:`,
      ``,
      `• Pickup City: ${selectedPickupHub.name} (${boardingPoint})`,
      `• Destination: ${selectedDestination.name}`,
      `• Departure: ${pickupDate} at ${pickupTime}`,
      `• Return: ${dropDate} at ${dropTime} (${calculation.totalDays} Days / ${calculation.totalNights} Nights)`,
      `• Selected Cab: ${calculation.vehicle.name} (${calculation.vehicle.subtitle})`,
      `• Sightseeing Spots: ${selectedSpotNames.join(", ") || "Standard Sightseeing"}`,
      `• Included KM Limit: ${calculation.includedKmLimit} km (Extra km @ ₹${calculation.vehicle.perKmRate}/km)`,
      `• Highway Toll: ${hasToll ? "Included" : "Not Applicable"}`,
      `• Standard Package Price: ₹${calculation.standardTotal.toLocaleString("en-IN")}`,
      `• Instant Discount (${DISCOUNT_PERCENT}% OFF): -₹${calculation.discountAmount.toLocaleString("en-IN")}`,
      `• Final Payable Fare: ₹${calculation.payableTotal.toLocaleString("en-IN")}`,
      ``,
      `Please confirm cab availability and booking details.`,
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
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

  const goNext = () => {
    if (currentStep === 2 && calculation.isInvalidDateRange) return;
    setCurrentStep((prev) => Math.min(4, prev + 1));
  };

  const goBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  return (
    <section className="mx-auto max-w-4xl px-3 py-6 sm:px-6 sm:py-10">
      {/* APP-STYLE HEADER & LIVE ROUTE PILL */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-orange-800">
            <Sparkles className="h-3.5 w-3.5 text-orange-600" /> Instant Tour Fare Estimator
          </div>
          <h2 className="mt-1.5 text-xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Plan Your Outstation Tour Package
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-xs sm:self-auto">
          <Navigation className="h-3.5 w-3.5 text-orange-500" />
          <span>{selectedPickupHub.name}</span>
          <ArrowRight className="h-3 w-3 text-slate-400" />
          <span className="text-orange-600">{selectedDestination.name.split("(")[0].trim()}</span>
        </div>
      </div>

      {/* MOBILE & DESKTOP APP STEPPER BAR */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs sm:p-4">
        <div className="grid grid-cols-4 gap-2">
          {STEPS.map((step) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            const canJump = step.id < currentStep || !calculation.isInvalidDateRange;

            return (
              <button
                key={step.id}
                type="button"
                disabled={!canJump}
                onClick={() => canJump && setCurrentStep(step.id)}
                className={[
                  "flex flex-col items-center rounded-xl px-2 py-2.5 text-center transition-all duration-200 sm:flex-row sm:justify-start sm:gap-3 sm:px-3.5 sm:text-left",
                  isCurrent
                    ? "bg-slate-900 text-white shadow-sm"
                    : isCompleted
                    ? "bg-orange-50 text-orange-900 hover:bg-orange-100"
                    : "bg-slate-50 text-slate-400",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black",
                    isCurrent
                      ? "bg-orange-500 text-white"
                      : isCompleted
                      ? "bg-orange-500 text-white"
                      : "bg-slate-200 text-slate-500",
                  ].join(" ")}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : step.id}
                </span>

                <div className="mt-1 sm:mt-0">
                  <p className="text-[11px] font-black uppercase tracking-wide sm:text-xs">
                    {step.title}
                  </p>
                  <p
                    className={[
                      "hidden text-[10px] font-medium md:block",
                      isCurrent ? "text-slate-300" : "text-slate-500",
                    ].join(" ")}
                  >
                    {step.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN APP CARD CONTAINER */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
        {/* =====================================================
            STEP 1: PICKUP & DESTINATION SELECTION
        ===================================================== */}
        {currentStep === 1 && (
          <div className="space-y-6 p-5 sm:p-8">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-black uppercase tracking-wider text-orange-600">
                Step 1 of 4
              </span>
              <h3 className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">
                Where Are You Starting &amp; Traveling To?
              </h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Select your pickup city in Chhattisgarh and your desired holiday or pilgrimage
                destination.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* Pickup City */}
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-wider text-slate-600">
                  Pickup City (Chhattisgarh Hubs)
                </label>
                <select
                  value={pickupHubId}
                  onChange={(e) => handlePickupHubChange(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-sm font-bold text-slate-900 transition focus:border-orange-500 focus:bg-white focus:outline-none"
                >
                  <optgroup label="Chhattisgarh Major One-Way Hubs">
                    {PICKUP_HUBS.filter((h) => h.isPrimaryHub).map((hub) => (
                      <option key={hub.id} value={hub.id}>
                        {hub.name} — {hub.badge}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Other Connected Transit Hubs">
                    {PICKUP_HUBS.filter((h) => !h.isPrimaryHub).map((hub) => (
                      <option key={hub.id} value={hub.id}>
                        {hub.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Boarding Point */}
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-wider text-slate-600">
                  Boarding / Pickup Location
                </label>
                <select
                  value={boardingPoint}
                  onChange={(e) => setBoardingPoint(e.target.value)}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-sm font-bold text-slate-900 transition focus:border-orange-500 focus:bg-white focus:outline-none"
                >
                  {selectedPickupHub.defaultBoardingPoints.map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                  <option value="Doorstep Home / Hotel Pickup">Doorstep Home / Hotel Pickup</option>
                </select>
              </div>
            </div>

            {/* Destination */}
            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-wider text-slate-600">
                Select Tour Destination
              </label>
              <select
                value={destinationId}
                onChange={(e) => handleDestinationChange(e.target.value)}
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-sm font-bold text-slate-900 transition focus:border-orange-500 focus:bg-white focus:outline-none"
              >
                <optgroup label="Chhattisgarh & MP Hill / Heritage Circuits">
                  {TOUR_DESTINATIONS.filter((d) => !d.isOutOfState || d.id === "amarkantak").map(
                    (dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.name} ({dest.state})
                      </option>
                    )
                  )}
                </optgroup>
                <optgroup label="Out-of-Chhattisgarh Pilgrimage & Holiday Circuits">
                  {TOUR_DESTINATIONS.filter((d) => d.isOutOfState && d.id !== "amarkantak").map(
                    (dest) => (
                      <option key={dest.id} value={dest.id}>
                        {dest.name} ({dest.state})
                      </option>
                    )
                  )}
                </optgroup>
              </select>

              <div className="mt-3 flex items-center gap-2 rounded-2xl border border-orange-100 bg-orange-50/70 px-4 py-3 text-xs font-semibold text-slate-700">
                <MapPin className="h-4 w-4 shrink-0 text-orange-600" />
                <span>
                  Preferred Highway Route: <strong>{calculation.highwayInfo.routeNote}</strong>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            STEP 2: TRAVEL DATES & SIGHTSEEING SPOTS
        ===================================================== */}
        {currentStep === 2 && (
          <div className="space-y-6 p-5 sm:p-8">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-black uppercase tracking-wider text-orange-600">
                Step 2 of 4
              </span>
              <h3 className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">
                Choose Travel Dates &amp; Sightseeing Spots
              </h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Set your departure and return schedule, then select the attractions you want to
                visit in {selectedDestination.name}.
              </p>
            </div>

            {/* Date & Time Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                  <Calendar className="h-4 w-4 text-orange-500" /> Departure Date &amp; Time
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800">
                  <Clock className="h-4 w-4 text-orange-500" /> Return / Drop Date &amp; Time
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="date"
                    value={dropDate}
                    min={pickupDate}
                    onChange={(e) => setDropDate(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="time"
                    value={dropTime}
                    onChange={(e) => setDropTime(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {calculation.isInvalidDateRange && (
              <div className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Return date and time cannot be earlier than your departure schedule.
              </div>
            )}

            {/* Sightseeing Spots Multi-Select */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-wider text-slate-600">
                  Included Sightseeing Attractions
                </label>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-bold text-white">
                  {calculation.totalDays} Days / {calculation.totalNights} Nights Trip
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {selectedDestination.spots.map((spot) => {
                  const checked = selectedSpotIds.includes(spot.id);
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => toggleSpot(spot.id)}
                      className={[
                        "flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all",
                        checked
                          ? "border-orange-400 bg-orange-50/90 text-slate-900 shadow-xs"
                          : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100",
                      ].join(" ")}
                    >
                      <span className="text-xs font-bold leading-snug">{spot.name}</span>
                      <span
                        className={[
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                          checked
                            ? "border-orange-500 bg-orange-500 text-white"
                            : "border-slate-300 bg-white text-transparent",
                        ].join(" ")}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            STEP 3: CAB SELECTION & HIGHWAY TOLL CONFIRMATION
        ===================================================== */}
        {currentStep === 3 && (
          <div className="space-y-6 p-5 sm:p-8">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-black uppercase tracking-wider text-orange-600">
                Step 3 of 4
              </span>
              <h3 className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">
                Select Your AC Cab &amp; Highway Toll Preference
              </h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Choose a comfortable vehicle for your group size and confirm highway toll
                inclusion.
              </p>
            </div>

            {/* Cab Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              {VEHICLES.map((v) => {
                const active = v.id === vehicleId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVehicleId(v.id)}
                    className={[
                      "relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all",
                      active
                        ? "border-slate-900 bg-slate-900 text-white shadow-md ring-2 ring-orange-400"
                        : "border-slate-200 bg-slate-50 text-slate-800 hover:border-orange-300 hover:bg-white",
                    ].join(" ")}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={[
                            "flex h-9 w-9 items-center justify-center rounded-xl",
                            active ? "bg-orange-500 text-white" : "bg-white text-slate-700 border border-slate-200",
                          ].join(" ")}
                        >
                          <CarFront className="h-5 w-5" />
                        </span>

                        {active && (
                          <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-[10px] font-black uppercase text-white">
                            Selected
                          </span>
                        )}
                      </div>

                      <h4 className="mt-3 text-base font-black">{v.name}</h4>
                      <p
                        className={[
                          "text-xs font-semibold",
                          active ? "text-orange-300" : "text-slate-500",
                        ].join(" ")}
                      >
                        {v.subtitle}
                      </p>
                    </div>

                    <div
                      className={[
                        "mt-4 space-y-1 border-t pt-3 text-[11px]",
                        active ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-600",
                      ].join(" ")}
                    >
                      <p>• Capacity: {v.seats}</p>
                      <p>• Luggage: {v.luggage}</p>
                      <p className="font-bold">• Extra KM Rate: ₹{v.perKmRate}/km</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Inline App-Style Toll Confirmation Card */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Receipt className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-black text-slate-900 sm:text-base">
                    Does Your Route Include Highway Tolls?
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Corridor:{" "}
                    <strong>
                      {selectedPickupHub.name} to {selectedDestination.name}
                    </strong>{" "}
                    ({calculation.highwayInfo.routeNote}). Select &ldquo;Yes&rdquo; for a
                    hassle-free all-inclusive toll package, or &ldquo;No&rdquo; for toll-free
                    local routes.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setHasToll(true)}
                      className={[
                        "flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-black transition",
                        hasToll
                          ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
                      ].join(" ")}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 ${hasToll ? "text-orange-400" : "text-slate-400"}`}
                      />
                      Yes, Include Tolls
                    </button>

                    <button
                      type="button"
                      onClick={() => setHasToll(false)}
                      className={[
                        "flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-black transition",
                        !hasToll
                          ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
                      ].join(" ")}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 ${!hasToll ? "text-orange-400" : "text-slate-400"}`}
                      />
                      No Toll Route
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            STEP 4: FINAL QUOTE SUMMARY WITH 10% DISCOUNT
        ===================================================== */}
        {currentStep === 4 && (
          <div className="p-5 sm:p-8">
            <div className="overflow-hidden rounded-3xl bg-slate-900 text-white shadow-xl">
              {/* Top Offer Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-slate-950">
                <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider">
                  <Tag className="h-4 w-4" /> Special Online Booking Offer Applied
                </span>
                <span className="rounded-full bg-slate-950 px-3 py-0.5 text-[11px] font-black text-amber-400">
                  {DISCOUNT_PERCENT}% INSTANT DISCOUNT
                </span>
              </div>

              <div className="space-y-6 p-5 sm:p-8">
                {/* Route & Duration Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-orange-400">
                      Your Custom Tour Package
                    </p>
                    <h3 className="mt-1 text-2xl font-black sm:text-3xl">
                      {selectedPickupHub.name} → {selectedDestination.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Pickup: {boardingPoint} • {pickupDate} ({pickupTime}) to {dropDate} (
                      {dropTime})
                    </p>
                  </div>

                  <div className="self-start rounded-2xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-left sm:text-right">
                    <p className="text-[11px] font-bold uppercase text-slate-400">Duration &amp; Cab</p>
                    <p className="text-sm font-black text-white">
                      {calculation.totalDays} Days / {calculation.totalNights} Nights
                    </p>
                    <p className="text-xs font-semibold text-orange-400">
                      {calculation.vehicle.name}
                    </p>
                  </div>
                </div>

                {/* Package Distance Limit & Extra KM Policy (No Internal Rent/Fooding Split) */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
                      <Gauge className="h-4 w-4 text-orange-400" /> Included Distance Limit
                    </div>
                    <p className="mt-1.5 text-2xl font-black text-white">
                      {calculation.includedKmLimit.toLocaleString("en-IN")} km
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Covers round-trip highway travel + {selectedSpotIds.length} selected
                      sightseeing spots.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400">
                      <CarFront className="h-4 w-4 text-orange-400" /> Extra KM Charge (After Limit)
                    </div>
                    <p className="mt-1.5 text-2xl font-black text-orange-400">
                      ₹{calculation.vehicle.perKmRate} / km
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Applicable only if total trip reading exceeds{" "}
                      {calculation.includedKmLimit.toLocaleString("en-IN")} km.
                    </p>
                  </div>
                </div>

                {/* Package Inclusions Summary */}
                <div className="rounded-2xl border border-slate-800 bg-slate-800/40 p-4 text-xs text-slate-300">
                  <p className="font-black uppercase tracking-wider text-slate-200">
                    Package Inclusions
                  </p>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                      Private AC {calculation.vehicle.name} ({calculation.vehicle.seats})
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                      Driver Allowance &amp; Night Stay Included
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                      {hasToll ? "Highway Toll Taxes Included" : "Toll-Free Route Selected"}
                    </p>
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-green-400" />
                      Doorstep Pickup &amp; Drop ({selectedPickupHub.name})
                    </p>
                  </div>
                </div>

                {/* Pricing & 10% Discount Calculation */}
                <div className="space-y-2.5 rounded-2xl border border-slate-700/80 bg-slate-950/60 p-5">
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>Standard Package Fare</span>
                    <span className="font-bold line-through">
                      ₹{calculation.standardTotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm font-bold text-green-400">
                    <span>Instant Online Discount ({DISCOUNT_PERCENT}% OFF)</span>
                    <span>- ₹{calculation.discountAmount.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="flex items-end justify-between border-t border-slate-800 pt-3">
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-slate-300">
                        Total Payable Package Fare
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Transparent pricing • Zero hidden charges
                      </p>
                    </div>
                    <p className="text-3xl font-black text-amber-400 sm:text-4xl">
                      ₹{calculation.payableTotal.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                {/* Direct WhatsApp Booking Button */}
                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-green-600 px-6 py-4 text-sm font-black text-white shadow-lg transition hover:bg-green-500 active:scale-[0.99] sm:text-base"
                >
                  <Send className="h-4 w-4" /> Confirm &amp; Lock This Offer on WhatsApp
                </a>

                <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-green-400" /> Verified Highway Chauffeur
                  • 24/7 Trip Assistance
                </p>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            BOTTOM WIZARD NAVIGATION BAR (APP FOOTER CONTROLS)
        ===================================================== */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-8">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-black uppercase tracking-wide text-slate-700 transition hover:bg-slate-100 active:scale-95 sm:px-5 sm:py-3"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          ) : (
            <span className="text-xs font-semibold text-slate-400">
              Takes less than 30 seconds
            </span>
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={goNext}
              disabled={currentStep === 2 && calculation.isInvalidDateRange}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-black uppercase tracking-wide text-white shadow-md transition hover:bg-orange-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:px-7 sm:py-3"
            >
              {currentStep === 3 ? "Calculate Final Fare" : "Next Step"}{" "}
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-black uppercase tracking-wide text-slate-700 transition hover:bg-slate-100"
            >
              Recalculate New Trip
            </button>
          )}
        </div>
      </div>
    </section>
  );
}