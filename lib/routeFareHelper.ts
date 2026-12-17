// lib/routeFareHelper.ts

import {
  calculateFare,
  VEHICLES,
  type VehicleType,
} from "@/lib/fareCalculator"; // <-- Yahan apni central fare engine file ka exact path rakhein

export interface RouteFareSummary {
  hasVerifiedDistance: boolean;
  distanceKm: number;
  distanceLabel: string;
  durationLabel: string;
  highwayCorridor: string;
  startingFare: number; // Maruti Dzire One-Way B2C Final Fare
  startingFareFormatted: string; // e.g., "₹2,900"
  faresByVehicle: {
    sedan: { label: string; oneWay: number; roundTrip: number };
    ertiga: { label: string; oneWay: number; roundTrip: number };
    crysta: { label: string; oneWay: number; roundTrip: number };
  };
  highFare: number; // Toyota Innova Crysta One-Way Final Fare
  tollNote: string;
}

type KnownRouteSpec = {
  km: number;
  duration: string;
  highway: string;
};

/**
 * Verified one-way road distances (in KM) across Chhattisgarh & interstate hubs.
 * Keys are sorted alphabetically ("cityA__cityB") so both directions work automatically.
 */
export const VERIFIED_ROUTE_SPECS: Record<string, KnownRouteSpec> = {
  // --- KORBA CORRIDORS ---
  "korba__raipur": { km: 205, duration: "4 - 4.5 hrs", highway: "via Champa, Bilaspur & NH-130" },
  "korba__raipur-airport": { km: 215, duration: "4.5 hrs", highway: "via Bilaspur & Nava Raipur" },
  "bilaspur__korba": { km: 100, duration: "2 - 2.5 hrs", highway: "via Pali–Katghora or Champa" },
  "bilaspur-airport__korba": { km: 112, duration: "2.5 hrs", highway: "via Katghora & Chakarbhata" },
  "korba__raigarh": { km: 120, duration: "2.5 - 3 hrs", highway: "via Sakti & Kharsia (NH-49)" },
  "ambikapur__korba": { km: 182, duration: "4 - 4.5 hrs", highway: "via Katghora & Udaipur (NH-130)" },
  "ambikapur-airport__korba": { km: 175, duration: "4 hrs", highway: "via Katghora & Darima" },
  "jharsuguda__korba": { km: 180, duration: "4 - 4.5 hrs", highway: "via Kharsia, Raigarh & Belpahar" },
  "jharsuguda-airport__korba": { km: 185, duration: "4 - 4.5 hrs", highway: "via Raigarh & Brajrajnagar" },
  "bhilai__korba": { km: 240, duration: "5 - 5.5 hrs", highway: "via Bilaspur & Raipur NH-130" },
  "durg__korba": { km: 245, duration: "5 - 5.5 hrs", highway: "via Bilaspur & Raipur NH-130" },
  "jagdalpur__korba": { km: 495, duration: "10 - 10.5 hrs", highway: "via Bilaspur, Raipur & Keshkal (NH-30)" },
  "korba__mainpat": { km: 165, duration: "3.5 - 4 hrs", highway: "via Katghora, Pasan & Udaipur" },
  "amarkantak__korba": { km: 145, duration: "3.5 hrs", highway: "via Katghora, Pali & Pendra Road" },
  "dipka__korba": { km: 40, duration: "1 hr", highway: "via Darri & Gevra Road" },
  "gevra__korba": { km: 35, duration: "50 mins", highway: "via Darri Barrage Road" },
  "champa__korba": { km: 42, duration: "1 hr", highway: "via Sarvamangala & Urga" },
  "katghora__korba": { km: 36, duration: "50 mins", highway: "via Chhuri & Gopalpur" },
  "korba__sambalpur": { km: 230, duration: "5 - 5.5 hrs", highway: "via Raigarh & Jharsuguda" },
  "korba__ranchi": { km: 430, duration: "8.5 - 9.5 hrs", highway: "via Ambikapur, Jashpur & Gumla (NH-43)" },
  "korba__varanasi": { km: 505, duration: "10.5 - 11.5 hrs", highway: "via Ambikapur, Renukoot & Robertsganj" },
  "ayodhya__korba": { km: 685, duration: "14 - 15 hrs", highway: "via Ambikapur, Varanasi & Sultanpur" },
  "garhwa__korba": { km: 310, duration: "7 - 7.5 hrs", highway: "via Katghora, Ambikapur & Ramanujganj" },

  // --- RAIPUR & RAIPUR AIRPORT CORRIDORS ---
  "bilaspur__raipur": { km: 122, duration: "2 - 2.5 hrs", highway: "via Simga & NH-130" },
  "bilaspur__raipur-airport": { km: 132, duration: "2.5 hrs", highway: "via NH-130 & Nava Raipur" },
  "bhilai__raipur": { km: 35, duration: "45 - 60 mins", highway: "via Tatibandh & NH-53" },
  "bhilai__raipur-airport": { km: 48, duration: "1 - 1.25 hrs", highway: "via Ring Road & Mana" },
  "durg__raipur": { km: 42, duration: "1 hr", highway: "via Bhilai & NH-53" },
  "durg__raipur-airport": { km: 55, duration: "1.25 hrs", highway: "via NH-53 & Mana" },
  "raigarh__raipur": { km: 250, duration: "5 - 5.5 hrs", highway: "via Saraipali & Mahasamund (NH-53)" },
  "raigarh__raipur-airport": { km: 245, duration: "5 hrs", highway: "via Arang & Mahasamund (NH-53)" },
  "ambikapur__raipur": { km: 338, duration: "6.5 - 7 hrs", highway: "via Bilaspur & Katghora (NH-130)" },
  "ambikapur__raipur-airport": { km: 348, duration: "7 hrs", highway: "via Bilaspur & Nava Raipur" },
  "jagdalpur__raipur": { km: 300, duration: "6 - 6.5 hrs", highway: "via Dhamtari, Kanker & Keshkal (NH-30)" },
  "jagdalpur__raipur-airport": { km: 295, duration: "6 hrs", highway: "via Abhanpur & NH-30" },
  "dhamtari__raipur": { km: 80, duration: "1.5 - 2 hrs", highway: "via Abhanpur & NH-30" },
  "dhamtari__raipur-airport": { km: 72, duration: "1.5 hrs", highway: "via Abhanpur & Mana" },
  "rajnandgaon__raipur": { km: 75, duration: "1.5 hrs", highway: "via Durg-Bhilai (NH-53)" },
  "rajnandgaon__raipur-airport": { km: 88, duration: "1.75 hrs", highway: "via NH-53 & Mana" },
  "kawardha__raipur": { km: 118, duration: "2.5 hrs", highway: "via Simga & Bemetara" },
  "jharsuguda__raipur": { km: 320, duration: "6.5 - 7 hrs", highway: "via Saraipali, Bargarh & Sambalpur" },
  "jharsuguda-airport__raipur": { km: 325, duration: "6.5 - 7 hrs", highway: "via NH-53 & Sambalpur" },
  "raipur__sambalpur": { km: 270, duration: "5 - 5.5 hrs", highway: "via Saraipali & Bargarh (NH-53)" },
  "nagpur__raipur": { km: 285, duration: "5.5 - 6 hrs", highway: "via Rajnandgaon, Gondia & Bhandara (NH-53)" },
  "nagpur__raipur-airport": { km: 295, duration: "6 hrs", highway: "via NH-53" },
  "raipur__ranchi": { km: 560, duration: "11 - 12 hrs", highway: "via Bilaspur, Ambikapur & Gumla" },
  "garhwa__raipur": { km: 490, duration: "10 - 11 hrs", highway: "via Bilaspur, Ambikapur & Ramanujganj" },

  // --- BILASPUR, AMBIKAPUR & RAIGARH CORRIDORS ---
  "ambikapur__bilaspur": { km: 222, duration: "4.5 - 5 hrs", highway: "via Katghora & Udaipur (NH-130)" },
  "bilaspur__raigarh": { km: 145, duration: "3 - 3.5 hrs", highway: "via Janjgir, Champa & Sakti (NH-49)" },
  "bilaspur__jagdalpur": { km: 415, duration: "8.5 - 9 hrs", highway: "via Raipur, Dhamtari & Kanker" },
  "ambikapur__raigarh": { km: 212, duration: "4.5 - 5 hrs", highway: "via Sitapur & Pathalgaon" },
  "ambikapur__mainpat": { km: 50, duration: "1.25 - 1.5 hrs", highway: "via Darima & Kamleshwarpur" },
  "ambikapur__varanasi": { km: 332, duration: "7.5 - 8.5 hrs", highway: "via Wadrafnagar, Renukoot & Robertsganj" },
  "ambikapur__prayagraj": { km: 418, duration: "9 - 10 hrs", highway: "via Renukoot & Mirzapur" },
  "ambikapur__ayodhya": { km: 510, duration: "10.5 - 11.5 hrs", highway: "via Varanasi & Sultanpur" },
  "ambikapur__ranchi": { km: 315, duration: "6.5 - 7.5 hrs", highway: "via Jashpur & Gumla (NH-43)" },
  "ambikapur__garhwa": { km: 150, duration: "3.5 - 4 hrs", highway: "via Balrampur & Ramanujganj (NH-343)" },
  "jharsuguda__raigarh": { km: 72, duration: "1.5 - 2 hrs", highway: "via Belpahar & Brajrajnagar (NH-49)" },
  "jharsuguda-airport__raigarh": { km: 76, duration: "1.75 hrs", highway: "via Brajrajnagar" },
  "raigarh__sambalpur": { km: 118, duration: "2.5 - 3 hrs", highway: "via Bargarh / Jharsuguda" },
  "raigarh__rourkela": { km: 185, duration: "4 - 4.5 hrs", highway: "via Sundargarh & Jharsuguda" },
};

function normalizeSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

/**
 * Computes exact customer fares using Khatu Rides' central fare engine
 * for Sedan (Dzire), Ertiga, and Innova Crysta on any route.
 */
export function getRouteFareSummary(
  originSlugOrName: string,
  destinationSlugOrName: string,
  originDisplayName: string,
  destinationDisplayName: string,
  explicitKm?: number
): RouteFareSummary | null {
  const s1 = normalizeSlug(originSlugOrName);
  const s2 = normalizeSlug(destinationSlugOrName);
  const lookupKey = [s1, s2].sort().join("__");
  const spec = VERIFIED_ROUTE_SPECS[lookupKey];

  const km = explicitKm ?? spec?.km;
  if (!km || km <= 0) {
    return null;
  }

  const computeForVehicle = (vehicleType: VehicleType) => {
    const oneWayRes = calculateFare({
      distance: km,
      vehicleType,
      bookingType: "oneway",
      pickup: originDisplayName,
      drop: destinationDisplayName,
    });

    const roundTripRes = calculateFare({
      distance: km,
      vehicleType,
      bookingType: "roundtrip",
      pickup: originDisplayName,
      drop: destinationDisplayName,
    });

    return {
      label: VEHICLES[vehicleType].label,
      oneWay: oneWayRes.finalFare,
      roundTrip: roundTripRes.finalFare,
    };
  };

  const sedan = computeForVehicle("sedan");
  const ertiga = computeForVehicle("ertiga");
  const crysta = computeForVehicle("crysta");

  return {
    hasVerifiedDistance: true,
    distanceKm: km,
    distanceLabel: `Approx. ${km} km`,
    durationLabel:
      spec?.duration ??
      `Approx. ${Math.max(1, Math.round((km / 50) * 10) / 10)} hrs`,
    highwayCorridor: spec?.highway ?? "via NH Highway Corridor",
    startingFare: sedan.oneWay,
    startingFareFormatted: formatINR(sedan.oneWay),
    faresByVehicle: {
      sedan,
      ertiga,
      crysta,
    },
    highFare: crysta.oneWay,
    tollNote:
      "Zero return fare on one-way drops • 10% B2C base discount applied • No hidden charges",
  };
}