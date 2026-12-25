// app/sitemap.ts

import type { MetadataRoute } from "next";

const siteUrl = "https://khaturidescg.in";

// ==========================================
// 1. MASTER DATA LISTS (SYNCED WITH PAGE ROUTES)
// ==========================================

// Top 8 Core Revenue & Lead Generation Hubs
const CORE_GROWTH_HUBS = [
  "Raipur",
  "Korba",
  "Bilaspur",
  "Ambikapur",
  "Raigarh",
  "Jharsuguda",
  "Jagdalpur",
  "Sambalpur",
];

// Full Network Hubs (Synced with app/cab-service, app/airport-taxi & app/taxi-service-in-[city])
const HUBS = [
  ...CORE_GROWTH_HUBS,
  "Naya Raipur",
  "Durg",
  "Bhilai",
  "Rajnandgaon",
  "Champa",
  "Kharsia",
  "Katghora",
  "Dipka",
  "Gevra",
  "Kusmunda",
  "Balco",
  "Jamnipali",
  "Uslapur",
  "Janjgir",
  "Sakti",
  "Dhamtari",
  "Mahasamund",
  "Kawardha",
  "Kanker",
  "Kondagaon",
  "Dantewada",
  "Surajpur",
  "Bishrampur",
  "Ramanujganj",
  "Ranchi",
  "Garhwa",
  "Daltonganj",
  "Patna",
  "Gaya",
  "Sasaram",
  "Aurangabad",
  "Varanasi",
  "Renukoot",
  "Prayagraj",
  "Ayodhya",
  "Nagpur",
  "Jabalpur",
  "Ujjain",
  "Rourkela",
];

// 5 Synced Regional & Interstate Airports
const AIRPORTS = [
  "raipur-airport",
  "bilaspur-airport",
  "jharsuguda-airport",
  "ambikapur-airport",
  "ranchi-airport",
];

// Tourist & Pilgrimage Origins + Destinations
const TOURIST_ORIGINS = [
  "raipur",
  "korba",
  "bilaspur",
  "ambikapur",
  "raigarh",
  "jharsuguda",
  "jagdalpur",
  "sambalpur",
  "durg",
  "bhilai",
];

const TOURIST_DESTS = [
  "mainpat",
  "chitrakote",
  "tirathgarh",
  "dongargarh",
  "bhoramdeo",
  "amarkantak",
  "sirpur",
  "ratanpur",
  "bastar",
  "deoghar",
  "ujjain",
  "ayodhya",
  "varanasi",
];

// Outstation Origins + Interstate Destinations
const OUTSTATION_ORIGINS = [
  "raipur",
  "korba",
  "bilaspur",
  "ambikapur",
  "raigarh",
  "jharsuguda",
  "jagdalpur",
  "sambalpur",
  "durg",
  "bhilai",
];

const OUTSTATION_DESTS = [
  "nagpur",
  "gondia",
  "jabalpur",
  "ujjain",
  "ranchi",
  "garhwa",
  "daltonganj",
  "jharsuguda",
  "sambalpur",
  "rourkela",
  "bhubaneswar",
  "varanasi",
  "renukoot",
  "prayagraj",
  "ayodhya",
  "patna",
  "gaya",
  "sasaram",
];

// Synced 28 Local Rental, Corporate & Wedding Hubs
const SERVICE_CITY_SLUGS = [
  "korba",
  "raipur",
  "naya-raipur",
  "bilaspur",
  "ambikapur",
  "raigarh",
  "jagdalpur",
  "jharsuguda",
  "sambalpur",
  "durg",
  "bhilai",
  "rajnandgaon",
  "champa",
  "janjgir",
  "kharsia",
  "katghora",
  "dipka",
  "gevra",
  "kusmunda",
  "balco",
  "uslapur",
  "sakti",
  "surajpur",
  "bishrampur",
  "garhwa",
  "daltonganj",
  "ranchi",
  "varanasi",
];

// One-Way Core Cities (All 8 Core Hubs + Major Interstate Hubs)
const ONE_WAY_CITIES = [
  "raipur",
  "korba",
  "bilaspur",
  "ambikapur",
  "raigarh",
  "jharsuguda",
  "jagdalpur",
  "sambalpur",
  "naya-raipur",
  "durg",
  "bhilai",
  "uslapur",
  "balco",
  "dipka",
  "champa",
  "ranchi",
  "garhwa",
  "varanasi",
  "prayagraj",
  "ayodhya",
  "nagpur",
  "jabalpur",
  "patna",
];

