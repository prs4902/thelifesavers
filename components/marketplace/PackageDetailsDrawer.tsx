"use client";

import {
  ArrowRight,
  Building2,
  ChevronDown,
  Clock,
  FlaskConical,
  Home,
  MapPin,
  ShieldAlert,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import type {
  MarketplacePackage,
  PincodeServiceArea,
} from "@/data/healthPackagesMarketplace";

interface PackageDetailsDrawerProps {
  pkg: MarketplacePackage | null;
  checkedArea: PincodeServiceArea | null;
  checkedPincode: string;
  onClose: () => void;
  onBookPackage: (pkg: MarketplacePackage) => void;
}

export function PackageDetailsDrawer({
  pkg,
  checkedArea,
  checkedPincode,
  onClose,
  onBookPackage,
}: PackageDetailsDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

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

  const areaAvailable =
    pkg && checkedArea
      ? checkedArea.availablePackageIds.includes(pkg.id)
      : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="drawer-package-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-2xl border-t border-[#E8E8E8] bg-[#FDFDFD] p-0 text-[#171717] shadow-2xl sm:my-0 sm:ml-auto sm:h-full sm:max-h-none sm:max-w-[540px] sm:rounded-none sm:rounded-l-2xl sm:border-l sm:border-t-0"
    >
      {pkg && (
        <div className="flex h-full max-h-[92dvh] flex-col sm:max-h-screen">
          {/* Drawer Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#E8E8E8] bg-[#FDFDFD] px-5 py-5 sm:px-6">
            <div>
              <span className="inline-flex items-center rounded-md border border-[#E8E8E8] bg-[#F7F7F7] px-2.5 py-0.5 text-[12px] font-medium text-[#737373]">
                {pkg.primaryCategory}
              </span>
              <h2
                id="drawer-package-title"
                className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#171717]"
              >
                {pkg.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close package details drawer"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] text-[#171717] transition-colors hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
            <p className="text-[15px] leading-[1.6] text-[#737373]">
              {pkg.shortDescription}
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E8E8E8] bg-[#F7F7F7] p-3.5">
                <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#737373]">
                  <FlaskConical
                    className="h-3.5 w-3.5 text-[#DE2825]"
                    aria-hidden="true"
                  />
                  Tests Included
                </p>
                <p className="mt-1 text-[14px] font-semibold tabular-nums text-[#171717]">
                  {pkg.testCount} Tests
                  {pkg.parameterCount ? ` (${pkg.parameterCount} Params)` : ""}
                </p>
              </div>
              <div className="rounded-xl border border-[#E8E8E8] bg-[#F7F7F7] p-3.5">
                <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#737373]">
                  <UtensilsCrossed
                    className="h-3.5 w-3.5 text-[#DE2825]"
                    aria-hidden="true"
                  />
                  Fasting
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#171717]">
                  {pkg.fastingRequired ? "Required" : "Not required"}
                </p>
              </div>
              <div className="rounded-xl border border-[#E8E8E8] bg-[#F7F7F7] p-3.5">
                <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#737373]">
                  <Clock
                    className="h-3.5 w-3.5 text-[#DE2825]"
                    aria-hidden="true"
                  />
                  Report Timing
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#171717]">
                  {pkg.reportTimeframe ?? "Lab dependent"}
                </p>
              </div>
            </div>

            {/* Laboratory & Availability Details */}
            <section
              aria-labelledby="drawer-lab-availability"
              className="rounded-xl border border-[#E8E8E8] bg-[#FDFDFD] p-4 space-y-2.5 text-[13.5px]"
            >
              <h3
                id="drawer-lab-availability"
                className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#737373]"
              >
                Laboratory &amp; Sample Collection
              </h3>
              <p className="flex items-start gap-2 text-[#171717]">
                <Building2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#737373]"
                  aria-hidden="true"
                />
                <span>
                  {checkedArea ? checkedArea.partnerLabLabel : pkg.labName}
                </span>
              </p>
              <p className="flex items-start gap-2 text-[#171717]">
                <Home
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DE2825]"
                  aria-hidden="true"
                />
                <span>
                  {checkedArea
                    ? areaAvailable
                      ? pkg.homeCollectionAvailable &&
                        checkedArea.homeCollectionSupported
                        ? `Home sample collection or partner lab visit supported in ${checkedArea.pincode} (${checkedArea.city}).`
                        : `Partner lab visit available in ${checkedArea.pincode} (${checkedArea.city}); home collection is not offered here.`
                      : `This package is not configured for demo pincode ${checkedArea.pincode}.`
                    : pkg.homeCollectionLabel}
                </span>
              </p>
              {checkedPincode && !checkedArea && (
                <p className="flex items-start gap-2 text-[#737373]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Live inventory is not yet connected for pincode{" "}
                    {checkedPincode}. Submit booking inquiry to confirm local
                    partner lab slots.
                  </span>
                </p>
              )}
            </section>

            {/* Full Included Tests Accordion */}
            <section aria-labelledby="drawer-tests-heading">
              <h3
                id="drawer-tests-heading"
                className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#737373]"
              >
                Full Included Tests ({pkg.testCount})
              </h3>
              <div className="mt-3 space-y-2">
                {pkg.includedTestGroups.map((group, idx) => (
                  <details
                    key={group.category}
                    open={idx < 2}
                    className="brand-disclosure group rounded-xl border border-[#E8E8E8] bg-[#FDFDFD] open:bg-[#F7F7F7]/65"
                  >
                    <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 px-4 py-3 text-[14px] font-semibold text-[#171717] select-none">
                      <span className="flex items-center gap-2">
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[#737373] transition-transform duration-200 -rotate-90 group-open:rotate-0"
                          aria-hidden="true"
                        />
                        <span>{group.category}</span>
                      </span>
                      <span className="rounded-full border border-[#E8E8E8] bg-[#FDFDFD] px-2.5 py-0.5 text-[12px] font-medium tabular-nums text-[#737373]">
                        {group.tests.length}{" "}
                        {group.tests.length === 1 ? "Test" : "Tests"}
                      </span>
                    </summary>

                    <div className="border-t border-[#E8E8E8] px-4 py-3">
                      <ul className="space-y-3">
                        {group.tests.map((test) => (
                          <li key={test.name}>
                            <p className="text-[14px] font-medium text-[#171717]">
                              {test.name}
                            </p>
                            <p className="mt-0.5 text-[13px] leading-[1.5] text-[#737373]">
                              {test.description}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Preparation Instructions */}
            <section
              aria-labelledby="drawer-prep-heading"
              className="rounded-xl border border-[#E8E8E8] bg-[#F7F7F7] p-4"
            >
              <h3
                id="drawer-prep-heading"
                className="flex items-center gap-2 text-[14px] font-semibold text-[#171717]"
              >
                <ShieldAlert
                  className="h-4 w-4 text-[#DE2825]"
                  aria-hidden="true"
                />
                Preparation Instructions
              </h3>
              <p className="mt-1.5 text-[13px] font-medium text-[#171717]">
                {pkg.fastingInfo}
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-[1.5] text-[#737373]">
                {pkg.preparationInstructions.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Drawer Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E8E8] bg-[#FDFDFD] px-5 py-4 sm:px-6">
            <div>
              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="text-[22px] font-semibold text-[#171717]">
                  ₹{pkg.price.toLocaleString("en-IN")}
                </span>
                {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                  <span className="text-[13px] text-[#737373] line-through">
                    ₹{pkg.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
              <p className="text-[12px] text-[#737373]">
                {pkg.collectionChargeNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const chosen = pkg;
                dialogRef.current?.close();
                onBookPackage(chosen);
              }}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#DE2825] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#C41E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
            >
              <span>Book This Package</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
