// app/layout.tsx

import React from "react";
import Script from "next/script";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import PopularSearches from "@/components/PopularSearches";

// ============================================================
// WEBSITE & BRANCH CONFIG (NON-WWW CANONICAL SYNCED)
// ============================================================

const siteUrl = "https://khaturidescg.in";
const korbaPhone = "+91-9893694232"; // Korba Head Office Dedicated GBP Number
const raipurPhone = "+91-9244137353"; // Raipur Airport Hub Dedicated GBP Number

// ============================================================
// VIEWPORT & MOBILE THEME CONFIG
// ============================================================

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

// ============================================================
// GLOBAL SEO, AEO & GEO METADATA (HIGH-CTR & MULTI-HUB)
// ============================================================

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Khatu Rides Travels Co. | #1 Taxi Service in Korba, Raipur & Bilaspur (One-Way Cabs)",
    template: "%s | Khatu Rides Travels Co.",
  },

  description:
    "Book 24/7 Taxi in Korba (Bus Stand Road), Raipur Airport & Bilaspur with Khatu Rides Travels Co. Lowest one-way cab fares for Korba to Raipur, Bilaspur, Mainpat, Amarkantak, Dipka, Gevra, Ambikapur, Raigarh, Jagdalpur, Jharsuguda & Ranchi. Clean Swift Dzire, Ertiga & Innova Crysta with verified drivers & zero hidden charges. Call +91-9893694232.",

  applicationName: "Khatu Rides Travels Co.",
  category: "Taxi Service & Car Rental Co.",
  authors: [{ name: "Khatu Rides Travels Co.", url: siteUrl }],
  creator: "Khatu Rides Travels Co.",
  publisher: "Khatu Rides Travels Co.",

  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },

  keywords: [
    // --- CORE BRAND & HIGH-INTENT COMMERCIAL KEYWORDS ---
    "Khatu Rides Travels Co.",
    "Khatu Rides Korba",
    "Khatu Rides Raipur",
    "Khatu Rides One-Way Taxi Raipur",
    "taxi service in korba",
    "korba taxi service",
    "car rental korba",
    "best cab service in korba",
    "korba taxi contact number",
    "korba cab booking mobile number",
    "24x7 taxi service in korba",
    "cheapest taxi service in korba",
    "outstation cab service korba",
    "local sightseeing taxi korba",
    "full day cab booking korba",
    "half day taxi service korba",
    "self drive vs chauffeur car rental korba",
    "taxi in raipur",
    "raipur taxi service",
    "best taxi service in raipur",
    "raipur cab service",
    "raipur cab booking contact number",
    "bilaspur taxi service",
    "bilaspur cab service",
    "bilaspur cab booking contact number",
    "raigarh taxi service",
    "raigarh cab service",
    "raigarh cab booking number",
    "ambikapur taxi service",
    "ambikapur cab service",
    "ambikapur cab booking number",
    "durg bhilai taxi service",
    "durg bhilai cab service",
    "jagdalpur taxi service",
    "jagdalpur cab service",
    "jharsuguda taxi service",
    "jharsuguda cab service",
    "sambalpur taxi service",
    "sambalpur cab service",
    "one way cab chhattisgarh",
    "one way taxi chhattisgarh",
    "one way taxi bilaspur",
    "one way cab bilaspur",
    "one way taxi raipur",
    "one way cab raipur",
    "one way cab korba",
    "one way taxi korba",
    "one way cab raigarh",
    "one way taxi raigarh",
    "one way cab ambikapur",
    "one way taxi ambikapur",
    "one way cab durg bhilai",
    "one way taxi jagdalpur",
    "one way cab jharsuguda",

    // --- OTA-BEATING PAIN-POINT & ZERO-SURPRISE KEYWORDS (BEAT MMT / GOIBIBO / EASEMYTRIP) ---
    "no advance cab booking korba raipur",
    "zero cancellation fee taxi service chhattisgarh",
    "direct owner cab service korba bilaspur",
    "pay after trip taxi service raipur",
    "fixed fare cab korba to raipur airport no hidden charges",
    "pet friendly cab service raipur korba",
    "cab with roof carrier for luggage korba to raipur",
    "no surge pricing taxi service raipur korba",
    "transparent per km taxi fare chhattisgarh",
    "verified chauffeur cab service korba raipur",
    "whatsapp cab booking number korba raipur",
    "instant taxi booking without app chhattisgarh",

    "jharsuguda to raigarh cab",
"raigarh to jharsuguda one way taxi",
"jharsuguda to korba taxi service",
"korba to jharsuguda cab booking",
"jharsuguda to bilaspur one way cab",
"bilaspur to jharsuguda taxi fare",
"jharsuguda to rourkela cab service",
"rourkela to jharsuguda one way taxi",
"jharsuguda to bargarh taxi booking",
"bargarh to jharsuguda cab service",
"rourkela to raigarh one way cab",
"raigarh to rourkela taxi service",
"rourkela to korba cab booking",
"korba to rourkela one way taxi",
"rourkela to bilaspur taxi service",
"bilaspur to rourkela cab fare",
"rourkela to bargarh one way cab",
"bargarh to rourkela taxi service",
"bargarh to raigarh cab booking",
"raigarh to bargarh one way taxi",
"bargarh to korba taxi service",
"korba to bargarh cab booking",
"bargarh to bilaspur one way cab",
"bilaspur to bargarh taxi fare",
"raigarh to korba one way cab",
"korba to raigarh taxi service",
"raigarh to bilaspur one way taxi",
"bilaspur to raigarh cab booking",
"korba to bilaspur one way cab",
"bilaspur to korba taxi service",
"jharsuguda airport to raigarh taxi",
"raigarh to jharsuguda airport cab",
"jharsuguda airport to korba cab booking",
"korba to jharsuguda airport taxi",
"jharsuguda airport to bilaspur cab",
"bilaspur to jharsuguda airport taxi",
"jharsuguda airport to rourkela cab",
"rourkela to jharsuguda airport taxi",
"jharsuguda airport to bargarh cab",
"bargarh to jharsuguda airport taxi",
"no advance cab booking jharsuguda raigarh",
"zero cancellation fee taxi service odisha chhattisgarh",
"pay after trip taxi service jharsuguda korba",
"fixed fare cab raigarh to jharsuguda airport no hidden charges",
"direct owner cab service korba bilaspur raigarh",
"no surge pricing taxi service jharsuguda rourkela",
"transparent per km taxi fare odisha chhattisgarh",
"whatsapp cab booking number jharsuguda raigarh korba",
"instant taxi booking without app jharsuguda bilaspur",
"verified chauffeur cab service bargarh rourkela raigarh",
"cab with roof carrier for luggage jharsuguda to korba",
"pet friendly cab service raigarh bilaspur korba",

    // --- URGENT, ODD-HOUR & AIRPORT FLIGHT-TRACKING KEYWORDS ---
    "early morning 4 am airport cab korba to raipur",
    "late night pickup raipur airport to korba bilaspur",
    "urgent cab booking korba railway station",
    "instant taxi near me korba",
    "24 hours airport drop cab bilaspur to raipur",
    "midnight taxi service raipur airport to korba",
    "name board pickup raipur airport taxi",
    "early morning jharsuguda airport cab from raigarh korba",

    // --- DOORSTEP-TO-DOORSTEP MICRO-ROUTES (COLONY/PLANT TO AIRPORT/HOSPITAL/COURT) ---
    "balco township korba to raipur airport taxi",
    "ntpc jamnipali to bilaspur railway station cab",
    "secl gevra dipka to raipur airport cab",
    "kusmunda korba to raipur airport taxi",
    "aiims raipur to korba bilaspur patient cab",
    "apollo hospital bilaspur to korba ambikapur taxi",
    "mmi narayana hospital raipur to korba cab",
    "ramkrishna care hospital raipur to bilaspur korba taxi",
    "high court bilaspur to raipur lawyer cab",
    "jspl raigarh to jharsuguda airport taxi",
    "rsp rourkela to raigarh korba cab",
    "vedanta jharsuguda to raigarh korba taxi",
    "ntpc sipat bilaspur to raipur airport cab",
    "mantralaya naya raipur to bilaspur korba taxi",

    // --- HINGLISH & VOICE-SEARCH QUERIES (HIGH-CONVERSION LOCAL TRAFFIC) ---
    "korba se raipur airport taxi kitna lagega",
    "raipur se korba aane jane ka cab fare",
    "korba me sabse sasta taxi kahan milega",
    "bilaspur se ambikapur up down gadi bhada",
    "raigarh se jharsuguda airport jane ke liye cab",
    "shaadi ke liye gadi chahiye korba me",
    "korba se raipur taxi bhada",
    "korba se bilaspur cab rate",
    "bilaspur se korba taxi kitna lagega",
    "raipur airport se korba jane ke liye taxi",
    "bilaspur station se korba ke liye cab",
    "korba me 24 ghante taxi service",
    "emergency me taxi chahiye korba se raipur",

    // --- COMPETITOR / RAHUL TRAVELS, CORE CAB & KITECAB (KITCAB) KEYWORDS ---
    "rahul travels korba",
    "rahul travels korba contact number",
    "rahul travels taxi service korba",
    "rahul travels raipur",
    "rahul travels raipur cab booking",
    "rahul travels raipur contact number",
    "rahul travels bilaspur",
    "rahul travels bilaspur taxi service",
    "rahul travels raigarh",
    "rahul travels raigarh cab service",
    "rahul travels jharsuguda",
    "rahul travels jharsuguda airport taxi",
    "rahul travels jagdalpur",
    "rahul travels jagdalpur bastar cab",
    "rahul travels dhamtari",
    "rahul travels dhamtari taxi service",
    "rahul travels durg",
    "rahul travels durg cab booking",
    "rahul travels bhilai",
    "rahul travels bhilai taxi service",
    "rahul travels sambalpur",
    "rahul travels sambalpur cab service",
    "rahul travels ambikapur",
    "rahul travels ambikapur taxi service",
    "rahul travels chhattisgarh one way cab",
    "core cab korba",
    "core cab raipur",
    "core cab bilaspur",
    "core cab chhattisgarh one way taxi",
    "core cab booking contact number",
    "core cab outstation taxi raipur korba",
    "kitecab korba",
    "kite cab korba",
    "kitcab korba",
    "kitecab raipur",
    "kite cab raipur airport taxi",
    "kitcab raipur",
    "kitecab bilaspur",
    "kite cab chhattisgarh taxi service",
    "kitcab one way cab booking",
    "kitecab contact number chhattisgarh",

    // --- ALL HUBS ONE-WAY CAB & INTERCITY HIGH-LEAD KEYWORDS ---
    "one way cab from korba",
    "one way taxi korba to raipur",
    "one way cab korba to bilaspur",
    "one way taxi korba to raigarh",
    "one way cab korba to ambikapur",
    "one way taxi korba to durg bhilai",
    "one way cab korba to jharsuguda",
    "one way taxi raipur to korba",
    "one way cab raipur to bilaspur",
    "one way taxi raipur to jagdalpur",
    "one way cab raipur to ambikapur",
    "one way taxi raipur to raigarh",
    "one way cab raipur to dhamtari",
    "one way taxi bilaspur to korba",
    "one way cab bilaspur to raipur",
    "one way taxi bilaspur to ambikapur",
    "one way cab bilaspur to raigarh",
    "one way taxi raigarh to raipur",
    "one way cab raigarh to bilaspur",
    "one way taxi raigarh to jharsuguda",
    "one way cab ambikapur to raipur",
    "one way taxi ambikapur to bilaspur",
    "one way cab durg bhilai to korba",
    "one way taxi jagdalpur to raipur",
    "one way cab dhamtari to raipur",
    "one way taxi sambalpur to raipur korba",
    "one way cab jharsuguda to raipur korba",
    "puri to raipur one way cab",

    // --- UP-DOWN (ROUND-TRIP) & SAME-DAY RETURN TAXI KEYWORDS (ALL 7 HUBS) ---
    "up down taxi service chhattisgarh",
    "up down cab booking korba",
    "round trip taxi service korba",
    "korba to raipur up down taxi",
    "korba to raipur same day return cab",
    "korba to bilaspur up down cab",
    "korba to raigarh up down taxi",
    "korba to ambikapur up down cab",
    "korba to jharsuguda up down taxi",
    "korba to rourkela up down cab",
    "raipur to korba up down taxi",
    "raipur to bilaspur round trip cab",
    "raipur to raigarh up down taxi",
    "raipur to ambikapur round trip cab",
    "bilaspur to raipur up down taxi",
    "bilaspur to korba up down cab",
    "bilaspur to raigarh round trip taxi",
    "bilaspur to ambikapur up down cab",
    "raigarh to raipur up down cab",
    "raigarh to bilaspur up down taxi",
    "raigarh to jharsuguda up down cab",
    "raigarh to rourkela up down taxi",
    "ambikapur to raipur up down taxi",
    "ambikapur to bilaspur up down cab",
    "jharsuguda to raigarh up down taxi",
    "rourkela to raigarh korba round trip cab",
    "return taxi fare per km chhattisgarh",
    "same day return cab service korba bilaspur raipur",

    // --- GSC HIGH-IMPRESSION & BIDIRECTIONAL ROUTE CAB/TAXI QUERIES ---
    "korba to raipur one way taxi",
    "korba to raipur cab",
    "korba to raipur cab service",
    "korba to raipur taxi fare",
    "raipur to korba taxi",
    "raipur to korba cab",
    "raipur to korba cab service",
    "raipur to korba taxi fare",
    "korba to bilaspur cab",
    "korba to bilaspur taxi",
    "korba to bilaspur cab service",
    "korba to bilaspur taxi fare",
    "bilaspur to korba cab",
    "bilaspur to korba taxi",
    "bilaspur to korba cab service",
    "bilaspur to korba taxi fare",
    "raipur to bilaspur cab",
    "raipur to bilaspur taxi",
    "raipur to bilaspur cab service",
    "raipur to bilaspur taxi fare",
    "bilaspur to raipur one way taxi",
    "bilaspur to raipur cab",
    "bilaspur to raipur cab service",
    "bilaspur to raipur airport cab",
    "bilaspur to raipur airport taxi",
    "korba to raigarh taxi",
    "korba to raigarh cab",
    "korba to raigarh cab service",
    "raigarh to korba cab",
    "raigarh to korba taxi",
    "raigarh to korba cab service",
    "bilaspur to raigarh taxi",
    "bilaspur to raigarh cab",
    "raigarh to bilaspur taxi",
    "raigarh to bilaspur cab",
    "raipur to raigarh taxi",
    "raipur to raigarh cab",
    "raigarh to raipur taxi",
    "raigarh to raipur cab",
    "korba to ambikapur taxi",
    "korba to ambikapur cab",
    "ambikapur to korba taxi",
    "ambikapur to korba cab",
    "bilaspur to ambikapur taxi",
    "bilaspur to ambikapur cab",
    "ambikapur to bilaspur taxi",
    "ambikapur to bilaspur cab",
    "raipur to ambikapur taxi",
    "raipur to ambikapur cab",
    "ambikapur to raipur taxi",
    "ambikapur to raipur cab",
    "raigarh to ambikapur taxi",
    "raigarh to ambikapur cab",
    "ambikapur to raigarh taxi",
    "ambikapur to raigarh cab",
    "korba to durg bhilai cab",
    "korba to durg bhilai taxi",
    "durg bhilai to korba taxi",
    "durg bhilai to korba cab",
    "raipur to bhilai taxi",
    "raipur to bhilai cab",
    "bhilai to raipur taxi",
    "bhilai to raipur cab",
    "bhilai to raipur airport cab",
    "durg to raipur airport cab",
    "korba to jagdalpur taxi",
    "korba to jagdalpur cab",
    "raipur to jagdalpur taxi",
    "raipur to jagdalpur cab",
    "jagdalpur to raipur taxi",
    "jagdalpur to raipur cab",
    "korba to dhamtari cab",
    "raipur to dhamtari taxi",
    "raipur to dhamtari cab",
    "dhamtari to raipur taxi",
    "dhamtari to raipur cab",
    "korba to sambalpur taxi",
    "korba to sambalpur cab",
    "sambalpur to korba taxi",
    "sambalpur to raipur cab",
    "raipur to sambalpur taxi",
    "raipur to sambalpur cab",
    "korba to mainpat taxi",
    "korba to mainpat cab",
    "korba to mainpat distance by road",
    "korba se mainpat kitna kilometre hai",
    "raigarh to mainpat cab",
    "raigarh to mainpat taxi",
    "raigarh to mainpat distance",
    "durg bhilai to mainpat taxi",
    "ambikapur to mainpat cab",
    "ambikapur to mainpat taxi",
    "korba to amarkantak taxi",
    "korba to amarkantak cab",
    "korba to amarkantak distance",
    "bilaspur to amarkantak taxi",
    "bilaspur to amarkantak cab",
    "raigarh to amarkantak cab",
    "ambikapur to amarkantak taxi",
    "bhilai to bhoramdeo cab",
    "bilaspur to bhoramdeo taxi",
    "raipur to rajnandgaon taxi",
    "raipur to rajnandgaon cab",
    "durg to rajnandgaon taxi",
    "bhilai to nagpur taxi",
    "bhilai to nagpur cab",
    "raipur to nagpur taxi",
    "raipur to nagpur cab",
    "korba to dipka taxi",
    "korba to dipka cab",
    "korba to dipka distance",
    "bilaspur to dipka cab",
    "bilaspur to dipka taxi",
    "dipka to katghora taxi",
    "raigarh to jharsuguda cab",
    "raigarh to jharsuguda taxi",
    "jharsuguda to raigarh cab",
    "jharsuguda to raigarh taxi",
    "jharsuguda airport to korba taxi",
    "jharsuguda airport to korba cab",
    "korba to jharsuguda airport taxi",
    "korba to jharsuguda airport cab",
    "jharsuguda airport to raigarh taxi",
    "jharsuguda airport to raigarh cab",
    "raigarh se jharsuguda airport taxi",
    "rourkela to raigarh taxi distance",
    "rourkela to korba cab fare",

    // --- KORBA HYPER-LOCAL COLONIES, HUBS & RAILWAY STATIONS ---
    "korba railway station taxi service",
    "korba railway station pickup and drop cab",
    "korba bus stand road taxi",
    "transport nagar korba taxi service",
    "kosabadi korba cab service",
    "mp nagar korba taxi booking",
    "niharika chowk korba taxi",
    "ghantaghar korba cab service",
    "power house road korba taxi",
    "rampur korba taxi service",
    "budhwari bazar korba cab",
    "itwari bazar korba taxi",
    "csebs colony korba cab",
    "darri korba taxi service",
    "jamnipali korba cab booking",
    "banki mongra taxi service",
    "pali korba cab booking",
    "kartala korba taxi",
    "urga korba cab service",
    "sarvamangala mandir korba taxi",
    "satrenga tourism taxi from korba",
    "korba to satrenga cab fare",
    "korba to bukka waterfall taxi",
    "korba to kendai waterfall cab",
    "korba to devpahari taxi",
    "rajgamar korba taxi service",
    "gevra road railway station cab",
    "hardi bazar korba taxi booking",
    "chaitma korba cab service",
    "podi uproda korba taxi",
    "hasdeo bango dam machadoli cab",

    // --- KORBA INDUSTRIAL BELT, PSU & CORPORATE RENTALS ---
    "balco korba taxi service",
    "balco township cab booking",
    "ntpc jamnipali corporate cab service",
    "ntpc korba guest house taxi",
    "secl korba area taxi service",
    "secl gevra dipka corporate cab rental",
    "kusmunda korba taxi",
    "manikpur colliery korba cab",
    "cseb west korba taxi",
    "lanco amarkantak pathadi korba cab",
    "katghora taxi service",
    "champa railway station taxi",
    "champa to korba cab service",
    "janjgir naila cab booking",
    "akaltara to korba taxi",
    "monthly car rental ntpc balco secl",
    "corporate cab vendor registration korba",
    "gst billing taxi service korba",

    // --- RAIPUR, BILASPUR, AMBIKAPUR, RANCHI & INTERSTATE HUBS ---
    "swami vivekananda airport mana taxi",
    "raipur airport to korba taxi",
    "raipur airport to korba cab",
    "raipur airport to korba cab fare",
    "raipur airport to bilaspur taxi",
    "raipur airport to bilaspur cab",
    "raipur railway station to korba cab",
    "raipur railway station to korba taxi",
    "bilaspur railway station to korba taxi",
    "bilaspur railway station to korba cab",
    "uslapur railway station taxi service",
    "uslapur to korba cab",
    "uslapur to korba taxi",
    "chakarbhata bilaspur airport cab",
    "dhamtari taxi service",
    "ambikapur to raipur one way cab",
    "ambikapur to varanasi taxi",
    "ambikapur to varanasi cab",
    "ambikapur to prayagraj ayodhya cab",
    "ambikapur to ranchi taxi",
    "ambikapur to ranchi cab",
    "korba to varanasi taxi",
    "korba to varanasi cab",
    "korba to prayagraj cab",
    "korba to ayodhya taxi service",
    "korba to nagpur cab",
    "cab service in ranchi",
    "taxi service in ranchi",
    "ranchi to korba one way cab",
    "ranchi to korba taxi",
    "garhwa to korba raipur taxi",
    "jagdalpur bastar taxi service",

    // --- RAIPUR HYPER-LOCAL AREAS & HIGH-INTENT CAB SEARCHES ---
    "telibandha raipur taxi service",
    "tatibandh chowk raipur cab booking",
    "shankar nagar raipur taxi",
    "vip road raipur airport cab",
    "pandri bus stand raipur taxi",
    "bhatagaon isbt raipur cab service",
    "devendra nagar raipur taxi",
    "mowa saddu raipur cab booking",
    "aiims raipur medical taxi service",
    "nava raipur atal nagar cab service",
    "mantralaya naya raipur taxi",
    "siltara urla industrial area cab raipur",
    "avanti vihar raipur taxi booking",
    "kabir nagar raipur cab service",
    "amanaka raipur taxi",
    "gudhiyari raipur cab booking",
    "birgaon raipur taxi service",
    "mana camp raipur airport taxi",
    "abhanpur raipur cab service",
    "arang raipur taxi booking",

    // --- BILASPUR HYPER-LOCAL AREAS & HIGH-INTENT CAB SEARCHES ---
    "vyapar vihar bilaspur taxi service",
    "nehru chowk bilaspur cab booking",
    "sarkanda bilaspur taxi",
    "tifra bilaspur cab service",
    "high court bodri bilaspur taxi",
    "apollo hospital bilaspur cab",
    "ntpc sipat bilaspur taxi service",
    "secl headquarters bilaspur cab",
    "sirgitti industrial area bilaspur taxi",
    "mangla bilaspur taxi booking",
    "tarbahar bilaspur cab service",
    "gol bazar bilaspur taxi",
    "ring road 2 bilaspur cab",
    "koni bilaspur guru ghasidas university taxi",
    "hirri mines bilaspur cab",
    "kota takhatpur bilaspur taxi service",
    "masturi bilaspur cab booking",

    // --- AMBIKAPUR & SURGUJA HYPER-LOCAL AREAS ---
    "darima airport ambikapur taxi",
    "maa mahamaya airport ambikapur cab",
    "gandhi chowk ambikapur taxi service",
    "ghadi chowk ambikapur cab",
    "pratiksha bus stand ambikapur taxi",
    "ambikapur railway station cab booking",
    "banaras road ambikapur taxi",
    "bishrampur surajpur cab service",
    "ambikapur to mainpat sightseeing taxi",
    "manendragarh road ambikapur taxi",
    "ramanujganj road ambikapur cab",
    "ring road ambikapur taxi service",
    "lakhanpur surguja cab booking",
    "sitapur ambikapur taxi service",
    "pratappur surajpur cab",
    "baikunthpur korea taxi service",

    // --- RAIGARH HYPER-LOCAL AREAS ---
    "raigarh railway station taxi service",
    "jspl jindal nagar raigarh cab",
    "kotra road raigarh taxi",
    "chakradhar nagar raigarh cab booking",
    "boirdadar raigarh taxi",
    "tamnar gharghoda industrial cab raigarh",
    "punjipathra raigarh taxi service",
    "kharsia raigarh taxi booking",
    "sarangarh raigarh cab service",
    "dharamjaigarh raigarh taxi",
    "pusaur raigarh cab service",
    "lara ntpc raigarh corporate taxi",
    "kelo vihar raigarh cab",
    "chhatamuda raigarh taxi",

    // --- ROURKELA, JHARSUGUDA & SAMBALPUR (ODISHA CORRIDOR) HYPER-LOCAL AREAS ---
    "rourkela taxi service",
    "rourkela cab booking",
    "one way cab rourkela to raigarh",
    "one way taxi rourkela to korba bilaspur raipur",
    "rourkela railway station taxi service",
    "rourkela airport cab booking",
    "rsp rourkela steel plant corporate taxi",
    "civil township rourkela cab",
    "chhend colony rourkela taxi",
    "koelnagar rourkela cab service",
    "panposh rourkela taxi",
    "udit nagar rourkela cab booking",
    "vedvyas rourkela taxi service",
    "rajgangpur sundargarh cab service",
    "sundargarh to raigarh korba taxi",
    "jharsuguda airport taxi booking",
    "veer surendra sai airport jharsuguda cab",
    "jharsuguda junction railway station taxi",
    "vedanta township jharsuguda cab",
    "brajrajnagar belpahar taxi service",
    "sarbahal jharsuguda cab",
    "badmal jharsuguda taxi",
    "bhushan steel jharsuguda cab",
    "sambalpur junction taxi service",
    "burla sambalpur cab booking",
    "ainthapali sambalpur taxi",
    "hirakud sambalpur cab service",
    "sambalpur to raipur airport one way cab",
    "jharsuguda to raigarh korba bilaspur cab",

    // --- JAGDALPUR & BASTAR HYPER-LOCAL AREAS ---
    "jagdalpur airport taxi service",
    "jagdalpur railway station cab",
    "nmdc nagarnar steel plant taxi",
    "dalpat sagar jagdalpur cab",
    "chitrakote waterfall taxi from jagdalpur",
    "tirathgarh waterfall cab jagdalpur",
    "dantewada kondagaon kanker taxi",
    "jagdalpur to raipur airport one way cab",

    // --- UJJAIN, AYODHYA & VARANASI (PILGRIMAGE & OUTSTATION HUBS) ---
    "ujjain taxi service",
    "mahakaleshwar temple ujjain cab booking",
    "ujjain railway station taxi",
    "indore airport to ujjain cab",
    "ujjain to omkareshwar taxi",
    "chhattisgarh to ujjain mahakal tour cab",
    "ayodhya taxi service",
    "ayodhya dham railway station cab",
    "maharishi valmiki airport ayodhya taxi",
    "ram mandir ayodhya cab booking",
    "ayodhya to varanasi prayagraj cab",
    "chhattisgarh to ayodhya ram mandir tour taxi",
    "varanasi taxi service",
    "babatpur airport varanasi cab",
    "varanasi cantt railway station taxi",
    "ddu mughalsarai junction cab booking",
    "kashi vishwanath corridor varanasi taxi",
    "bhu varanasi hospital cab",
    "varanasi to ambikapur korba bilaspur raipur cab",

    // --- INBOUND CHHATTISGARH LEADS FROM OUTSIDE CITIES & PAN-INDIA ---
    "chhattisgarh tour package taxi from raipur airport",
    "chhattisgarh sightseeing cab booking",
    "cab booking for chhattisgarh from outside",
    "raipur airport pickup for korba bilaspur bhilai",
    "jharsuguda airport pickup for korba raigarh chhattisgarh",
    "ranchi to chhattisgarh one way cab",
    "patna gaya sasaram to ambikapur korba raipur cab",
    "nagpur gondia to raipur durg bhilai bilaspur cab",
    "bhubaneswar rourkela to raigarh korba raipur taxi",
    "jabalpur amarkantak to bilaspur korba raipur cab",
    "delhi mumbai kolkata flight pickup raipur airport cab",
    "bangalore hyderabad pune to raipur airport taxi",
    "nri family tour cab chhattisgarh",
    "corporate visitor cab raipur airport to korba balco ntpc",
    "bastar mainpat amarkantak tourist taxi package",

    // --- FLEET, WEDDING & SPECIAL OCCASION KEYWORDS ---
    "swift dzire taxi korba",
    "aura sedan cab korba",
    "ertiga 7 seater taxi korba raipur",
    "maruti xl6 taxi korba",
    "innova crysta hire korba raipur",
    "innova hycross rental korba",
    "bolero neo on rent korba",
    "scorpio n rental korba",
    "tempo traveller on rent korba raipur",
    "17 seater tempo traveller korba",
    "26 seater mini bus rent korba",
    "wedding car rental korba bilaspur",
    "luxury wedding car korba",
    "dulha car rent in korba",
    "ambulance or medical emergency cab korba to raipur",
  ],

  // NOTE: Do NOT set alternates.canonical in root layout.tsx so dynamic/static
  // child routes never inherit the root canonical URL.
  // Homepage (app/page.tsx) sets its own canonical: "https://khaturidescg.in".

  // Hyperlocal GEO Crawling Meta Tags (Korba Primary Hub)
  other: {
    "geo.region": "IN-CT",
    "geo.placename":
      "Korba, Raipur, Bilaspur, Ambikapur, Raigarh, Jagdalpur, Jharsuguda, Sambalpur, Varanasi, Ayodhya, Ujjain",
    "geo.position": "22.3595;82.7501",
    ICBM: "22.3595, 82.7501",
  },

  openGraph: {
    title:
      "Khatu Rides Travels Co. | 24/7 Taxi Service in Korba, Raipur & Bilaspur",
    description:
      "Lowest one-way cab fares & 24/7 airport transfers across Korba, Raipur, Bilaspur, Mainpat, Amarkantak, Dipka, Ambikapur, Raigarh, Jharsuguda & Ranchi. Clean AC cars & verified drivers.",
    url: siteUrl,
    siteName: "Khatu Rides Travels Co.",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}/hero/main%20image.png`,
        width: 1200,
        height: 630,
        alt: "Khatu Rides Travels Co. - 24/7 Taxi & One-Way Cab Service in Korba, Raipur & Bilaspur",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Khatu Rides Travels Co. | 24/7 Taxi & One-Way Cab in Korba & Raipur",
    description:
      "Book one-way outstation cabs, Raipur & Jharsuguda airport pickups, Mainpat/Amarkantak tours & corporate taxis in Korba, Raipur, Bilaspur & Ambikapur.",
    images: [`${siteUrl}/hero/main%20image.png`],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ============================================================
// ROOT LAYOUT
// ============================================================

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Unified SEO + AEO + GEO Knowledge Graph (@graph)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. PARENT ORGANIZATION ENTITY (Authority & Trust Signals)
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Khatu Rides Travels Co.",
        alternateName: [
          "Khatu Rides",
          "Khatu Rides Travels",
          "Khatu Rides Taxi Service Korba",
          "Khatu Rides One-Way Taxi Raipur",
        ],
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/logo.png`,
        },
        image: `${siteUrl}/hero/main%20image.png`,
        email: "khaturides@gmail.com",
        description:
          "Chhattisgarh's leading 24/7 taxi, one-way cab, airport transfer, tourist cab (Mainpat, Amarkantak, Bhoramdeo, Bastar, Ujjain, Ayodhya, Varanasi), and corporate fleet provider headquartered in Korba with active hubs in Raipur, Bilaspur, Ambikapur, Raigarh, Jagdalpur, Jharsuguda, Sambalpur, Garhwa, and Ranchi.",
        knowsAbout: [
          "One Way Outstation Taxi Service in Chhattisgarh",
          "Korba to Raipur, Bilaspur, Mainpat & Amarkantak Cab Service",
          "Swami Vivekananda Airport Raipur Transfers for Inbound Travellers",
          "Veer Surendra Sai Airport Jharsuguda Transfers",
          "Bilasa Devi Kevat Airport Chakarbhata Transfers",
          "Darima Airport Ambikapur & Jagdalpur Airport Transfers",
          "Chhattisgarh Tourism & Pilgrimage Cab Packages (Mainpat, Bastar, Ujjain, Ayodhya, Varanasi)",
          "Corporate Monthly Car Rental for NTPC, BALCO, SECL, NMDC, Vedanta & JSPL",
          "Swift Dzire, Maruti Ertiga, Toyota Innova Crysta & Tempo Traveller Hire",
        ],
        areaServed: [
          { "@type": "State", name: "Chhattisgarh" },
          { "@type": "State", name: "Jharkhand" },
          { "@type": "State", name: "Odisha" },
          { "@type": "State", name: "Madhya Pradesh" },
          { "@type": "State", name: "Uttar Pradesh" },
          { "@type": "State", name: "Bihar" },
          { "@type": "State", name: "Maharashtra" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: korbaPhone,
            contactType: "customer service",
            areaServed: [
              "Korba",
              "Bilaspur",
              "Champa",
              "Raigarh",
              "Ambikapur",
              "Mainpat",
              "Amarkantak",
              "Jharsuguda",
              "Ranchi",
              "Garhwa",
              "Varanasi",
              "Ayodhya",
              "Ujjain",
              "IN",
            ],
            availableLanguage: ["Hindi", "English"],
          },
          {
            "@type": "ContactPoint",
            telephone: raipurPhone,
            contactType: "reservations",
            areaServed: [
              "Raipur",
              "Bilaspur",
              "Durg",
              "Bhilai",
              "Korba",
              "Jagdalpur",
              "Raigarh",
              "Sambalpur",
              "Nagpur",
              "IN",
            ],
            availableLanguage: ["Hindi", "English"],
          },
        ],
      },

      // 2. WEBSITE ENTITY WITH SITELINKS SEARCHBOX
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Khatu Rides Travels Co.",
        alternateName: ["Khatu Rides", "khaturidescg.in"],
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/routes?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },

      // 3. KORBA HEAD OFFICE ENTITY (Valid LocalBusiness + TravelAgency for AggregateRating)
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${siteUrl}/#korba-branch`,
        name: "Khatu Rides Travels Co. - Taxi Service in Korba",
        url: `${siteUrl}/taxi-service-in/korba`,
        image: `${siteUrl}/hero/main%20image.png`,
        logo: `${siteUrl}/logo.png`,
        telephone: korbaPhone,
        email: "khaturides@gmail.com",
        priceRange: "₹₹",
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "72",
          bestRating: "5",
          worstRating: "1",
        },
        description:
          "Top-rated 24/7 taxi service in Korba at Bus Stand Road. Instant pickup across Transport Nagar, Kosabadi, MP Nagar, Niharika, Ghantaghar, BALCO, NTPC Jamnipali, Dipka, Gevra, Kusmunda, Katghora, Chhuri & Urga for Raipur Airport, Bilaspur, Uslapur, Raigarh, Mainpat, Amarkantak, Ambikapur, Jharsuguda, Ranchi, Varanasi, Ayodhya & Ujjain.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Bus Stand Road",
          addressLocality: "Korba",
          addressRegion: "Chhattisgarh",
          postalCode: "495684",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 22.3595,
          longitude: 82.7501,
        },
        areaServed: [
          { "@type": "City", name: "Korba" },
          { "@type": "Place", name: "Bus Stand Road, Korba" },
          { "@type": "Place", name: "Transport Nagar, Korba" },
          { "@type": "Place", name: "Kosabadi, Korba" },
          { "@type": "Place", name: "MP Nagar, Korba" },
          { "@type": "Place", name: "Niharika Chowk, Korba" },
          { "@type": "Place", name: "Ghantaghar, Korba" },
          { "@type": "Place", name: "BALCO Nagar, Korba" },
          { "@type": "Place", name: "NTPC Jamnipali, Korba" },
          { "@type": "Place", name: "Dipka, Korba" },
          { "@type": "Place", name: "Gevra, Korba" },
          { "@type": "Place", name: "Kusmunda, Korba" },
          { "@type": "Place", name: "Katghora, Korba" },
          { "@type": "Place", name: "Chhuri, Korba" },
          { "@type": "Place", name: "Urga, Korba" },
          { "@type": "City", name: "Champa" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "Place", name: "Uslapur, Bilaspur" },
          { "@type": "Place", name: "Vyapar Vihar, Bilaspur" },
          { "@type": "City", name: "Raigarh" },
          { "@type": "Place", name: "JSPL Jindal Nagar, Raigarh" },
          { "@type": "City", name: "Ambikapur" },
          { "@type": "Place", name: "Darima Airport, Ambikapur" },
          { "@type": "Place", name: "Mainpat, Surguja" },
          { "@type": "Place", name: "Amarkantak" },
          { "@type": "City", name: "Jharsuguda" },
          { "@type": "Place", name: "Veer Surendra Sai Airport, Jharsuguda" },
          { "@type": "City", name: "Ranchi" },
          { "@type": "City", name: "Garhwa" },
          { "@type": "City", name: "Varanasi" },
          { "@type": "City", name: "Ayodhya" },
          { "@type": "City", name: "Ujjain" },
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      },

      // 4. RAIPUR AIRPORT & ONE-WAY HUB ENTITY (Valid LocalBusiness + TravelAgency)
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": `${siteUrl}/#raipur-branch`,
        name: "Khatu Rides One-Way Taxi Raipur",
        url: `${siteUrl}/taxi-service-in/raipur`,
        image: `${siteUrl}/hero/main%20image.png`,
        logo: `${siteUrl}/logo.png`,
        telephone: raipurPhone,
        email: "khaturides@gmail.com",
        priceRange: "₹₹",
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "72",
          bestRating: "5",
          worstRating: "1",
        },
        description:
          "24/7 Raipur taxi & Swami Vivekananda Airport (Mana) pickup/drop service for domestic & inbound travellers. Affordable one-way cabs from Raipur to Bilaspur, Korba, Durg, Bhilai, Raigarh, Ambikapur, Mainpat, Jagdalpur, Bastar, Sambalpur, Jharsuguda, Nagpur & Ranchi.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mana Airport & Station Road Hub",
          addressLocality: "Raipur",
          addressRegion: "Chhattisgarh",
          postalCode: "492001",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 21.2514,
          longitude: 81.6296,
        },
        areaServed: [
          { "@type": "City", name: "Raipur" },
          { "@type": "Place", name: "Swami Vivekananda Airport, Mana, Raipur" },
          { "@type": "Place", name: "Raipur Railway Station" },
          { "@type": "Place", name: "Telibandha, Raipur" },
          { "@type": "Place", name: "Tatibandh, Raipur" },
          { "@type": "Place", name: "Shankar Nagar, Raipur" },
          { "@type": "Place", name: "VIP Road, Raipur" },
          { "@type": "Place", name: "Nava Raipur Atal Nagar" },
          { "@type": "City", name: "Bilaspur" },
          { "@type": "City", name: "Korba" },
          { "@type": "City", name: "Durg" },
          { "@type": "City", name: "Bhilai" },
          { "@type": "City", name: "Raigarh" },
          { "@type": "City", name: "Ambikapur" },
          { "@type": "City", name: "Jagdalpur" },
          { "@type": "Place", name: "Chitrakote & Bastar" },
          { "@type": "City", name: "Sambalpur" },
          { "@type": "Place", name: "Burla & Hirakud, Sambalpur" },
          { "@type": "City", name: "Jharsuguda" },
          { "@type": "City", name: "Nagpur" },
          { "@type": "City", name: "Ranchi" },
        ],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      },

      // 5. HIGH-DEMAND ROUTE & DISTANCE CATALOG (Linked to Live Hub & Route URLs)
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#popular-routes`,
        name: "Top Intercity, Airport & Tourist Taxi Routes in Chhattisgarh",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Korba to Raipur & Swami Vivekananda Airport One-Way Cab (200 km | 4 hrs)",
            url: `${siteUrl}/cab-service/korba-to-raipur`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Raipur to Bilaspur & Bilaspur to Raipur Airport One-Way Taxi (120 km | 2.5 hrs)",
            url: `${siteUrl}/cab-service/raipur-to-bilaspur`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Korba to Mainpat Hill Station Tour Cab & Distance Guide (165 km | 3.5 - 4 hrs)",
            url: `${siteUrl}/tour-packages/korba-to-mainpat-tour`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Raigarh to Mainpat & Ambikapur to Mainpat Weekend Taxi (195 km / 50 km)",
            url: `${siteUrl}/tour-packages/ambikapur-to-mainpat-tour`,
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Korba & Raigarh to Amarkantak Pilgrimage Taxi Service (145 km | 3.5 hrs)",
            url: `${siteUrl}/tour-packages/korba-to-amarkantak-tour`,
          },
          {
            "@type": "ListItem",
            position: 6,
            name: "Korba to Dipka, Gevra, Kusmunda & Katghora Local/Outstation Cab (35 - 45 km)",
            url: `${siteUrl}/cab-service/korba-to-dipka`,
          },
          {
            "@type": "ListItem",
            position: 7,
            name: "Bilaspur to Korba & Dipka One-Way AC Taxi Service (95 - 110 km | 2.5 hrs)",
            url: `${siteUrl}/cab-service/bilaspur-to-korba`,
          },
          {
            "@type": "ListItem",
            position: 8,
            name: "Jharsuguda Airport (JRG) to Korba, BALCO & Raigarh One-Way Cab (180 km | 4 hrs)",
            url: `${siteUrl}/airport-taxi/jharsuguda-airport-to-korba`,
          },
          {
            "@type": "ListItem",
            position: 9,
            name: "Ranchi, Sambalpur & Nagpur to Chhattisgarh One-Way & Inbound Taxi",
            url: `${siteUrl}/outstation-cabs/ranchi-to-korba`,
          },
          {
            "@type": "ListItem",
            position: 10,
            name: "Puri to Raipur & Chhattisgarh Interstate One-Way Cab Service (580 km | 11 - 12 hrs)",
            url: `${siteUrl}/puri-to-raipur-cab`,
          },
        ],
      },

      // 6. AEO / GEO FAQ SCHEMA (Targets GSC Distance, Fare & Inbound Chhattisgarh Leads)
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the distance and taxi fare from Korba to Mainpat (कोरबा से मैनपाट की दूरी कितनी है)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The road distance from Korba to Mainpat is approximately 165 km via Katghora–Pasan–Udaipur (around 3.5 to 4 hours drive). Khatu Rides Travels Co. provides clean Swift Dzire, Ertiga, and Innova Crysta cabs for Mainpat one-way drops and weekend sightseeing packages starting at transparent per-km rates. Call +91-9893694232.",
            },
          },
          {
            "@type": "Question",
            name: "How much is the one-way cab fare from Raipur to Bilaspur and Korba?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Khatu Rides offers dedicated one-way cabs from Raipur and Swami Vivekananda Airport to Bilaspur (120 km) and Korba (200 km) where you pay only for a single-side trip with zero return fare and no hidden toll surprises.",
            },
          },
          {
            "@type": "Question",
            name: "What is the distance from Korba to Dipka and Bilaspur to Dipka by road?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Korba to Dipka (SECL) distance is about 38–42 km (1 hour), and Bilaspur to Dipka distance is about 95 km (2.5 hours). We offer 24/7 pickup and drop taxis for Dipka, Gevra, Kusmunda, and Katghora.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide taxi service from Korba and Raigarh to Amarkantak?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Khatu Rides operates daily one-way and same-day round-trip cabs from Korba (approx. 145 km via Katghora–Pendra) and Raigarh (approx. 235 km) to Amarkantak with experienced hill drivers.",
            },
          },
          {
            "@type": "Question",
            name: "Can travellers visiting Chhattisgarh from outside book airport pickup and multi-day tour cabs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! Travellers arriving from Delhi, Mumbai, Kolkata, Bangalore, Hyderabad, Pune, Ranchi, or Nagpur at Raipur Airport (Mana), Jharsuguda Airport (JRG), Bilaspur, or Jagdalpur can pre-book 24/7 airport pickups, Bastar-Chitrakote tours, Mainpat packages, and interstate cabs to Varanasi, Ayodhya, and Ujjain.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer corporate monthly cab rentals for NTPC, BALCO, SECL, NMDC, and JSPL?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Khatu Rides Travels Co. supplies verified commercial sedans and SUVs (Dzire, Ertiga, Innova Crysta) on daily and monthly contracts with GST billing for NTPC Jamnipali, BALCO Township, SECL Gevra/Dipka/Kusmunda, NMDC Nagarnar, and JSPL Raigarh.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="en-IN"
      className="scroll-smooth"
      style={
        {
          "--font-sans":
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
          fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
        } as React.CSSProperties
      }
    >
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-18502918680" strategy="afterInteractive"/>

        <Script id="google-tag-and-conversions" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){ dataLayer.push(arguments); }
            gtag('js', new Date());

            gtag('config', 'G-FXZZCTGQ4', {
              anonymize_ip: true
            });
            gtag('config', 'AW-18502918680');

            window.gtag_report_conversion = function(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              if (typeof gtag === 'function') {
                gtag('event', 'conversion', {
                  'send_to': 'AW-18502918680/j4qnCNWBlKQdEJjE8PZE',
                  'value': 1.0,
                  'currency': 'INR',
                  'event_callback': callback
                });
              } else {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              }
              return false;
            };
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="antialiased bg-slate-50 text-slate-800 min-h-screen flex flex-col overflow-x-hidden">
        <main className="grow w-full flex flex-col">{children}</main>

        <PopularSearches/>
        {/* Public popup and footer are hidden automatically on every /admin route. */}
        <SiteChrome/>
      </body>
    </html>
  );
}