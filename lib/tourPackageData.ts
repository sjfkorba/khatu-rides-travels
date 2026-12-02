// lib/tourPackageData.ts

export type PickupHub = {
  id: string;
  name: string;
  badge: string;
  isPrimaryHub: boolean;
  defaultBoardingPoints: string[];
};

export type TouristSpot = {
  id: string;
  name: string;
  circuitKm: number; // Added loop distance from destination center hub
  defaultSelected: boolean;
};

export type TourDestination = {
  id: string;
  name: string;
  state: string;
  centerHubName: string;
  isOutOfState: boolean;
  recommendedDays: number;
  spots: TouristSpot[];
};

export type VehicleOption = {
  id: "dzire" | "ertiga" | "crysta";
  name: string;
  subtitle: string;
  perKmRate: number;
  perDayRent: number;
  seats: string;
  luggage: string;
};

/* =========================================================
   1. CHHATTISGARH MAJOR ONE-WAY PICKUP HUBS (TOP PRIORITY)
========================================================= */

export const PICKUP_HUBS: PickupHub[] = [
  {
    id: "korba",
    name: "Korba",
    badge: "Primary Dispatch Hub",
    isPrimaryHub: true,
    defaultBoardingPoints: [
      "Korba Railway Station",
      "Transport Nagar / TP Nagar",
      "BALCO Township / Parsabhatha",
      "NTPC Jamnipali / Darri",
      "Dipka / Gevra SECL Colony",
    ],
  },
  {
    id: "raipur",
    name: "Raipur",
    badge: "Airport & Capital Hub",
    isPrimaryHub: true,
    defaultBoardingPoints: [
      "Swami Vivekananda Airport (Mana)",
      "Raipur Junction Railway Station",
      "Telibandha / VIP Road",
      "Bhatagaon ISBT / Tatibandh",
    ],
  },
  {
    id: "bilaspur",
    name: "Bilaspur",
    badge: "SECR Rail Junction Hub",
    isPrimaryHub: true,
    defaultBoardingPoints: [
      "Bilaspur Junction Railway Station",
      "Uslapur Railway Station",
      "Vyapar Vihar / Nehru Chowk",
      "High Court Bodri / Chakarbhatha",
    ],
  },
  {
    id: "durg",
    name: "Durg / Bhilai",
    badge: "Twin City Rail & Steel Hub",
    isPrimaryHub: true,
    defaultBoardingPoints: [
      "Durg Junction Railway Station",
      "Supela / Power House Bhilai",
      "Nehru Nagar / Civic Centre",
      "Bhilai Nagar Station",
    ],
  },
  {
    id: "raigarh",
    name: "Raigarh",
    badge: "Eastern CG Industrial Hub",
    isPrimaryHub: true,
    defaultBoardingPoints: [
      "Raigarh Railway Station",
      "Jindal Steel (JSPL) Patrapali",
      "Chakradhar Nagar / Kewdabadi",
      "Kharsia / Gharghoda Link",
    ],
  },
  {
    id: "ambikapur",
    name: "Ambikapur",
    badge: "Northern CG Surguja Hub",
    isPrimaryHub: true,
    defaultBoardingPoints: [
      "Ambikapur Railway Station",
      "Gandhi Chowk / Bus Stand",
      "Darima Airport Road",
      "Bishrampur / Surajpur Link",
    ],
  },
  {
    id: "champa",
    name: "Champa / Janjgir",
    badge: "Howrah-Mumbai Rail Hub",
    isPrimaryHub: false,
    defaultBoardingPoints: [
      "Champa Junction Railway Station",
      "Janjgir Naila Railway Station",
      "Kachahari Chowk Janjgir",
    ],
  },
  {
    id: "jharsuguda",
    name: "Jharsuguda (Odisha Border)",
    badge: "Regional Airport & Rail Hub",
    isPrimaryHub: false,
    defaultBoardingPoints: [
      "Veer Surendra Sai Airport (JRG)",
      "Jharsuguda Junction Railway Station",
      "Brajarajnagar / Belpahar",
    ],
  },
];

/* =========================================================
   2. TOURIST DESTINATIONS (CHHATTISGARH + OUT OF STATE)
========================================================= */