// Special High-Intent Tour Package Slugs
const CUSTOM_TOUR_SLUGS = [
  "tour-package-chhattisgarh",
  "chhattisgarh-darshan-package",
  "korba-to-mainpat-tour",
  "ambikapur-to-mainpat-tour",
  "raipur-to-jagdalpur-bastar-tour",
  "bilaspur-to-amarkantak-tour",
  "korba-to-amarkantak-tour",
  "raipur-to-ayodhya",
  "chhattisgarh-to-ujjain-mahakal-tour",
  "chhattisgarh-to-varanasi-kashi-tour",
];

// Programmatic Page 1: /taxi-booking/[slug] (Korba <-> Raipur Localities, Hospitals & Hotels)
const TAXI_BOOKING_KORBA_SLUGS = [
  "korba",
  "bankimogra",
  "bus-stand-road",
  "transport-nagar",
  "kosabadi",
  "niharika",
  "mp-nagar",
  "ghantaghar",
  "power-house-road",
  "balco",
  "jamnipali",
  "darri",
  "dipka",
  "gevra",
  "kusmunda",
  "katghora",
  "korba-railway-station",
  "esic-hospital-korba",
  "balco-medical-centre",
  "ntpc-sanjeevani-hospital-korba",
  "korba-district-hospital",
  "krisna-hospital-korba",
  "hotel-shubham-korba",
  "hotel-royal-park-korba",
  "hotel-ritzy-korba",
  "hotel-grand-ambassador-korba",
];

const TAXI_BOOKING_RAIPUR_SLUGS = [
  "raipur",
  "raipur-airport",
  "raipur-railway-station",
  "vip-road-raipur",
  "telibandha-raipur",
  "tatibandh-raipur",
  "shankar-nagar-raipur",
  "pandri-raipur",
  "naya-raipur",
  "devendra-nagar-raipur",
  "bhatagaon-isbt-raipur",
  "aiims-raipur",
  "shree-rama-hospital-raipur",
  "nh-mmi-narayana-hospital-raipur",
  "ramkrishna-care-hospital-raipur",
  "balco-dks-bhimrao-hospital-raipur",
  "vy-hospital-raipur",
  "sayaji-hotel-raipur",
  "courtyard-by-marriott-raipur",
  "hyatt-raipur",
  "hotel-babylon-inn-raipur",
  "hotel-venington-court-raipur",
];

// Programmatic Page 2: /local-rental/[slug] (High-Intent Rental Corridors & Packages)
const LOCAL_RENTAL_CORRIDOR_SLUGS = [
  "korba-hourly-car-rental",
  "raipur-airport-car-rental",
  "bankimogra-to-aiims-raipur-rental",
  "balco-to-shree-rama-hospital-raipur-rental",
  "bus-stand-road-korba-to-vip-road-raipur-rental",
  "transport-nagar-korba-to-raipur-station-rental",
  "dipka-to-sayaji-hotel-raipur-rental",
  "jamnipali-to-aiims-raipur-rental",
  "kosabadi-to-telibandha-raipur-rental",
  "niharika-to-naya-raipur-rental",
  "raipur-to-balco-medical-centre-rental",
  "bilaspur-to-aiims-raipur-rental",
];

/* ==========================================
   2. SLUG & PRIORITY HELPERS
========================================== */

const slugify = (str: string) =>
  str
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const createRouteSlug = (from: string, to: string) =>
  `${slugify(from)}-to-${slugify(to)}`;

const CORE_HUB_SLUGS = new Set(CORE_GROWTH_HUBS.map(slugify));

