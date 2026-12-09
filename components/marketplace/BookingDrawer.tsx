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
import {
  DEMO_PINCODE_DIRECTORY,
  type MarketplacePackage,
} from "@/data/healthPackagesMarketplace";

const WHATSAPP_NUMBER = "917206897771";

interface BookingDrawerProps {
  pkg: MarketplacePackage | null;
  initialPincode: string;
  onClose: () => void;
}

export function BookingDrawer({
  pkg,
  initialPincode,
  onClose,
}: BookingDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pincode, setPincode] = useState(initialPincode);
  const matchedArea = DEMO_PINCODE_DIRECTORY[pincode.trim()] ?? null;
  const homeSupported = Boolean(
    pkg?.homeCollectionAvailable &&
      (!matchedArea || matchedArea.homeCollectionSupported)
  );

  const [collectionType, setCollectionType] = useState<"home" | "lab">(
    homeSupported ? "home" : "lab"
  );
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pkg && !dialog.open) dialog.showModal();
    else if (!pkg && dialog.open) dialog.close();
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

  const effectiveCollectionType = homeSupported ? collectionType : "lab";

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
      setErrorMsg("Please enter the patient's full name.");
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(cleanPhone)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const collectionLabel =
      effectiveCollectionType === "home"
        ? "Home Sample Collection (Subject to Pincode & Lab Confirmation)"
        : "Partner Lab Visit";

    const messageLines = [
      "Hello The Life Savers,",
      "",
      "I would like to book a diagnostic health package:",
      `• Package: ${pkg.name}`,
      `• Indicative Price: ₹${pkg.price.toLocaleString("en-IN")}`,
      `• Included Tests: ${pkg.testCount} Tests${
        pkg.parameterCount ? ` (${pkg.parameterCount} Params)` : ""
      }`,
      `• Pincode: ${cleanPin}`,
      `• Collection Option: ${collectionLabel}`,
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
      aria-labelledby="marketplace-booking-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto max-h-[90dvh] w-[min(100%-1.5rem,34rem)] overflow-y-auto rounded-2xl border border-[#E8E8E8] bg-[#FDFDFD] p-0 text-[#171717] shadow-2xl"
    >
      {pkg && (
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[#E8E8E8] bg-[#F7F7F7] px-6 py-5">
            <div>
              <span className="inline-flex items-center rounded-md border border-[#E8E8E8] bg-[#FDFDFD] px-2.5 py-0.5 text-[12px] font-medium text-[#737373]">
                Booking Request • The Life Savers
              </span>
              <h2
                id="marketplace-booking-title"
                className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-[#171717]"
              >
                {pkg.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close booking modal"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] text-[#171717] hover:bg-[#F7F7F7]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6">
            {submitted ? (
              <div className="space-y-4 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#FEF4F4] text-[#DE2825]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-semibold text-[#171717]">
                  Booking summary prepared for WhatsApp
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[#737373]">
                  Your request for <strong className="text-[#171717]">{pkg.name}</strong>{" "}
                  (Pincode: <strong className="text-[#171717]">{pincode.trim()}</strong>)
                  is pre-filled. Confirm in WhatsApp to check final slot &amp;
                  partner lab availability.
                </p>
                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:justify-center">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#DE2825] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#C41E1B]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Continue on WhatsApp
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => dialogRef.current?.close()}
                    className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#E8E8E8] px-5 text-[14px] font-medium text-[#171717] hover:bg-[#F7F7F7]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="flex items-center justify-between rounded-xl border border-[#E8E8E8] bg-[#F7F7F7] px-4 py-3 text-[14px]">
                  <div>
                    <p className="font-medium text-[#171717]">Indicative Price</p>
                    <p className="text-[12px] text-[#737373]">
                      {pkg.collectionChargeNote}
                    </p>
                  </div>
                  <span className="text-[20px] font-semibold tabular-nums text-[#171717]">
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="marketplace-booking-pincode"
                    className="block text-[13px] font-semibold text-[#171717]"
                  >
                    6-Digit Pincode
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#DE2825]"
                      aria-hidden="true"
                    />
                    <input
                      id="marketplace-booking-pincode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      value={pincode}
                      onChange={(e) =>
                        setPincode(e.target.value.replace(/\D/g, ""))
                      }
                      placeholder="e.g. 110001"
                      className="min-h-11 w-full rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] pl-10 pr-3 text-[14.5px] tabular-nums text-[#171717] focus:border-[#171717] focus:outline-none"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="text-[13px] font-semibold text-[#171717]">
                    Collection Option
                  </legend>
                  <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <label
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-3 text-[13px] font-medium transition-colors ${
                        !homeSupported
                          ? "cursor-not-allowed border-[#E8E8E8] bg-[#F7F7F7] text-[#737373]/60"
                          : effectiveCollectionType === "home"
                          ? "border-[#DE2825] bg-[#FEF4F4] text-[#DE2825]"
                          : "border-[#E8E8E8] bg-[#FDFDFD] text-[#171717] hover:bg-[#F7F7F7]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="marketplaceCollection"
                        value="home"
                        disabled={!homeSupported}
                        checked={effectiveCollectionType === "home"}
                        onChange={() => setCollectionType("home")}
                        className="sr-only"
                      />
                      {homeSupported
                        ? "Home Collection (Where Offered)"
                        : "Home Collection Unavailable"}
                    </label>
                    <label
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-3 text-[13px] font-medium transition-colors ${
                        effectiveCollectionType === "lab"
                          ? "border-[#DE2825] bg-[#FEF4F4] text-[#DE2825]"
                          : "border-[#E8E8E8] bg-[#FDFDFD] text-[#171717] hover:bg-[#F7F7F7]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="marketplaceCollection"
                        value="lab"
                        checked={effectiveCollectionType === "lab"}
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
                      htmlFor="marketplace-booking-name"
                      className="block text-[13px] font-semibold text-[#171717]"
                    >
                      Patient Name
                    </label>
                    <input
                      id="marketplace-booking-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 min-h-11 w-full rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[14.5px] text-[#171717] focus:border-[#171717] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="marketplace-booking-phone"
                      className="block text-[13px] font-semibold text-[#171717]"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="marketplace-booking-phone"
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
                      className="mt-1.5 min-h-11 w-full rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[14.5px] tabular-nums text-[#171717] focus:border-[#171717] focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#F7D4D3] bg-[#FEF4F4] px-3 py-2 text-[13px] font-medium text-[#DE2825]"
                  >
                    {errorMsg}
                  </p>
                )}

                <p className="flex items-start gap-2 text-[12px] leading-[1.5] text-[#737373]">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#DE2825]"
                    aria-hidden="true"
                  />
                  <span>
                    Exact package availability, partner lab assignment, and any
                    home collection fees depend on your pincode.
                  </span>
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#DE2825] px-5 text-[14.5px] font-medium text-white transition-colors hover:bg-[#C41E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Proceed to Book on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
