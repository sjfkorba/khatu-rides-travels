"use client";

import { useState } from "react";
import { Calculator, MessageCircle, PhoneCall, Plus, X } from "lucide-react";

interface RouteFloatingActionsProps {
  phoneTel: string;
  whatsappNumber: string;
  whatsappText: string;
  calculatorTargetId?: string;
}

export default function RouteFloatingActions({
  phoneTel,
  whatsappNumber,
  whatsappText,
  calculatorTargetId = "fare-calculator",
}: RouteFloatingActionsProps) {
  const [open, setOpen] = useState(false);

  const jumpToCalculator = () => {
    setOpen(false);
    const el = document.getElementById(calculatorTargetId);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col-reverse items-center gap-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close quick actions" : "Open quick actions"}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-xl shadow-amber-500/25 ring-2 ring-amber-300/60 transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        <span
          className={`transition-transform duration-300 ${
            open ? "rotate-90" : "rotate-0"
          }`}
        >
          {open ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
        </span>
      </button>

      <div
        className={`flex flex-col-reverse items-center gap-2.5 transition-all duration-300 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <a
          href={`tel:${phoneTel}`}
          aria-label="Call booking desk"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-amber-400 shadow-lg ring-1 ring-white/15 transition-transform duration-200 hover:scale-110"
        >
          <PhoneCall className="h-5 w-5" />
        </a>

        <a
          href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp booking desk"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg ring-1 ring-emerald-300/30 transition-transform duration-200 hover:scale-110"
        >
          <MessageCircle className="h-5 w-5" />
        </a>

        <button
          type="button"
          onClick={jumpToCalculator}
          aria-label="Jump to fare calculator"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg ring-1 ring-slate-200 transition-transform duration-200 hover:scale-110"
        >
          <Calculator className="h-5 w-5 text-amber-600" />
        </button>
      </div>
    </div>
  );
}