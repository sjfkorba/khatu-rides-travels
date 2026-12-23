"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import {
  downloadFinalInvoicePdf,
  FinalInvoiceData,
} from "@/lib/generateFinalInvoicePdf";

type VehicleLine = {
  vehicleType?: string;
  variant?: string;
  quantity?: number;
  ratePerVehicle?: number;
  total?: number;
};

type Payment = {
  id: string;
  amount: number;
  paymentDate: string;
  paymentMode: string;
  transactionId?: string;
  note?: string;
};

type Booking = {
  bookingNumber: string;
  bookingType?: string;
  bookingDate?: string;
  journeyDate?: string;
  pickupTime?: string;

  customerName: string;
  customerMobile: string;

  pickupLocation: string;
  dropLocation: string;

  vehicles?: VehicleLine[];

  totalAmount?: number;
  advanceAmount?: number;
  paidAmount?: number;
  balanceAmount?: number;

  status?: string;
  remarks?: string;
};

const SERVICE_CITIES = [
  "Raipur",
  "Korba",
  "Bilaspur",
  "Raigarh",
  "Jharsuguda",
  "Ambikapur",
  "Ranchi",
  "Patna",
  "Varanasi",
  "Rourkela",
] as const;

function money(value: number) {
  return `₹${Math.round(value || 0).toLocaleString("en-IN")}`;
}