export const TOUR_DESTINATIONS: TourDestination[] = [
  {
    id: "mainpat",
    name: "Mainpat (Shimla of CG)",
    state: "Chhattisgarh",
    centerHubName: "Kamleshwarpur, Mainpat",
    isOutOfState: false,
    recommendedDays: 3,
    spots: [
      { id: "tiger-fish", name: "Tiger Point & Fish Point", circuitKm: 18, defaultSelected: true },
      { id: "mehta-point", name: "Mehta Point Viewpoint", circuitKm: 16, defaultSelected: true },
      { id: "ulta-jaljali", name: "Ulta Pani & Jaljali Bouncing Land", circuitKm: 20, defaultSelected: true },
      { id: "monastery", name: "Tibetan Monastery & Camp No. 1", circuitKm: 11, defaultSelected: true },
      { id: "parpatiya", name: "Parpatiya Sunset Valley", circuitKm: 24, defaultSelected: false },
    ],
  },
  {
    id: "bastar",
    name: "Bastar & Jagdalpur Circuit",
    state: "Chhattisgarh",
    centerHubName: "Jagdalpur City Hub",
    isOutOfState: false,
    recommendedDays: 3,
    spots: [
      { id: "chitrakote", name: "Chitrakote Waterfall & Mendri Ghoomar", circuitKm: 85, defaultSelected: true },
      { id: "tirathgarh", name: "Tirathgarh Waterfall & Kanger Valley", circuitKm: 75, defaultSelected: true },
      { id: "kotumsar", name: "Kotumsar / Kailash Cave", circuitKm: 25, defaultSelected: true },
      { id: "dantewada", name: "Maa Danteshwari Shaktipeeth (Dantewada)", circuitKm: 110, defaultSelected: false },
      { id: "keshkal", name: "Keshkal Ghat & Kondagaon Shilpgram", circuitKm: 20, defaultSelected: true },
    ],
  },
  {
    id: "amarkantak",
    name: "Amarkantak Pilgrimage",
    state: "Madhya Pradesh",
    centerHubName: "Narmada Udgam Temple, Amarkantak",
    isOutOfState: true,
    recommendedDays: 2,
    spots: [
      { id: "narmada-udgam", name: "Narmada Udgam Temple & Kund", circuitKm: 8, defaultSelected: true },
      { id: "kapildhara", name: "Kapildhara & Dudhdhara Waterfalls", circuitKm: 16, defaultSelected: true },
      { id: "sonmuda-mai", name: "Sonmuda & Mai Ki Bagiya", circuitKm: 14, defaultSelected: true },
      { id: "kabir-chabutra", name: "Kabir Chabutra & Jain Temple", circuitKm: 18, defaultSelected: true },
    ],
  },
  {
    id: "varanasi",
    name: "Varanasi (Kashi Vishwanath)",
    state: "Uttar Pradesh",
    centerHubName: "Godowlia / Kashi Corridor, Varanasi",
    isOutOfState: true,
    recommendedDays: 3,
    spots: [
      { id: "kashi-ghat", name: "Kashi Vishwanath & Dashashwamedh Ganga Aarti", circuitKm: 18, defaultSelected: true },
      { id: "sarnath", name: "Sarnath Buddhist Stupa & Museum", circuitKm: 26, defaultSelected: true },
      { id: "bhu-sankat", name: "Sankat Mochan, Tulsi Manas & BHU VT", circuitKm: 16, defaultSelected: true },
      { id: "vindhyachal", name: "Maa Vindhyavasini Dham (Mirzapur En-route)", circuitKm: 45, defaultSelected: false },
    ],
  },
  {
    id: "ayodhya",
    name: "Ayodhya Dham (Shri Ram Mandir)",
    state: "Uttar Pradesh",
    centerHubName: "Ram Path / Naya Ghat, Ayodhya",
    isOutOfState: true,
    recommendedDays: 4,
    spots: [
      { id: "ram-mandir", name: "Shri Ram Janmabhoomi & Hanuman Garhi", circuitKm: 15, defaultSelected: true },
      { id: "saryu-kanak", name: "Saryu Naya Ghat, Kanak Bhawan & Dashrath Mahal", circuitKm: 14, defaultSelected: true },
      { id: "guptar-ghat", name: "Guptar Ghat & Surya Kund", circuitKm: 24, defaultSelected: true },
      { id: "prayagraj-addon", name: "Triveni Sangam Prayagraj Add-on", circuitKm: 165, defaultSelected: false },
    ],
  },
  {
    id: "vrindavan",
    name: "Vrindavan & Mathura Braj Darshan",
    state: "Uttar Pradesh",
    centerHubName: "Banke Bihari / Prem Mandir Hub, Vrindavan",
    isOutOfState: true,
    recommendedDays: 5,
    spots: [
      { id: "vrindavan-core", name: "Banke Bihari, Prem Mandir & ISKCON Vrindavan", circuitKm: 22, defaultSelected: true },
      { id: "nidhivan", name: "Nidhivan, Radha Vallabh & Yamuna Keshi Ghat", circuitKm: 14, defaultSelected: true },
      { id: "mathura", name: "Shri Krishna Janmabhoomi & Dwarkadhish Mathura", circuitKm: 28, defaultSelected: true },
      { id: "govardhan", name: "Govardhan Parikrama & Radha Kund", circuitKm: 52, defaultSelected: true },
      { id: "barsana-nandgaon", name: "Barsana Radha Rani Temple & Nandgaon", circuitKm: 75, defaultSelected: false },
    ],
  },
  {
    id: "khatu-shyam-jaipur",
    name: "Khatu Shyam Ji & Jaipur Rajasthan",
    state: "Rajasthan",
    centerHubName: "Khatu Shyam Ji Temple / Jaipur Hub",
    isOutOfState: true,
    recommendedDays: 6,
    spots: [
      { id: "khatu-temple", name: "Baba Khatu Shyam Ji Temple & Shyam Kund", circuitKm: 15, defaultSelected: true },
      { id: "salasar", name: "Salasar Balaji Dham & Jeen Mata Temple", circuitKm: 155, defaultSelected: true },
      { id: "jaipur-forts", name: "Jaipur Pink City (Amer Fort, Hawa Mahal, Govind Dev Ji)", circuitKm: 110, defaultSelected: true },
      { id: "mehndipur", name: "Mehndipur Balaji Temple (En-route)", circuitKm: 85, defaultSelected: false },
    ],
  },
];