const isCorePair = (a: string, b?: string) =>
  CORE_HUB_SLUGS.has(slugify(a)) || (b ? CORE_HUB_SLUGS.has(slugify(b)) : false);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const urlMap = new Map<string, MetadataRoute.Sitemap[number]>();

  const addEntry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly"
  ) => {
    const cleanPath = path === "/" ? "" : path.replace(/\/+$/, "");
    const fullUrl = `${siteUrl}${cleanPath}`;
    const existing = urlMap.get(fullUrl);
    if (!existing || (existing.priority ?? 0) < priority) {
      urlMap.set(fullUrl, {
        url: fullUrl,
        lastModified: now,
        changeFrequency,
        priority: Math.min(1, Number(priority.toFixed(2))),
      });
    }
  };

  // ==========================================
  // 3. STATIC & CORE LANDING PAGES
  // ==========================================
  addEntry("/", 1.0, "daily");
  addEntry("/fleet", 0.95, "weekly");
  addEntry("/online-taxi-booking", 0.95, "weekly");
  addEntry("/fare-calculator", 0.95, "weekly");
  addEntry("/tour-packages", 0.95, "weekly");
  addEntry("/reviews", 0.9, "weekly");
  addEntry("/destinations", 0.9, "weekly");
  addEntry("/routes", 0.9, "weekly");
  addEntry("/blog", 0.9, "weekly");
  addEntry("/about-us", 0.8, "monthly");
  addEntry("/contact-us", 0.85, "monthly");
  addEntry("/privacy-policy", 0.5, "yearly");
  addEntry("/terms-and-conditions", 0.5, "yearly");
  addEntry("/refund-policy", 0.5, "yearly");
  addEntry("/payment-terms", 0.5, "yearly");

  // Core Hub One-Way Service Pages
  for (const hub of CORE_GROWTH_HUBS) {
    addEntry(`/services/one-way-taxi-${slugify(hub)}`, 0.95, "weekly");
  }
  addEntry("/services/one-way-taxi-durg-bhilai", 0.9, "weekly");
  addEntry("/services/puri-to-raipur-cab-one-way-taxi", 0.85, "monthly");

  // High-Impression Legacy /routes/ Pages (Synced with routeDatabase)
  const verifiedLegacyRoutes = [
    "korba-to-raipur-taxi",
    "raipur-to-korba-taxi",
    "korba-to-bilaspur-taxi",
    "bilaspur-to-korba-taxi",
    "raipur-to-bilaspur-taxi",
    "bilaspur-to-raipur-taxi",
    "bilaspur-to-raipur-airport-taxi",
    "raipur-airport-to-bilaspur-taxi",
    "raipur-airport-taxi",
    "raipur-to-raigarh-taxi",
    "raigarh-to-raipur-taxi",
    "ambikapur-to-raipur-taxi",
    "ambikapur-to-raigarh-taxi",
    "ambikapur-to-raipur-airport-cab",
    "jagdalpur-to-raipur-taxi",
    "raipur-to-jagdalpur-taxi",
    "bhilai-to-raipur-taxi",
    "raipur-to-bhilai-taxi",
    "durg-to-raipur-taxi",
    "chakarbhata-airport-to-korba-taxi",
    "korba-to-chakarbhata-airport-taxi",
  ];
  for (const slug of verifiedLegacyRoutes) {
    addEntry(`/routes/${slug}`, 0.85, "weekly");
  }

  // Blog Articles
  addEntry("/blog/raipur-to-korba-taxi-fare-guide", 0.85, "monthly");
  addEntry("/blog/deoghar-sawan-yatra-taxi-service", 0.85, "monthly");

  // ==========================================
  // 4. CITY TAXI PAGES (/taxi-service-in-[city])
  // ==========================================
  for (const hub of HUBS) {
    const s = slugify(hub);
    addEntry(`/taxi-service-in-${s}`, isCorePair(s) ? 0.95 : 0.85, "weekly");
  }

  // ==========================================
  // 5. CAB SERVICE ROUTES (/cab-service/[from]-to-[to])
  // ==========================================
  for (let i = 0; i < HUBS.length; i++) {
    for (let j = 0; j < HUBS.length; j++) {
      if (i === j) continue;
      const fromSlug = slugify(HUBS[i]);
      const toSlug = slugify(HUBS[j]);
      if (isCorePair(fromSlug, toSlug)) {
        addEntry(
          `/cab-service/${createRouteSlug(fromSlug, toSlug)}`,
          CORE_HUB_SLUGS.has(fromSlug) && CORE_HUB_SLUGS.has(toSlug) ? 0.95 : 0.85,
          "weekly"
        );
      }
    }
  }

  // ==========================================
  // 6. AIRPORT TAXI ROUTES (/airport-taxi/[route])
  // ==========================================
  for (const hub of HUBS) {
    const hubSlug = slugify(hub);
    for (const airport of AIRPORTS) {
      const priority = isCorePair(hubSlug) ? 0.95 : 0.85;
      addEntry(
        `/airport-taxi/${createRouteSlug(hubSlug, airport)}`,
        priority,
        "weekly"
      );
      addEntry(
        `/airport-taxi/${createRouteSlug(airport, hubSlug)}`,
        priority,
        "weekly"
      );
    }
  }

  // ==========================================
  // 7. ONE-WAY TAXI HUBS & ROUTES (/one-way-taxi/[slug])
  // ==========================================
  for (const city of ONE_WAY_CITIES) {
    addEntry(
      `/one-way-taxi/${city}`,
      isCorePair(city) ? 0.95 : 0.9,
      "weekly"
    );
  }
  for (const origin of ONE_WAY_CITIES) {
    for (const dest of ONE_WAY_CITIES) {
      if (origin !== dest && isCorePair(origin, dest)) {
        addEntry(
          `/one-way-taxi/${createRouteSlug(origin, dest)}`,
          CORE_HUB_SLUGS.has(origin) && CORE_HUB_SLUGS.has(dest) ? 0.95 : 0.85,
          "weekly"
        );
      }
    }
  }

  // ==========================================
  // 8. CORPORATE, LOCAL CAR RENTAL & WEDDING PAGES
  // ==========================================
  for (const city of SERVICE_CITY_SLUGS) {
    const priority = isCorePair(city) ? 0.95 : 0.85;
    addEntry(`/corporate-taxi/${city}`, priority, "weekly");
    addEntry(`/car-rental/${city}`, priority, "weekly");
    addEntry(`/wedding-taxi/${city}`, isCorePair(city) ? 0.9 : 0.8, "monthly");
  }

  // ==========================================
  // 9. OUTSTATION INTERSTATE ROUTES (/outstation-cabs/[route])
  // ==========================================
  for (const origin of OUTSTATION_ORIGINS) {
    for (const dest of OUTSTATION_DESTS) {
      if (origin !== dest) {
        const priority = isCorePair(origin, dest) ? 0.9 : 0.85;
        addEntry(
          `/outstation-cabs/${createRouteSlug(origin, dest)}`,
          priority,
          "weekly"
        );
        addEntry(
          `/outstation-cabs/${createRouteSlug(dest, origin)}`,
          priority,
          "weekly"
        );
      }
    }
  }

  // ==========================================
  // 10. TOURIST TAXI & TOUR PACKAGES
  // ==========================================
  for (const slug of CUSTOM_TOUR_SLUGS) {
    addEntry(`/tour-packages/${slug}`, 0.95, "weekly");
  }

  for (const origin of TOURIST_ORIGINS) {
    for (const dest of TOURIST_DESTS) {
      if (origin !== dest) {
        const priority = isCorePair(origin) ? 0.9 : 0.85;
        addEntry(
          `/tourist-taxi/${createRouteSlug(origin, dest)}`,
          priority,
          "weekly"
        );
        addEntry(
          `/tour-packages/${createRouteSlug(origin, dest)}-tour-package`,
          priority,
          "weekly"
        );
      }
    }
  }

  // ==========================================
  // 11. NEW PROGRAMMATIC PAGE #1: /taxi-booking/[slug]
  // ==========================================
  for (const kSlug of TAXI_BOOKING_KORBA_SLUGS) {
    for (const rSlug of TAXI_BOOKING_RAIPUR_SLUGS) {
      if (kSlug === rSlug) continue;
      addEntry(`/taxi-booking/${kSlug}-to-${rSlug}`, 0.9, "weekly");
      addEntry(`/taxi-booking/${rSlug}-to-${kSlug}`, 0.9, "weekly");
    }
  }

  // ==========================================
  // 12. NEW PROGRAMMATIC PAGE #2: /local-rental/[slug]
  // ==========================================
  for (const slug of LOCAL_RENTAL_CORRIDOR_SLUGS) {
    addEntry(`/local-rental/${slug}`, 0.9, "weekly");
  }

  return Array.from(urlMap.values());
}