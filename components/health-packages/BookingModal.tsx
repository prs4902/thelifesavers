"use client";

import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { HealthPackage } from "@/data/healthPackages";
import type { PackagesThemeVariant } from "@/data/packagesTheme";

const WHATSAPP_NUMBER = "917206897771";

interface BookingModalProps {
  pkg: HealthPackage | null;
  initialPincode: string;
  onClose: () => void;
  variant?: PackagesThemeVariant;
}

export function BookingModal({
  pkg,
  initialPincode,
  onClose,
  variant = "coframe",
}: BookingModalProps) {
  const isDoctors = variant === "doctors";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pincode, setPincode] = useState(initialPincode);
  const [collectionType, setCollectionType] = useState<"home" | "lab">("home");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pkg && !dialog.open) {
      dialog.showModal();
    } else if (!pkg && dialog.open) {
      dialog.close();
    }
  }, [pkg]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!pkg) return;

    const cleanPin = pincode.trim();
    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();

    if (!/^[1-9][0-9]{5}$/.test(cleanPin)) {
      setErrorMsg("Please enter a valid 6-digit Indian pincode.");
      return;
    }
    if (!cleanName) {
      setErrorMsg("Please enter the patient name.");
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    const collectionLabel =
      collectionType === "home"
        ? "Home Collection (If Available)"
        : "Partner Lab Visit";

    const messageLines = [
      "Hello The Life Savers,",
      "",
      "I want to book a health checkup package:",
      `• Package: ${pkg.name}`,
      `• Indicative Price: ₹${pkg.price.toLocaleString("en-IN")}`,
      `• Tests Included: ${pkg.testCount} Tests${
        pkg.parameterCount ? ` (${pkg.parameterCount} Params)` : ""
      }`,
      `• Pincode: ${cleanPin}`,
      `• Collection Preference: ${collectionLabel}`,
      `• Patient Name: ${cleanName}`,
      `• Mobile Number: ${cleanPhone}`,
    ];

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;

    setErrorMsg(null);
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-modal-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className={`m-auto max-h-[90dvh] w-[min(100%-1.5rem,34rem)] overflow-y-auto rounded-3xl border bg-white p-0 shadow-2xl ${
        isDoctors
          ? "border-[#FECACA] text-[#111827]"
          : "border-[#192324]/15 text-[#192324]"
      }`}
    >
      {pkg && (
        <div>
          <div
            className={`flex items-start justify-between gap-4 border-b px-6 py-5 ${
              isDoctors
                ? "border-[#FECACA] bg-gradient-to-r from-[#FEF2F2] to-white"
                : "border-[#192324]/10 bg-gradient-to-r from-[#EEF0E2]/70 to-[#FDFCFC]"
            }`}
          >
            <div>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  isDoctors
                    ? "bg-[#FEE2E2] text-[#B91C1C]"
                    : "bg-[#EEF0E2] text-[#4F5A1F]"
                }`}
              >
                Booking Summary • WhatsApp
              </span>
              <h2
                id="booking-modal-title"
                className={`mt-1 text-lg font-extrabold ${
                  isDoctors ? "text-[#111827]" : "text-[#192324]"
                }`}
              >
                {pkg.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close booking dialog"
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="space-y-4 text-center">
                <div
                  className={`mx-auto grid h-14 w-14 place-items-center rounded-full ${
                    isDoctors
                      ? "bg-[#FEE2E2] text-[#DC2626]"
                      : "bg-[#EEF0E2] text-[#4F5A1F]"
                  }`}
                >
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3
                  className={`text-lg font-extrabold ${
                    isDoctors ? "text-[#111827]" : "text-[#192324]"
                  }`}
                >
                  Opening WhatsApp (+91 72068 97771)
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Your booking request for <strong>{pkg.name}</strong> (Patient:{" "}
                  <strong>{fullName.trim()}</strong>, Mobile:{" "}
                  <strong>{phone.trim()}</strong>, Pincode:{" "}
                  <strong>{pincode.trim()}</strong>,{" "}
                  {collectionType === "home"
                    ? "Home sample collection"
                    : "Partner laboratory visit"}
                  ) is pre-filled for WhatsApp. Click send in WhatsApp to
                  confirm.
                </p>
                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:justify-center">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-md transition ${
                        isDoctors
                          ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] hover:brightness-110"
                          : "bg-[#1F212F] hover:bg-[#32364c]"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send on WhatsApp
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href="https://www.thelifesavers.in"
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    Done
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${
                    isDoctors
                      ? "border-[#FECACA]/70 bg-[#FEF2F2]/60"
                      : "border-[#192324]/10 bg-[#F7F8F6]"
                  }`}
                >
                  <span className="font-semibold text-slate-700">
                    Indicative Package Price
                  </span>
                  <span
                    className={`text-lg font-black ${
                      isDoctors ? "text-[#111827]" : "text-[#192324]"
                    }`}
                  >
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="booking-pincode"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Pincode (Location Availability)
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin
                      className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
                        isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                      }`}
                      aria-hidden="true"
                    />
                    <input
                      id="booking-pincode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={pincode}
                      onChange={(e) =>
                        setPincode(e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="e.g. 110001"
                      className={`min-h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        isDoctors
                          ? "focus:border-[#DC2626] focus:ring-[#FECACA]"
                          : "focus:border-[#88964F] focus:ring-[#88964F]/25"
                      }`}
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="text-xs font-bold text-slate-700">
                    Collection Preference
                  </legend>
                  <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                    <label
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 text-xs font-bold transition ${
                        collectionType === "home"
                          ? isDoctors
                            ? "border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C]"
                            : "border-[#4F5A1F] bg-[#EEF0E2] text-[#192324]"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="collectionType"
                        value="home"
                        checked={collectionType === "home"}
                        onChange={() => setCollectionType("home")}
                        className="sr-only"
                      />
                      Home Collection (If Available)
                    </label>
                    <label
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 text-xs font-bold transition ${
                        collectionType === "lab"
                          ? isDoctors
                            ? "border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C]"
                            : "border-[#4F5A1F] bg-[#EEF0E2] text-[#192324]"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="collectionType"
                        value="lab"
                        checked={collectionType === "lab"}
                        onChange={() => setCollectionType("lab")}
                        className="sr-only"
                      />
                      Partner Lab Visit
                    </label>
                  </div>
                </fieldset>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-bold text-slate-700"
                    >
                      Patient Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className={`mt-1.5 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        isDoctors
                          ? "focus:border-[#DC2626] focus:ring-[#FECACA]"
                          : "focus:border-[#88964F] focus:ring-[#88964F]/25"
                      }`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-bold text-slate-700"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      autoComplete="tel-national"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="10-digit mobile"
                      className={`mt-1.5 min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        isDoctors
                          ? "focus:border-[#DC2626] focus:ring-[#FECACA]"
                          : "focus:border-[#88964F] focus:ring-[#88964F]/25"
                      }`}
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                      isDoctors
                        ? "bg-[#FEE2E2] text-[#B91C1C]"
                        : "bg-rose-50 text-rose-800"
                    }`}
                  >
                    {errorMsg}
                  </p>
                )}

                <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-500">
                  <ShieldCheck
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    Final laboratory selection, exact package availability, and
                    collection charges depend on your pincode and partner lab.
                  </span>
                </p>

                <button
                  type="submit"
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDoctors
                      ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] hover:brightness-110 focus-visible:outline-[#B91C1C]"
                      : "bg-[#1F212F] hover:bg-[#32364c] focus-visible:outline-[#1F212F]"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book on WhatsApp (+91 72068 97771)
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