/* =========================================================
   3. ONE-WAY HIGHWAY DISTANCE & TOLL MATRIX (HUB -> DESTINATION)
   Distances are verified one-way road km to Destination Center Hub.
========================================================= */

type HighwayEntry = {
  oneWayKm: number;
  hasToll: boolean;
  routeNote: string;
};

export const HIGHWAY_DISTANCE_MATRIX: Record<string, Record<string, HighwayEntry>> = {
  korba: {
    mainpat: { oneWayKm: 200, hasToll: true, routeNote: "via Katghora, Udaipur & Darima Ghat" },
    bastar: { oneWayKm: 500, hasToll: true, routeNote: "via Bilaspur, Raipur, Dhamtari & Keshkal Ghat" },
    amarkantak: { oneWayKm: 165, hasToll: false, routeNote: "via Pali, Pendra Road & Keonchi Ghat" },
    varanasi: { oneWayKm: 505, hasToll: true, routeNote: "via Ambikapur, Wadrafnagar, Renukoot & Robertsganj" },
    ayodhya: { oneWayKm: 685, hasToll: true, routeNote: "via Ambikapur, Renukoot, Varanasi & Sultanpur" },
    vrindavan: { oneWayKm: 1080, hasToll: true, routeNote: "via Bilaspur, Katni, Jhansi, Gwalior & Agra Expressway" },
    "khatu-shyam-jaipur": { oneWayKm: 1210, hasToll: true, routeNote: "via Katni, Sagar, Kota, Jaipur & Ringas" },
  },
  raipur: {
    mainpat: { oneWayKm: 360, hasToll: true, routeNote: "via NH-130 Bilaspur, Katghora & Ambikapur" },
    bastar: { oneWayKm: 300, hasToll: true, routeNote: "via NH-30 Dhamtari, Kanker & Keshkal Ghat" },
    amarkantak: { oneWayKm: 245, hasToll: true, routeNote: "via Bilaspur, Ratanpur & Keonchi Ghat" },
    varanasi: { oneWayKm: 625, hasToll: true, routeNote: "via Bilaspur, Ambikapur, Renukoot & Robertsganj" },
    ayodhya: { oneWayKm: 785, hasToll: true, routeNote: "via Bilaspur, Ambikapur, Varanasi & Sultanpur" },
    vrindavan: { oneWayKm: 1095, hasToll: true, routeNote: "via Jabalpur, Sagar, Jhansi & Agra Yamuna Expressway" },
    "khatu-shyam-jaipur": { oneWayKm: 1185, hasToll: true, routeNote: "via Nagpur/Seoni, Bhopal, Kota, Jaipur & Ringas" },
  },
  bilaspur: {
    mainpat: { oneWayKm: 240, hasToll: true, routeNote: "via Ratanpur, Katghora & Ambikapur" },
    bastar: { oneWayKm: 420, hasToll: true, routeNote: "via Raipur Bypass, Dhamtari & Keshkal Ghat" },
    amarkantak: { oneWayKm: 125, hasToll: false, routeNote: "via Ratanpur, Kota & Keonchi Ghat" },
    varanasi: { oneWayKm: 545, hasToll: true, routeNote: "via Katghora, Ambikapur, Renukoot & Robertsganj" },
    ayodhya: { oneWayKm: 725, hasToll: true, routeNote: "via Ambikapur, Varanasi & Sultanpur" },
    vrindavan: { oneWayKm: 1015, hasToll: true, routeNote: "via Pendra, Shahdol, Katni, Jhansi & Agra" },
    "khatu-shyam-jaipur": { oneWayKm: 1145, hasToll: true, routeNote: "via Katni, Sagar, Kota, Jaipur & Ringas" },
  },
  durg: {
    mainpat: { oneWayKm: 400, hasToll: true, routeNote: "via Raipur Ring Road, Bilaspur & Ambikapur" },
    bastar: { oneWayKm: 315, hasToll: true, routeNote: "via Balod/Dhamtari, Kanker & Keshkal Ghat" },
    amarkantak: { oneWayKm: 285, hasToll: true, routeNote: "via Raipur, Bilaspur & Keonchi Ghat" },
    varanasi: { oneWayKm: 665, hasToll: true, routeNote: "via Raipur, Bilaspur, Ambikapur & Renukoot" },
    ayodhya: { oneWayKm: 825, hasToll: true, routeNote: "via Bilaspur, Ambikapur, Varanasi & Sultanpur" },
    vrindavan: { oneWayKm: 1110, hasToll: true, routeNote: "via Kawardha/Jabalpur, Sagar, Jhansi & Agra" },
    "khatu-shyam-jaipur": { oneWayKm: 1190, hasToll: true, routeNote: "via Gondia, Seoni, Bhopal, Kota & Jaipur" },
  },
  raigarh: {
    mainpat: { oneWayKm: 195, hasToll: false, routeNote: "via Gharghoda, Pathalgaon & Sitapur" },
    bastar: { oneWayKm: 550, hasToll: true, routeNote: "via Saraipali, Raipur, Dhamtari & Keshkal Ghat" },
    amarkantak: { oneWayKm: 285, hasToll: true, routeNote: "via Korba, Pali & Pendra Road" },
    varanasi: { oneWayKm: 545, hasToll: true, routeNote: "via Pathalgaon, Ambikapur, Renukoot & Robertsganj" },
    ayodhya: { oneWayKm: 725, hasToll: true, routeNote: "via Ambikapur, Renukoot, Varanasi & Sultanpur" },
    vrindavan: { oneWayKm: 1165, hasToll: true, routeNote: "via Korba, Bilaspur, Katni, Jhansi & Agra" },
    "khatu-shyam-jaipur": { oneWayKm: 1295, hasToll: true, routeNote: "via Bilaspur, Katni, Sagar, Kota & Jaipur" },
  },
  ambikapur: {
    mainpat: { oneWayKm: 55, hasToll: false, routeNote: "via Darima Ghat & Kamleshwarpur Road" },
    bastar: { oneWayKm: 635, hasToll: true, routeNote: "via Katghora, Bilaspur, Raipur & Keshkal Ghat" },
    amarkantak: { oneWayKm: 245, hasToll: false, routeNote: "via Surajpur, Baikunthpur, Manendragarh & Pendra" },
    varanasi: { oneWayKm: 335, hasToll: true, routeNote: "via Pratappur, Wadrafnagar, Renukoot & Robertsganj" },
    ayodhya: { oneWayKm: 510, hasToll: true, routeNote: "via Renukoot, Varanasi & Sultanpur" },
    vrindavan: { oneWayKm: 935, hasToll: true, routeNote: "via Renukoot, Mirzapur, Prayagraj, Kanpur & Agra Expressway" },
    "khatu-shyam-jaipur": { oneWayKm: 1140, hasToll: true, routeNote: "via Prayagraj, Kanpur, Agra, Jaipur & Ringas" },
  },
  champa: {
    mainpat: { oneWayKm: 235, hasToll: true, routeNote: "via Korba, Katghora & Udaipur" },
    bastar: { oneWayKm: 470, hasToll: true, routeNote: "via Bilaspur, Raipur & Keshkal Ghat" },
    amarkantak: { oneWayKm: 185, hasToll: false, routeNote: "via Korba, Pali & Pendra Road" },
    varanasi: { oneWayKm: 540, hasToll: true, routeNote: "via Korba, Ambikapur & Renukoot" },
    ayodhya: { oneWayKm: 720, hasToll: true, routeNote: "via Korba, Ambikapur, Varanasi & Sultanpur" },
    vrindavan: { oneWayKm: 1075, hasToll: true, routeNote: "via Bilaspur, Katni, Jhansi & Agra" },
    "khatu-shyam-jaipur": { oneWayKm: 1205, hasToll: true, routeNote: "via Bilaspur, Katni, Sagar, Kota & Jaipur" },
  },
  jharsuguda: {
    mainpat: { oneWayKm: 265, hasToll: true, routeNote: "via Raigarh, Gharghoda, Pathalgaon & Sitapur" },
    bastar: { oneWayKm: 595, hasToll: true, routeNote: "via Sambalpur, Bargarh, Raipur & Keshkal Ghat" },
    amarkantak: { oneWayKm: 345, hasToll: true, routeNote: "via Raigarh, Korba, Pali & Pendra Road" },
    varanasi: { oneWayKm: 615, hasToll: true, routeNote: "via Raigarh, Pathalgaon, Ambikapur & Renukoot" },
    ayodhya: { oneWayKm: 795, hasToll: true, routeNote: "via Ambikapur, Renukoot, Varanasi & Sultanpur" },
    vrindavan: { oneWayKm: 1235, hasToll: true, routeNote: "via Raigarh, Bilaspur, Katni, Jhansi & Agra" },
    "khatu-shyam-jaipur": { oneWayKm: 1365, hasToll: true, routeNote: "via Bilaspur, Katni, Sagar, Kota & Jaipur" },
  },
};

