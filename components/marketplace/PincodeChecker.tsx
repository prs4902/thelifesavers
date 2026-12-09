"use client";

import { AlertCircle, CheckCircle2, Home, MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { PincodeServiceArea } from "@/data/healthPackagesMarketplace";

interface PincodeCheckerProps {
  pincode: string;
  checkedArea: PincodeServiceArea | null;
  validationError: string | null;
  hasChecked: boolean;
  onCheckPincode: (pin: string) => void;
}

const SAMPLE_PINCODES = [
  { pin: "110001", label: "110001 (New Delhi)" },
  { pin: "400001", label: "400001 (Mumbai)" },
  { pin: "560001", label: "560001 (Bengaluru)" },
  { pin: "302001", label: "302001 (Jaipur • Lab Visit)" },
];

export function PincodeChecker({
  pincode,
  checkedArea,
  validationError,
  hasChecked,
  onCheckPincode,
}: PincodeCheckerProps) {
  const [inputPin, setInputPin] = useState(pincode);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onCheckPincode(inputPin.trim());
  };

  return (
    <section
      id="pincode-checker"
      aria-labelledby="pincode-checker-heading"
      className="border-t border-[#E8E8E8] bg-[#FDFDFD] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#E8E8E8] bg-[#F7F7F7] p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
          <div>
            <h2
              id="pincode-checker-heading"
              className="font-semibold tracking-[-0.03em] text-[#171717]"
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                lineHeight: 1.12,
              }}
            >
              Check what&apos;s available in your area.
            </h2>
            <p className="mt-3 max-w-[520px] text-[15.5px] leading-[1.6] text-[#737373]">
              Enter your 6-digit Indian pincode to check configured partner
              laboratory coverage and whether home sample collection is
              supported for your area.
            </p>

            {/* Demo Sample Pincode Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[12.5px] font-medium text-[#737373]">
                Sample pincodes:
              </span>
              {SAMPLE_PINCODES.map((sample) => (
                <button
                  key={sample.pin}
                  type="button"
                  onClick={() => {
                    setInputPin(sample.pin);
                    onCheckPincode(sample.pin);
                  }}
                  className={`min-h-8 rounded-full border px-3 text-[12.5px] font-medium transition-colors ${
                    pincode === sample.pin && hasChecked
                      ? "border-[#DE2825] bg-[#FEF4F4] text-[#DE2825]"
                      : "border-[#E8E8E8] bg-[#FDFDFD] text-[#171717] hover:border-[#171717]/25"
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E8E8E8] bg-[#FDFDFD] p-5 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <label
                htmlFor="area-pincode-input"
                className="block text-[13.5px] font-semibold text-[#171717]"
              >
                Enter your 6-digit pincode
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <MapPin
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#DE2825]"
                    aria-hidden="true"
                  />
                  <input
                    id="area-pincode-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={inputPin}
                    onChange={(e) =>
                      setInputPin(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="e.g. 110001"
                    className="min-h-11 w-full rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] pl-10 pr-3 text-[15px] tabular-nums text-[#171717] placeholder:text-[#737373] focus:border-[#171717] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#DE2825] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#C41E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
                >
                  Check Availability
                </button>
              </div>
            </form>

            {/* Availability Result */}
            <div aria-live="polite" className="mt-4">
              {validationError ? (
                <div className="flex items-start gap-2.5 rounded-lg border border-[#F7D4D3] bg-[#FEF4F4] p-3.5 text-[13.5px] text-[#DE2825]">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{validationError}</span>
                </div>
              ) : hasChecked && checkedArea ? (
                <div className="space-y-2 rounded-lg border border-[#E8E8E8] bg-[#F7F7F7] p-4 text-[13.5px]">
                  <p className="flex items-center gap-2 font-semibold text-[#171717]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#DE2825]"
                      aria-hidden="true"
                    />
                    <span>
                      {checkedArea.city}, {checkedArea.state} ({checkedArea.pincode})
                    </span>
                  </p>
                  <p className="text-[#737373]">{checkedArea.partnerLabLabel}</p>
                  <p className="flex items-center gap-2 font-medium text-[#171717]">
                    <Home
                      className="h-4 w-4 shrink-0 text-[#737373]"
                      aria-hidden="true"
                    />
                    <span>
                      {checkedArea.homeCollectionSupported
                        ? "Home sample collection supported for eligible packages"
                        : "Partner lab visit only — home collection is not supported in this pincode"}
                    </span>
                  </p>
                  <p className="text-[12.5px] text-[#737373]">
                    {checkedArea.availablePackageIds.length} configured options
                    available. {checkedArea.note}
                  </p>
                </div>
              ) : hasChecked && pincode ? (
                <div className="flex items-start gap-2.5 rounded-lg border border-[#E8E8E8] bg-[#F7F7F7] p-4 text-[13.5px] text-[#737373]">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#171717]">
                      Live availability not yet connected for {pincode}
                    </p>
                    <p className="mt-1">
                      This demonstration build only verifies coverage for
                      configured sample pincodes (such as 110001, 400001,
                      560001, or 302001). Connect the live partner laboratory API
                      to display real-time availability for {pincode}.
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-[13px] text-[#737373]">
                  Location permissions are never requested automatically.
                  Availability is checked only when you enter a pincode.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
