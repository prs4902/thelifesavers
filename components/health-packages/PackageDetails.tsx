"use client";

import {
  ArrowRight,
  ChevronDown,
  Clock,
  FlaskConical,
  Home,
  ShieldAlert,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import type { HealthPackage } from "@/data/healthPackages";
import type { PackagesThemeVariant } from "@/data/packagesTheme";
import { PackageIcon } from "./PackageIcon";

interface PackageDetailsProps {
  pkg: HealthPackage | null;
  onClose: () => void;
  onBookNow: (pkg: HealthPackage) => void;
  variant?: PackagesThemeVariant;
}

export function PackageDetails({
  pkg,
  onClose,
  onBookNow,
  variant = "coframe",
}: PackageDetailsProps) {
  const isDoctors = variant === "doctors";
  const dialogRef = useRef<HTMLDialogElement>(null);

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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="package-details-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className={`m-auto max-h-[90dvh] w-[min(100%-1.5rem,44rem)] overflow-hidden rounded-3xl border bg-white p-0 shadow-2xl ${
        isDoctors
          ? "border-[#FECACA] text-[#111827]"
          : "border-[#192324]/15 text-[#192324]"
      }`}
    >
      {pkg && (
        <div className="flex max-h-[90dvh] flex-col">
          {/* Sticky Header */}
          <div
            className={`flex items-start justify-between gap-4 border-b px-6 py-5 ${
              isDoctors
                ? "border-[#FECACA] bg-gradient-to-r from-[#FEF2F2] to-white"
                : "border-[#192324]/10 bg-gradient-to-r from-[#EEF0E2]/70 to-[#FDFCFC]"
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl shadow-sm ${
                  isDoctors
                    ? "bg-gradient-to-br from-[#B91C1C] to-[#EF4444] text-white"
                    : "bg-[#1F212F] text-[#E6F4EA]"
                }`}
              >
                <PackageIcon iconKey={pkg.iconKey} className="h-5 w-5" />
              </div>
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ${
                    isDoctors
                      ? "bg-[#FEE2E2] text-[#B91C1C] ring-[#FECACA]"
                      : "bg-[#EEF0E2] text-[#4F5A1F] ring-[#88964F]/25"
                  }`}
                >
                  {pkg.primaryCategory}
                </span>
                <h2
                  id="package-details-title"
                  className={`mt-1 text-xl font-extrabold ${
                    isDoctors ? "text-[#111827]" : "text-[#192324]"
                  }`}
                >
                  {pkg.name}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close package details"
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDoctors
                  ? "focus-visible:outline-[#B91C1C]"
                  : "focus-visible:outline-[#1F212F]"
              }`}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
            <p className="text-sm leading-relaxed text-slate-700">
              {pkg.shortDescription}
            </p>

            {/* Quick Summary Strip */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div
                className={`rounded-2xl border p-3.5 ${
                  isDoctors
                    ? "border-[#FECACA]/70 bg-[#FEF2F2]/55"
                    : "border-[#192324]/10 bg-[#F7F8F6]"
                }`}
              >
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  <FlaskConical
                    className={`h-3.5 w-3.5 ${
                      isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                    }`}
                    aria-hidden="true"
                  />
                  Tests Included
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {pkg.testCount} Tests
                  {pkg.parameterCount ? ` • ${pkg.parameterCount} Params` : ""}
                </p>
              </div>
              <div
                className={`rounded-2xl border p-3.5 ${
                  isDoctors
                    ? "border-[#FECACA]/70 bg-[#FEF2F2]/55"
                    : "border-[#192324]/10 bg-[#F7F8F6]"
                }`}
              >
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  <UtensilsCrossed
                    className={`h-3.5 w-3.5 ${
                      isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                    }`}
                    aria-hidden="true"
                  />
                  Fasting
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {pkg.fastingRequired ? "Required" : "Not required"}
                </p>
              </div>
              <div
                className={`rounded-2xl border p-3.5 ${
                  isDoctors
                    ? "border-[#FECACA]/70 bg-[#FEF2F2]/55"
                    : "border-[#192324]/10 bg-[#F7F8F6]"
                }`}
              >
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  <Clock
                    className={`h-3.5 w-3.5 ${
                      isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                    }`}
                    aria-hidden="true"
                  />
                  Report Time
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {pkg.reportTimeframe ?? "Lab dependent"}
                </p>
              </div>
            </div>

            {/* Included Tests Categorized Accordion (<details>) */}
            <section aria-labelledby="included-tests-heading">
              <h3
                id="included-tests-heading"
                className="text-sm font-extrabold uppercase tracking-wider text-slate-900"
              >
                Included Tests by Category ({pkg.testCount})
              </h3>
              <div className="mt-3 space-y-2.5">
                {pkg.includedTestGroups.map((group, idx) => (
                  <details
                    key={group.category}
                    open={idx < 2}
                    className={`brand-disclosure group rounded-2xl border border-slate-200 bg-white ${
                      isDoctors
                        ? "open:border-[#FECACA] open:bg-[#FEF2F2]/55"
                        : "open:border-[#88964F]/55 open:bg-[#F7F8F6]"
                    }`}
                  >
                    <summary
                      className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold text-slate-900 select-none focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isDoctors
                          ? "focus-visible:outline-[#B91C1C]"
                          : "focus-visible:outline-[#1F212F]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 -rotate-90 group-open:rotate-0 ${
                            isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{group.category}</span>
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          isDoctors
                            ? "bg-[#FEE2E2] text-[#B91C1C]"
                            : "bg-[#EEF0E2] text-[#4F5A1F]"
                        }`}
                      >
                        {group.tests.length}{" "}
                        {group.tests.length === 1 ? "Test" : "Tests"}
                      </span>
                    </summary>
                    <div
                      className={`border-t px-4 py-3 ${
                        isDoctors ? "border-[#FECACA]/70" : "border-[#192324]/10"
                      }`}
                    >
                      <ul className="space-y-3">
                        {group.tests.map((test) => (
                          <li key={test.name} className="text-sm">
                            <p className="font-bold text-slate-900">
                              {test.name}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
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

            {/* Fasting & Preparation Instructions */}
            <section
              aria-labelledby="prep-heading"
              className={`rounded-2xl border p-4 ${
                isDoctors
                  ? "border-[#FECACA] bg-[#FEF2F2]/70"
                  : "border-[#192324]/12 bg-[#F7F8F6]"
              }`}
            >
              <h3
                id="prep-heading"
                className="flex items-center gap-2 text-sm font-bold text-slate-900"
              >
                <ShieldAlert
                  className={`h-4 w-4 ${
                    isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                  }`}
                  aria-hidden="true"
                />
                Fasting &amp; Preparation Guidelines
              </h3>
              <p className="mt-1.5 text-xs font-semibold text-slate-800">
                {pkg.fastingInfo}
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700">
                {pkg.preparationInstructions.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </section>

            <p
              className={`flex items-center gap-2 text-xs font-medium ${
                isDoctors ? "text-[#B91C1C]" : "text-[#4F5A1F]"
              }`}
            >
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{pkg.homeCollectionLabel}</span>
            </p>
          </div>

          {/* Sticky Footer */}
          <div
            className={`flex flex-wrap items-center justify-between gap-4 border-t px-6 py-4 ${
              isDoctors
                ? "border-[#FECACA]/70 bg-[#FEF2F2]/40"
                : "border-[#192324]/10 bg-[#F7F8F6]"
            }`}
          >
            <div>
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-2xl font-black ${
                    isDoctors ? "text-[#111827]" : "text-[#192324]"
                  }`}
                >
                  ₹{pkg.price.toLocaleString("en-IN")}
                </span>
                {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                  <span className="text-xs text-slate-400 line-through">
                    ₹{pkg.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500">
                {pkg.collectionChargeNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const selected = pkg;
                dialogRef.current?.close();
                onBookNow(selected);
              }}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isDoctors
                  ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] hover:brightness-110 focus-visible:outline-[#B91C1C]"
                  : "bg-[#1F212F] hover:bg-[#32364c] focus-visible:outline-[#1F212F]"
              }`}
            >
              Book Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