/* =========================================================
   4. VEHICLE RATE SLABS (YOUR EXACT RATES)
========================================================= */

export const VEHICLES: VehicleOption[] = [
  {
    id: "dzire",
    name: "Maruti Swift Dzire",
    subtitle: "4-Seater AC Sedan",
    perKmRate: 12,
    perDayRent: 1200,
    seats: "4 Passengers + 1 Driver",
    luggage: "2 Large + 1 Cabin Bag",
  },
  {
    id: "ertiga",
    name: "Maruti Ertiga VXi",
    subtitle: "6/7-Seater AC Family MUV",
    perKmRate: 15,
    perDayRent: 1500,
    seats: "6–7 Passengers + 1 Driver",
    luggage: "3–4 Bags (Roof Carrier / Foldable Row)",
  },
  {
    id: "crysta",
    name: "Toyota Innova Crysta",
    subtitle: "7-Seater Luxury Highway SUV",
    perKmRate: 19,
    perDayRent: 2000,
    seats: "7 Passengers + 1 Driver",
    luggage: "4–5 Large Suitcases + Carrier",
  },
];

export const PRICING_CONSTANTS = {
  BUFFER_KM: 50,
  DRIVER_FOODING_PER_DAY: 300,
  NIGHT_HALT_PER_NIGHT: 500,
  TOLL_MULTIPLIER_PER_KM: 2.39,
  MIN_DAILY_KM_INTRA_STATE: 150,
  MIN_DAILY_KM_OUT_OF_STATE: 250,
};