function dateText(value?: string) {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function FinalInvoicePage() {
  const params = useParams();
  const router = useRouter();

  const bookingId = String(params.id);

  const [booking, setBooking] = useState<Booking | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [watermarkSrc, setWatermarkSrc] = useState("/new_logo_icon.png");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);

        const bookingSnap = await getDoc(
          doc(db, "advance_bookings", bookingId)
        );

        if (!bookingSnap.exists()) {
          setError("Booking not found.");
          return;
        }

        const bookingData = bookingSnap.data() as Booking;

        setBooking(bookingData);

        const paymentsRef = collection(
          db,
          "advance_bookings",
          bookingId,
          "payments"
        );

        let paymentDocs;

        try {
          paymentDocs = await getDocs(
            query(paymentsRef, orderBy("paymentDate", "desc"))
          );
        } catch {
          paymentDocs = await getDocs(paymentsRef);
        }

        const paymentList: Payment[] = paymentDocs.docs.map((paymentDoc) => {
          const data = paymentDoc.data();

          return {
            id: paymentDoc.id,
            amount: Number(data.amount || 0),
            paymentDate: String(data.paymentDate || ""),
            paymentMode: String(data.paymentMode || ""),
            transactionId: data.transactionId
              ? String(data.transactionId)
              : "",
            note: data.note ? String(data.note) : "",
          };
        });

        setPayments(paymentList);
      } catch (err) {
        console.error(err);
        setError("Unable to load invoice.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [bookingId]);

  const paidAmount = useMemo(() => {
    if (!booking) return 0;

    if (payments.length) {
      return payments.reduce(
        (sum, payment) => sum + Number(payment.amount || 0),
        0
      );
    }

    return Number(booking.paidAmount ?? booking.advanceAmount ?? 0);
  }, [booking, payments]);

  const totalAmount = Number(booking?.totalAmount || 0);

  const balanceAmount = Math.max(totalAmount - paidAmount, 0);

  const isPaid =
    String(booking?.status || "").toUpperCase() === "PAID" ||
    balanceAmount <= 0;

  function downloadInvoice() {
    if (!booking) return;

    const data: FinalInvoiceData = {
      bookingNumber: booking.bookingNumber,
      bookingType: booking.bookingType,
      bookingDate: booking.bookingDate,
      journeyDate: booking.journeyDate,
      pickupTime: booking.pickupTime,

      customerName: booking.customerName,
      customerMobile: booking.customerMobile,

      pickupLocation: booking.pickupLocation,
      dropLocation: booking.dropLocation,

      vehicles: booking.vehicles || [],

      totalAmount,
      paidAmount,
      balanceAmount,

      status: booking.status,
      remarks: booking.remarks,

      payments,

      signatory: {
        signatoryName: "Authorised Signatory",
        designation: "For KHATU RIDES TRAVELS CO.",
        showDigitalSeal: true,
      },
    };

    downloadFinalInvoicePdf(data);
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 p-6">
        <div className="mx-auto max-w-5xl animate-pulse rounded-[28px] bg-white p-10 shadow-sm">
          Loading invoice...
        </div>
      </main>
    );
  }

  if (error || !booking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-black text-slate-900">
            {error || "Invoice unavailable"}
          </h1>

          <button
            onClick={() =>
              router.push(`/admin/advance-bookings/${bookingId}`)
            }
            className="mt-5 rounded-xl bg-[#051B3A] px-5 py-3 text-sm font-bold text-white"
          >
            Back to Booking
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 sm:p-6">
      <div className="mx-auto max-w-5xl">
        {/* ACTION BAR */}

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            onClick={() =>
              router.push(`/admin/advance-bookings/${bookingId}`)
            }
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            ← Back
          </button>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => window.print()}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              Print
            </button>

            <button
              onClick={downloadInvoice}
              className="rounded-xl bg-[#051B3A] px-5 py-3 text-sm font-black text-white shadow-lg transition hover:bg-[#0a2b5c]"
            >
              Download PDF
            </button>
          </div>
        </div>

        {/* INVOICE */}

        <section className="relative overflow-hidden rounded-[28px] bg-white shadow-xl">
          {/* TOP MULTICOLOR ACCENT BAR */}

          <div className="grid h-1.5 w-full grid-cols-[52fr_16fr_12fr_20fr]">
            <div className="bg-[#051B3A]" />
            <div className="bg-teal-600" />
            <div className="bg-amber-500" />
            <div className="bg-[#F97316]" />
          </div>

          {/* CENTER ICON-ONLY WATERMARK */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
          >
            <img
              src={watermarkSrc}
              alt=""
              onError={() => {
                if (watermarkSrc !== "/new_logo.png") {
                  setWatermarkSrc("/new_logo.png");
                }
              }}
              className="h-64 w-64 object-contain opacity-[0.065] sm:h-80 sm:w-80"
            />
          </div>

          {/* HEADER */}

          <div className="relative z-10 border-b border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div>
                <img
                  src="/new_logo.png"
                  alt="KHATU RIDES TRAVELS CO."
                  className="h-14 w-auto object-contain sm:h-16"
                />

                <div className="mt-3 space-y-0.5 text-xs text-slate-500">
                  <div>Online Booking: www.khaturidescg.in</div>
                  <div>
                    24x7 Support: +91 98936 94232 | +91 92441 37353
                  </div>
                </div>
              </div>

              <div className="sm:text-right">
                <div className="text-2xl font-black tracking-tight text-[#051B3A]">
                  TRAVEL INVOICE
                </div>

                <div className="mt-1 text-sm font-extrabold text-[#F97316]">
                  #{booking.bookingNumber}
                </div>

                <div className="mt-1 text-xs text-slate-500">
                  Invoice Date: {dateText(booking.bookingDate)}
                </div>

                <div className="mt-2.5 sm:flex sm:justify-end">
                  <span
                    className={`inline-flex rounded-md px-3 py-1 text-[11px] font-black uppercase tracking-wider ${
                      isPaid
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {booking.status || (isPaid ? "PAID" : "PENDING")}
                  </span>
                </div>
              </div>
            </div>

            {/* DIGITAL PRESENCE & ACTIVE CITIES */}

            <div className="mt-5 flex overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <div className="w-1.5 shrink-0 bg-[#F97316]" />
              <div className="px-4 py-2.5 text-[11px] font-bold text-[#051B3A]">
                <span className="uppercase tracking-wider text-[#F97316]">
                  WE ARE AT &amp; Active Cities:{" "}
                </span>
                <span className="text-slate-700">
                  {SERVICE_CITIES.join("  •  ")}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 space-y-7 p-5 sm:p-8">
            {/* CUSTOMER & JOURNEY CARDS */}

            <div className="grid gap-5 md:grid-cols-2">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/90 p-5">
                <div className="absolute left-0 top-3 h-8 w-1 rounded-r bg-[#051B3A]" />
                <div className="text-[11px] font-black uppercase tracking-widest text-[#F97316]">
                  Billed To (Customer)
                </div>

                <div className="mt-2.5 text-lg font-black text-slate-950">
                  {booking.customerName}
                </div>

                <div className="mt-1.5 space-y-1 text-sm text-slate-600">
                  <div>Mobile: +91 {booking.customerMobile}</div>
                  <div>
                    Booking Type: {booking.bookingType || "Advance Booking"}
                  </div>
                  <div>Journey Date: {dateText(booking.journeyDate)}</div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/90 p-5">
                <div className="absolute left-0 top-3 h-8 w-1 rounded-r bg-[#F97316]" />
                <div className="text-[11px] font-black uppercase tracking-widest text-[#F97316]">
                  Journey Details
                </div>

                <div className="mt-2.5 space-y-2 text-sm text-slate-900">
                  <div>
                    <span className="font-bold text-[#051B3A]">Pickup: </span>
                    <span>{booking.pickupLocation}</span>
                  </div>

                  <div>
                    <span className="font-bold text-[#051B3A]">Drop: </span>
                    <span>{booking.dropLocation}</span>
                  </div>

                  <div className="pt-0.5 text-xs text-slate-500">
                    Pickup Time: {booking.pickupTime || "-"}
                  </div>
                </div>
              </div>
            </div>

            {/* VEHICLES TABLE */}

            <div>
              <h2 className="mb-3 text-base font-black text-[#051B3A]">
                Vehicle / Service Details
              </h2>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="relative grid grid-cols-[1fr_64px_104px_116px] bg-[#051B3A] px-4 py-3 text-[11px] font-black uppercase tracking-wider text-white">
                  <div>Vehicle / Service Description</div>
                  <div className="text-center">Qty</div>
                  <div className="text-right">Rate</div>
                  <div className="text-right">Amount</div>
                  <div className="absolute inset-x-0.5 bottom-0 h-[3px] bg-[#F97316]" />
                </div>

                {(booking.vehicles || []).length > 0 ? (
                  (booking.vehicles || []).map((vehicle, index) => {
                    const qty = Number(vehicle.quantity || 0);
                    const rate = Number(vehicle.ratePerVehicle || 0);
                    const total = Number(vehicle.total ?? qty * rate);

                    return (
                      <div
                        key={index}
                        className={`grid grid-cols-[1fr_64px_104px_116px] items-center border-t border-slate-200/80 px-4 py-3.5 text-sm ${
                          index % 2 === 1 ? "bg-slate-50/80" : "bg-white"
                        }`}
                      >
                        <div className="flex items-start gap-2.5 pr-3">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-orange-50 text-[11px] font-black text-[#F97316]">
                            {index + 1}
                          </span>
                          <div>
                            <div className="font-bold text-slate-900">
                              {vehicle.vehicleType || "-"}
                            </div>
                            {vehicle.variant && vehicle.variant !== "-" && (
                              <div className="text-xs text-slate-500">
                                {vehicle.variant}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="text-center font-medium text-slate-700">
                          {qty}
                        </div>

                        <div className="text-right font-medium text-slate-700">
                          {money(rate)}
                        </div>

                        <div className="text-right font-black text-slate-950">
                          {money(total)}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="border-t border-slate-200 px-4 py-4 text-sm text-slate-600">
                    Travel / Cab Service
                  </div>
                )}
              </div>
            </div>

            {/* REMARKS + SUMMARY */}

            <div className="grid gap-6 md:grid-cols-[1fr_320px] md:items-start">
              <div>
                {booking.remarks && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5">
                    <div className="text-xs font-black uppercase tracking-wider text-[#051B3A]">
                      Notes / Remarks
                    </div>
                    <div className="mt-1.5 h-0.5 w-10 bg-[#F97316]" />
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {booking.remarks}
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Total Fare</span>
                  <span className="font-black text-slate-950">
                    {money(totalAmount)}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Amount Paid</span>
                  <span className="font-black text-emerald-700">
                    {money(paidAmount)}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-orange-50 px-3.5 py-3">
                  <span className="text-sm font-black text-[#051B3A]">
                    Balance Due
                  </span>
                  <span className="text-lg font-black text-[#F97316]">
                    {money(balanceAmount)}
                  </span>
                </div>

                <div className="mt-2.5 text-center text-[11px] text-slate-400">
                  All amounts in Indian Rupees (INR)
                </div>
              </div>
            </div>

            {/* PAYMENT HISTORY */}

            {payments.length > 0 && (
              <div>
                <h2 className="mb-3 text-base font-black text-[#051B3A]">
                  Payment History
                </h2>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="relative grid grid-cols-[120px_130px_1fr_120px] bg-[#051B3A] px-4 py-3 text-[11px] font-black uppercase tracking-wider text-white">
                    <div>Date</div>
                    <div>Payment Mode</div>
                    <div>Transaction / Ref ID</div>
                    <div className="text-right">Amount</div>
                    <div className="absolute inset-x-0.5 bottom-0 h-[3px] bg-[#F97316]" />
                  </div>

                  {payments.map((payment, index) => (
                    <div
                      key={payment.id}
                      className={`grid grid-cols-[120px_130px_1fr_120px] items-center border-t border-slate-200/80 px-4 py-3.5 text-sm ${
                        index % 2 === 1 ? "bg-slate-50/80" : "bg-white"
                      }`}
                    >
                      <div className="text-slate-700">
                        {dateText(payment.paymentDate)}
                      </div>

                      <div>
                        <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800">
                          {payment.paymentMode || "-"}
                        </span>
                      </div>

                      <div className="truncate pr-3 text-xs text-slate-600">
                        {payment.transactionId || "-"}
                      </div>

                      <div className="text-right font-black text-slate-950">
                        {money(payment.amount)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TERMS & AUTHORISED SIGNATORY */}

            <div className="grid gap-6 border-t border-slate-200 pt-6 md:grid-cols-[1fr_290px] md:items-end">
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-[#051B3A]">
                  Terms &amp; Important Information
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-5 text-slate-500">
                  <li>
                    • Computer-generated invoice issued against your digital
                    booking with Khatu Rides Travels Co.
                  </li>
                  <li>
                    • Toll tax, parking, state entry permit, or waiting charges
                    are payable separately unless explicitly included.
                  </li>
                  <li>
                    • Keep this invoice/receipt for travel records; support at
                    www.khaturidescg.in or +91 98936 94232.
                  </li>
                </ul>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-slate-300 bg-slate-50 p-4">
                <div className="absolute inset-x-0 top-0 grid h-1 grid-cols-[55fr_45fr]">
                  <div className="bg-[#051B3A]" />
                  <div className="bg-[#F97316]" />
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#051B3A] ring-2 ring-inset ring-[#F97316] text-center">
                    <span className="text-[8px] font-black leading-tight text-[#051B3A]">
                      KHATU RIDES
                    </span>
                    <span className="text-[7px] font-black leading-tight text-[#F97316]">
                      VERIFIED SEAL
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 text-center">
                    <div className="pb-1 font-serif text-base italic text-slate-600">
                      e-Signed
                    </div>
                    <div className="border-t border-[#051B3A] pt-1.5 text-xs font-black text-[#051B3A]">
                      Authorised Signatory
                    </div>
                    <div className="text-[10px] text-slate-500">
                      For KHATU RIDES TRAVELS CO.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MULTICOLOR FOOTER */}

          <footer className="relative z-10 overflow-hidden bg-[#051B3A] text-white">
            <div className="grid h-1.5 w-full grid-cols-[24fr_16fr_18fr_18fr_24fr]">
              <div className="bg-[#051B3A]" />
              <div className="bg-indigo-600" />
              <div className="bg-teal-600" />
              <div className="bg-amber-500" />
              <div className="bg-[#F97316]" />
            </div>

            <div className="relative px-6 py-6 text-center sm:px-8">
              <div className="absolute inset-y-0 left-0 w-1.5 bg-teal-600" />
              <div className="absolute inset-y-0 right-0 w-1.5 bg-[#F97316]" />

              <div className="text-sm font-black tracking-tight">
                Thank you for travelling with{" "}
                <span className="text-amber-400">Khatu Rides</span>!
              </div>

              <div className="mt-2 flex items-center justify-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
              </div>

              <div className="mt-2 text-xs text-slate-300">
                www.khaturidescg.in • +91 98936 94232 | +91 92441 37353 • CG •
                JH • BR • UP • OD
              </div>
            </div>
          </footer>
        </section>
      </div>

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          @page {
            size: A4;
            margin: 10mm;
          }

          .print\\:hidden {
            display: none !important;
          }

          section {
            box-shadow: none !important;
            border-radius: 0 !important;
          }
        }
      `}</style>
    </main>
  );
}