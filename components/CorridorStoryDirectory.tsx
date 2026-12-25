// components/CorridorStoryDirectory.tsx

import React from "react";
import Link from "next/link";
import {
  Hospital,
  Building2,
  MapPin,
  Navigation,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export type DirectoryLandmark = {
  slug: string;
  name: string;
  city: "Korba" | "Raipur";
  kind: "locality" | "hospital" | "hotel" | "transit";
};

interface CorridorStoryDirectoryProps {
  fromSlug: string;
  fromName: string;
  toName: string;
  businessName?: string;
  korbaLandmarks: DirectoryLandmark[];
  raipurLandmarks: DirectoryLandmark[];
}

function renderLinkedSentences(
  items: DirectoryLandmark[],
  buildHref: (item: DirectoryLandmark) => string,
  connectorPhrase: string
) {
  return items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    const isSecondLast = idx === items.length - 2;
    return (
      <React.Fragment key={item.slug}>
        <Link
          href={buildHref(item)}
          className="font-bold text-[#063b8f] underline decoration-blue-200 underline-offset-4 transition hover:text-amber-700 hover:decoration-amber-400"
        >
          {item.name}
        </Link>
        {!isLast && (isSecondLast ? ` ${connectorPhrase} ` : ", ")}
      </React.Fragment>
    );
  });
}

export default function CorridorStoryDirectory({
  fromSlug,
  fromName,
  toName,
  businessName = "Khatu Rides Travels Co.",
  korbaLandmarks,
  raipurLandmarks,
}: CorridorStoryDirectoryProps) {
  const korbaHospitals = korbaLandmarks.filter((l) => l.kind === "hospital");
  const raipurHospitals = raipurLandmarks.filter((l) => l.kind === "hospital");
  const allHospitals = [...korbaHospitals, ...raipurHospitals];

  const korbaHotels = korbaLandmarks.filter((l) => l.kind === "hotel");
  const raipurHotels = raipurLandmarks.filter((l) => l.kind === "hotel");
  const allHotels = [...korbaHotels, ...raipurHotels];

  const korbaLocalities = korbaLandmarks.filter(
    (l) => l.kind !== "hospital" && l.kind !== "hotel"
  );
  const raipurLocalities = raipurLandmarks.filter(
    (l) => l.kind !== "hospital" && l.kind !== "hotel"
  );

  return (
    <section
      aria-label="Korba and Raipur Taxi, Cab and Rental Car Coverage Story"
      className="border-t border-slate-200 bg-white py-16"
    >
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#063b8f]">
            Corridor Narrative &amp; Local Dispatch Guide
          </p>
          <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            How {businessName} Connects {fromName} and {toName} Through Every
            Hospital, Hotel &amp; Locality
          </h2>
          <p className="text-sm leading-7 text-slate-600 sm:text-base">
            Whether a family is coordinating an urgent medical visit from{" "}
            <strong>{fromName}</strong> to <strong>{toName}</strong>, a
            corporate guest is booking a rental car between stays, or a
            traveller needs a direct one-way cab without return-fare pressure,
            our dispatch maps every pickup and drop to real neighbourhoods.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* 1. Hospitals Story Block */}
          <article className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
                <Hospital className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-black text-slate-950">
                Hospitals (Korba &amp; Raipur)
              </h3>
            </div>
            <p className="text-sm leading-7 text-slate-700">
              For medical travel, patient attendants, and specialist
              appointments, our one-way taxi and rental car desk operates
              doorstep transfers linking{" "}
              {renderLinkedSentences(
                allHospitals,
                (h) => `/taxi-booking/${fromSlug}-to-${h.slug}`,
                "and"
              )}
              . Drivers coordinate arrival gates and calm highway pacing so
              families can book a dependable local car or outstation cab at any
              hour.
            </p>
            <p className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Priority AC sedan &amp; 7-seater MUV dispatch for medical routes
            </p>
          </article>

          {/* 2. Hotels & Stays Story Block */}
          <article className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-[#063b8f]">
                <Building2 className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-black text-slate-950">
                Hotels &amp; Stays (Korba &amp; Raipur)
              </h3>
            </div>
            <p className="text-sm leading-7 text-slate-700">
              Business executives, auditors, and wedding guests checking in or
              out of{" "}
              {renderLinkedSentences(
                allHotels,
                (ht) => `/taxi-booking/${fromSlug}-to-${ht.slug}`,
                "and"
              )}{" "}
              rely on {businessName} for punctual hotel cab service, hourly
              rental cars, and direct intercity drops with clean cabins.
            </p>
            <p className="flex items-center gap-2 text-xs font-semibold text-[#063b8f]">
              <Navigation className="h-4 w-4 shrink-0" />
              Corporate-ready billing &amp; executive pickup coordination
            </p>
          </article>

          {/* 3. Korba Localities Story Block */}
          <article className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                <MapPin className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-black text-slate-950">
                Korba Localities
              </h3>
            </div>
            <p className="text-sm leading-7 text-slate-700">
              Across the Korba power, mining, and residential belt—including{" "}
              {renderLinkedSentences(
                korbaLocalities,
                (l) => `/taxi-booking/${l.slug}-to-aiims-raipur`,
                "and"
              )}
              —passengers book local cars for daily errands, one-way taxis to
              Raipur, and railway transfers without waiting on uncertain app
              cancellations.
            </p>
          </article>

          {/* 4. Raipur Localities Story Block */}
          <article className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-800">
                <MapPin className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-black text-slate-950">
                Raipur Localities
              </h3>
            </div>
            <p className="text-sm leading-7 text-slate-700">
              In Chhattisgarh&apos;s capital corridor—covering{" "}
              {renderLinkedSentences(
                raipurLocalities,
                (l) => `/taxi-booking/korba-to-${l.slug}`,
                "and"
              )}
              —our cab service supports airport drops, station pickups, rental
              car schedules, and direct one-way return journeys back toward
              Korba.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}