"use client";

import React, { useState, useEffect, useRef } from "react";
import { db } from "../../lib/firebase"; // adjust path as needed
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import {
  Star,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  MessageSquare,
  RotateCcw,
} from "lucide-react";

const GOOGLE_PROFILE_LINK = "https://g.page/r/CbD5nSIGmvz1EBM/review";

export default function SmartReviewPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [passengerName, setPassengerName] = useState("");
  const [routeLabel, setRouteLabel] = useState("");
  const [isRedirected, setIsRedirected] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const hasSavedRef = useRef(false);
  const latestPayloadRef = useRef({
    rating: 0,
    comment: "",
    passengerName: "",
    routeLabel: "",
  });

  useEffect(() => {
    latestPayloadRef.current = {
      rating,
      comment,
      passengerName,
      routeLabel,
    };
  }, [rating, comment, passengerName, routeLabel]);

  const saveReviewToFirestore = async (
    source: "Google Redirect Return" | "Direct Save (Low Rating)" | "Manual Finish"
  ) => {
    if (hasSavedRef.current) return;
    hasSavedRef.current = true;
    setIsSaving(true);
    setErrorMsg("");

    const snap = latestPayloadRef.current;

    try {
      await addDoc(collection(db, "reviews"), {
        brand: "Khatu Rides Travels Co.",
        rating: snap.rating,
        comment: snap.comment.trim(),
        passengerName: snap.passengerName.trim() || null,
        route: snap.routeLabel.trim() || null,
        createdAt: serverTimestamp(),
        source,
      });
      setIsSaved(true);
    } catch (error) {
      hasSavedRef.current = false;
      console.error("Firebase error:", error);
      setErrorMsg("Feedback save karne me dikkat aayi. Kripya dobara try karein.");
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        isRedirected &&
        !hasSavedRef.current
      ) {
        void saveReviewToFirestore("Google Redirect Return");
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isRedirected]);

  const handleCopyComment = async (text: string) => {
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text.trim());
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    } catch {
      setIsCopied(false);
    }
  };

  const handlePostToGoogle = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (rating === 0) {
      setErrorMsg("Please select a star rating first.");
      return;
    }

    if (comment.trim()) {
      await handleCopyComment(comment);
    }

    hasSavedRef.current = false;
    setIsRedirected(true);
    window.open(GOOGLE_PROFILE_LINK, "_blank", "noopener,noreferrer");
  };

  const handleDirectSave = async () => {
    setErrorMsg("");
    if (rating === 0) {
      setErrorMsg("Please select a star rating first.");
      return;
    }
    await saveReviewToFirestore("Direct Save (Low Rating)");
  };

  const handleReset = () => {
    hasSavedRef.current = false;
    setRating(0);
    setHoverRating(0);
    setComment("");
    setPassengerName("");
    setRouteLabel("");
    setIsRedirected(false);
    setIsCopied(false);
    setIsSaving(false);
    setIsSaved(false);
    setErrorMsg("");
  };

  const activeRating = hoverRating || rating;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-amber-50/40 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200/80">
        {/* Header */}
        <div className="bg-[#071a3a] px-6 py-7 text-center relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Verified Passenger Feedback
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            Khatu Rides Travels Co.
          </h1>
          <p className="text-amber-300 text-sm font-semibold mt-1">
            Rate Your One-Way Taxi &amp; Cab Experience
          </p>
        </div>

        <div className="p-6 sm:p-7">
          {errorMsg && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
              {errorMsg}
            </div>
          )}

          {isSaved ? (
            /* SUCCESS SCREEN */
            <div className="text-center space-y-4 py-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 text-3xl font-black">
                ✓
              </div>
              <h2 className="text-2xl font-black text-emerald-700">
                Feedback Recorded!
              </h2>
              <p className="text-slate-600 text-sm font-medium leading-relaxed">
                Thank you for rating{" "}
                <strong className="text-slate-900">
                  {rating} / 5 stars
                </strong>
                . Your feedback helps us improve dispatch across Chhattisgarh &amp;
                neighbouring corridors.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-black text-slate-700 hover:bg-slate-100 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Submit Another Response
              </button>
            </div>
          ) : isRedirected ? (
            /* WAITING SCREEN */
            <div className="text-center space-y-5 py-6">
              <div className="mx-auto h-12 w-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
              <div>
                <h2 className="text-xl font-black text-slate-900">
                  Complete on Google Review Tab
                </h2>
                <p className="text-slate-500 text-sm mt-1.5 leading-relaxed">
                  Google review tab open ho chuka hai. Review post karke is tab
                  par wapas aayein—hum aapka feedback automatically record kar
                  lenge.
                </p>
              </div>

              {comment.trim() && (
                <button
                  type="button"
                  onClick={() => void handleCopyComment(comment)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-black text-amber-900 hover:bg-amber-100 transition"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" /> Review
                      Copied to Clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copy Comment Again
                    </>
                  )}
                </button>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={GOOGLE_PROFILE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#063b8f] px-3 py-3 text-xs font-black text-white hover:bg-[#052f72] transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open Google
                </a>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => void saveReviewToFirestore("Manual Finish")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-3 text-xs font-black text-white hover:bg-emerald-700 disabled:opacity-60 transition"
                >
                  {isSaving ? "Saving..." : "I Posted, Finish"}
                </button>
              </div>
            </div>
          ) : (
            /* RATING FORM */
            <form onSubmit={handlePostToGoogle} className="space-y-5">
              <div className="text-center">
                <p className="text-slate-800 font-extrabold text-base mb-3">
                  How was your ride?
                </p>
                <div
                  className="flex justify-center gap-1.5"
                  role="radiogroup"
                  aria-label="Star rating"
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= activeRating;
                    return (
                      <button
                        key={star}
                        type="button"
                        aria-label={`${star} star`}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                        className="p-1.5 rounded-xl transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber-400"
                      >
                        <Star
                          className={`w-9 h-9 ${
                            filled
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-300"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {rating > 0 && (
                <div className="space-y-3.5 animate-in fade-in duration-200">
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                      placeholder="Your name (optional)"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <input
                      type="text"
                      value={routeLabel}
                      onChange={(e) => setRouteLabel(e.target.value)}
                      placeholder="Route (e.g. RPR–Korba)"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div className="relative">
                    <textarea
                      rows={3}
                      maxLength={500}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Write a quick comment about driver, cab cleanliness & timing..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <span className="mt-1 block text-right text-[11px] font-medium text-slate-400">
                      {comment.length}/500
                    </span>
                  </div>

                  {rating >= 4 ? (
                    <div className="space-y-2.5">
                      <p className="text-[11px] text-amber-700 font-bold text-center">
                        Aapka comment copy ho jayega taaki aap Google review me
                        paste kar sakein.
                      </p>
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#071a3a] hover:bg-[#063b8f] text-white font-black text-sm py-4 rounded-xl shadow-lg transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Post on Google &amp; Record
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => void handleDirectSave()}
                      className="w-full inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-sm py-4 rounded-xl shadow-lg disabled:opacity-60 transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      {isSaving ? "Saving Feedback..." : "Submit Private Feedback"}
                    </button>
                  )}
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}