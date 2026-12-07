"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calculator, ChevronRight, Phone, X } from "lucide-react";
import { PHONE, PHONE_DISPLAY } from "./data";
import TourPackageCalculator from "@/components/TourPackageCalculator";

const SECOND_PHONE = "9893694232";
const SECOND_PHONE_DISPLAY = "98936 94232";
const WHATSAPP_URL = "https://wa.me/919244137353";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
  { label: "Invoice", href: "/my-invoices" },
  { label: "Fleet", href: "/fleet" },
  { label: "Services", href: "/services" },
  { label: "Book Online", href: "/online-taxi-booking" },
];

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M16 3.2C9 3.2 3.3 8.8 3.3 15.8c0 2.2.6 4.4 1.7 6.3L3.2 28.8l6.9-1.8c1.8 1 3.8 1.5 5.9 1.5 7 0 12.7-5.7 12.7-12.7S23 3.2 16 3.2Zm0 23.1c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4a10.6 10.6 0 0 1-1.6-5.5C5.4 10.9 10.2 6.1 16 6.1s10.6 4.8 10.6 10.7S21.8 26.3 16 26.3Zm5.8-7.9c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-1.9-.9-3.1-1.7-4.3-3.7-.3-.5.3-.5.9-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.3c.2.2 2.3 3.6 5.7 5 2.1.9 2.9 1 4 .8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.2-.2-.3-.5-.5Z"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const pathname = usePathname();

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setOpen(false);

  const openTourCalculator = () => {
    setOpen(false);
    setCalculatorOpen(true);
  };

  const handleCall = (phone: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const telUrl = `tel:${phone}`;

    if (
      typeof window !== "undefined" &&
      typeof (window as unknown as { gtag_report_conversion?: (u: string) => void })
        .gtag_report_conversion === "function"
    ) {
      (
        window as unknown as { gtag_report_conversion: (u: string) => void }
      ).gtag_report_conversion(telUrl);
    } else {
      window.location.href = telUrl;
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[100] border-b border-orange-100/90 bg-[#fffaf5]/95 shadow-[0_2px_14px_rgba(15,23,42,0.06)] backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-5 lg:h-[66px] lg:px-6">
          {/* BRAND LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Khatu Rides Travels Co. Home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/new_logo.png"
              alt="Khatu Rides Travels Co."
              width={180}
              height={54}
              priority
              className="h-auto w-[116px] object-contain sm:w-[130px] xl:w-[142px]"
            />
          </Link>

          {/* DESKTOP NAVIGATION (SINGLE-LINE, CLEAN PILL BAR) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-0.5 rounded-full border border-orange-200/70 bg-white/85 p-1 shadow-xs xl:flex"
          >
            {links.map((link) => {
              const isActive = isActiveLink(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={[
                    "whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide transition-all duration-200",
                    isActive
                      ? "bg-orange-500 text-white shadow-xs"
                      : "text-slate-700 hover:bg-orange-50 hover:text-orange-700",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* TOUR CALCULATOR PILL */}
            <button
              type="button"
              onClick={openTourCalculator}
              className={[
                "ml-0.5 flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide transition-all duration-200",
                calculatorOpen
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-orange-100/90 text-orange-800 hover:bg-orange-500 hover:text-white",
              ].join(" ")}
            >
              <Calculator className="h-3.5 w-3.5 shrink-0" strokeWidth={2.6} />
              <span>Tour Calculator</span>
            </button>
          </nav>

          {/* DESKTOP ACTION BUTTONS (SINGLE-LINE, NO WRAPPING) */}
          <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
            {/* WHATSAPP */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Khatu Rides Travels on WhatsApp"
              className="flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-3 text-[11px] font-extrabold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span className="hidden 2xl:inline">WhatsApp</span>
            </a>

            {/* PRIMARY NUMBER */}
            <a
              href={`tel:${PHONE}`}
              onClick={(e) => handleCall(PHONE, e)}
              aria-label={`Call Khatu Rides at ${PHONE_DISPLAY}`}
              className="flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-orange-500 px-3.5 text-[11px] font-extrabold tracking-tight text-white shadow-xs transition hover:bg-orange-600"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2.7} />
              <span>{PHONE_DISPLAY}</span>
            </a>

            {/* SECONDARY NUMBER */}
            <a
              href={`tel:${SECOND_PHONE}`}
              onClick={(e) => handleCall(SECOND_PHONE, e)}
              aria-label={`Call Khatu Rides at ${SECOND_PHONE_DISPLAY}`}
              className="flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-slate-900 px-3.5 text-[11px] font-extrabold tracking-tight text-white shadow-xs transition hover:bg-slate-800"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-orange-400" strokeWidth={2.7} />
              <span>{SECOND_PHONE_DISPLAY}</span>
            </a>
          </div>

          {/* MOBILE & TABLET QUICK ACTIONS */}
          <div className="flex items-center gap-1.5 xl:hidden">
            {/* QUICK TOUR CALCULATOR ICON BUTTON (TABLET/MOBILE) */}
            <button
              type="button"
              onClick={openTourCalculator}
              aria-label="Open Tour Package Calculator"
              className="flex h-9 items-center gap-1 whitespace-nowrap rounded-full border border-orange-200 bg-orange-50 px-2.5 text-[10px] font-extrabold uppercase tracking-wide text-orange-700 transition active:scale-95 sm:px-3 sm:text-[11px]"
            >
              <Calculator className="h-3.5 w-3.5 shrink-0" strokeWidth={2.6} />
              <span className="hidden sm:inline">Fare Calc</span>
            </button>

            {/* QUICK WHATSAPP */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 transition active:scale-95"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>

            {/* PRIMARY CALL */}
            <a
              href={`tel:${PHONE}`}
              onClick={(e) => handleCall(PHONE, e)}
              aria-label={`Call ${PHONE_DISPLAY}`}
              className="flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-orange-500 px-3 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-xs transition active:scale-95"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2.7} />
              <span>Call</span>
            </a>

            {/* HAMBURGER TOGGLE */}
            <button
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className={[
                "flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 active:scale-95",
                open
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-slate-200 bg-white text-slate-800 hover:border-orange-300",
              ].join(" ")}
            >
              {open ? (
                <X className="h-4 w-4" strokeWidth={2.6} />
              ) : (
                <span className="flex w-4 flex-col gap-[3.5px]" aria-hidden="true">
                  <span className="h-[2px] w-4 rounded-full bg-current" />
                  <span className="h-[2px] w-4 rounded-full bg-current" />
                  <span className="h-[2px] w-4 rounded-full bg-current" />
                </span>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE & TABLET DRAWER MENU */}
        {open && (
          <div className="absolute left-0 top-full w-full border-b border-orange-100 bg-[#fffaf5]/98 shadow-[0_16px_36px_rgba(15,23,42,0.14)] backdrop-blur-2xl xl:hidden">
            <nav className="mx-auto max-w-[1440px] px-3 py-4 sm:px-5">
              {/* CLEAN 2-COLUMN NAVIGATION GRID ON MOBILE */}
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {links.map((link) => {
                  const isActive = isActiveLink(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={[
                        "flex min-h-[42px] items-center justify-between rounded-xl px-3.5 text-[11px] font-extrabold uppercase tracking-wide transition-all",
                        isActive
                          ? "bg-orange-500 text-white shadow-xs"
                          : "border border-slate-200/80 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-700",
                      ].join(" ")}
                    >
                      <span className="truncate">{link.label}</span>
                      <ChevronRight
                        className={[
                          "h-3.5 w-3.5 shrink-0",
                          isActive ? "text-white" : "text-slate-400",
                        ].join(" ")}
                        strokeWidth={2.6}
                      />
                    </Link>
                  );
                })}
              </div>

              {/* FULL-WIDTH TOUR PACKAGE CALCULATOR CTA */}
              <button
                type="button"
                onClick={openTourCalculator}
                className="mt-2.5 flex min-h-[44px] w-full items-center justify-between rounded-xl border border-orange-300 bg-gradient-to-r from-orange-50 to-amber-50 px-4 text-xs font-extrabold uppercase tracking-wide text-orange-800 shadow-2xs transition active:scale-[0.99]"
              >
                <span className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-orange-600" strokeWidth={2.6} />
                  Tour Package Fare Calculator
                </span>
                <ChevronRight className="h-4 w-4 text-orange-600" strokeWidth={2.6} />
              </button>

              {/* DIRECT CONTACT ACTION CARDS */}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-orange-100 pt-3">
                <a
                  href={`tel:${PHONE}`}
                  onClick={(e) => {
                    closeMenu();
                    handleCall(PHONE, e);
                  }}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-orange-500 px-3 text-xs font-extrabold text-white shadow-xs transition active:scale-[0.98]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2.7} />
                  <span>{PHONE_DISPLAY}</span>
                </a>

                <a
                  href={`tel:${SECOND_PHONE}`}
                  onClick={(e) => {
                    closeMenu();
                    handleCall(SECOND_PHONE, e);
                  }}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-900 px-3 text-xs font-extrabold text-white shadow-xs transition active:scale-[0.98]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-orange-400" strokeWidth={2.7} />
                  <span>{SECOND_PHONE_DISPLAY}</span>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  aria-label="Chat with Khatu Rides Travels on WhatsApp"
                  className="col-span-2 flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-xs font-extrabold uppercase tracking-wide text-emerald-700 transition active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Chat on WhatsApp (Instant Booking)</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* TOUR PACKAGE CALCULATOR MODAL OVERLAY */}
      {calculatorOpen && (
        <div
          className="fixed inset-0 z-[150] flex items-start justify-center overflow-y-auto bg-slate-950/75 p-2 backdrop-blur-xs sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Tour Package Fare Calculator"
        >
          <div className="relative my-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-2xl">
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <Calculator className="h-4 w-4" strokeWidth={2.6} />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Khatu Rides Tour Package Calculator
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">
                    Instant Multi-Day Outstation &amp; Pilgrimage Fare Estimator
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCalculatorOpen(false)}
                aria-label="Close Tour Calculator"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 transition hover:bg-orange-500 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Embedded TourPackageCalculator Component */}
            <div className="max-h-[85vh] overflow-y-auto">
              <TourPackageCalculator />
            </div>
          </div>
        </div>
      )}
    </>
  );
}