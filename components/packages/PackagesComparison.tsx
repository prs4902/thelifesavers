"use client";

import { ArrowRight, CheckCircle2, Minus, Plus, Trash2, X } from "lucide-react";
import type { HealthPackage } from "@/data/healthPackages";
import {
  getPackagesTheme,
  type PackagesThemeVariant,
} from "@/data/packagesTheme";
import { PixelEyebrow } from "./CoframePrimitives";

interface PackagesComparisonProps {
  allPackages: HealthPackage[];
  selectedPackages: HealthPackage[];
  onToggleCompare: (pkg: HealthPackage) => void;
  onClearCompare: () => void;
  onBookNow: (pkg: HealthPackage) => void;
  onViewTests: (pkg: HealthPackage) => void;
  variant?: PackagesThemeVariant;
}

export function PackagesComparison({
  allPackages,
  selectedPackages,
  onToggleCompare,
  onClearCompare,
  onBookNow,
  onViewTests,
  variant = "coframe",
}: PackagesComparisonProps) {
  const t = getPackagesTheme(variant);
  const allCategories = Array.from(
    new Set(
      selectedPackages.flatMap((pkg) =>
        pkg.includedTestGroups.map((g) => g.category)
      )
    )
  );

  const availableToAdd = allPackages.filter(
    (p) => !selectedPackages.some((sel) => sel.id === p.id)
  );

  return (
    <div data-nav-theme="dark" className="relative z-[16]">
      <section
        id="compare-packages"
        aria-labelledby="cf-compare-heading"
        className="px-5 py-20 text-[#FDFCFC] md:px-12 md:py-[112px] lg:px-20"
        style={{ background: t.compareBg }}
      >
        <div className="mx-auto max-w-[1040px]">
          <div className="flex flex-col items-center gap-4 text-center">
            <PixelEyebrow label="Side-by-Side Comparison" dark />
            <h2
              id="cf-compare-heading"
              className="max-w-[720px] text-center text-[clamp(32px,4vw,48px)] font-normal leading-[1.05] tracking-[-0.04em] text-[#FDFCFC]"
            >
              Compare packages with complete clarity.
            </h2>
            <p className="max-w-[600px] text-center text-[17px] leading-[24px] tracking-[-0.34px] text-[#FDFCFC]/65">
              Select up to three checkup bundles to evaluate pricing, test
              counts, preparation needs, and organ panel coverage side by side.
            </p>
          </div>

          {/* Quick-Add Selector */}
          <div className="mt-10 rounded-[12px] border border-white/10 bg-white/[0.04] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p
                className="text-xs uppercase tracking-[0.08em] text-white/60"
                style={{
                  fontFamily:
                    "var(--font-fragment-mono), ui-monospace, monospace",
                }}
              >
                {selectedPackages.length < 3
                  ? `Add package (${3 - selectedPackages.length} slot${
                      3 - selectedPackages.length === 1 ? "" : "s"
                    } open)`
                  : "Maximum 3 packages selected"}
              </p>

              {selectedPackages.length > 0 && (
                <button
                  type="button"
                  onClick={onClearCompare}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/80 hover:bg-white/10"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  Clear ({selectedPackages.length}/3)
                </button>
              )}
            </div>

            {selectedPackages.length < 3 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {availableToAdd.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => onToggleCompare(pkg)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 text-xs font-medium text-white/85 transition hover:bg-white/10 ${
                      t.isDoctors
                        ? "hover:border-[#FECACA]/60"
                        : "hover:border-[#C6DA7E]/60"
                    }`}
                  >
                    <Plus
                      className={`h-3.5 w-3.5 ${t.compareAccentText}`}
                      aria-hidden="true"
                    />
                    {pkg.name} (₹{pkg.price.toLocaleString("en-IN")})
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Comparison Table */}
          {selectedPackages.length === 0 ? (
            <div className="mt-8 rounded-[12px] border border-dashed border-white/15 bg-white/[0.03] p-10 text-center text-sm text-white/70">
              No packages selected. Choose packages from the quick-add pills
              above or click <strong>Compare</strong> on any package card.
            </div>
          ) : (
            <div className="mt-8 overflow-hidden rounded-[12px] border border-white/15 bg-white/[0.03] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.5)]">
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="cf-compare-table-caption"
                className="overflow-x-auto"
              >
                <table className="w-full min-w-[660px] border-collapse text-left text-sm">
                  <caption id="cf-compare-table-caption" className="sr-only">
                    Health checkup package comparison table
                  </caption>
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.03]">
                      <th
                        scope="col"
                        className="sticky left-0 z-10 w-52 px-5 py-4 text-xs uppercase tracking-[0.08em] text-white/60"
                        style={{
                          background: t.compareStickyBg,
                          fontFamily:
                            "var(--font-fragment-mono), ui-monospace, monospace",
                        }}
                      >
                        Attribute
                      </th>
                      {selectedPackages.map((pkg) => (
                        <th
                          key={pkg.id}
                          scope="col"
                          className={`min-w-[200px] px-5 py-4 align-top ${
                            pkg.featured ? t.compareFeaturedHeaderBg : ""
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span
                                className={`text-[10px] uppercase tracking-[0.08em] ${t.compareAccentText}`}
                                style={{
                                  fontFamily:
                                    "var(--font-fragment-mono), ui-monospace, monospace",
                                }}
                              >
                                {pkg.primaryCategory}
                              </span>
                              <p className="mt-1 text-base font-medium text-white">
                                {pkg.name}
                              </p>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${pkg.name} from comparison`}
                              onClick={() => onToggleCompare(pkg)}
                              className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/15 text-white/65 hover:bg-white/10 hover:text-white"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 px-5 py-3.5 text-xs font-medium text-white/75"
                        style={{ background: t.compareAltStickyBg }}
                      >
                        Indicative Price
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-3.5 ${
                            pkg.featured ? t.compareFeaturedCellBg : ""
                          }`}
                        >
                          <span className="text-lg font-medium text-white">
                            ₹{pkg.price.toLocaleString("en-IN")}
                          </span>
                          {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                            <span className="ml-2 text-xs text-white/40 line-through">
                              ₹{pkg.originalPrice.toLocaleString("en-IN")}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 px-5 py-3.5 text-xs font-medium text-white/75"
                        style={{ background: t.compareAltStickyBg }}
                      >
                        Included Tests
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-3.5 text-xs font-medium text-white ${
                            pkg.featured ? t.compareFeaturedCellBg : ""
                          }`}
                        >
                          {pkg.testCount} Tests
                          {pkg.parameterCount
                            ? ` (${pkg.parameterCount} Parameters)`
                            : ""}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 px-5 py-3.5 text-xs font-medium text-white/75"
                        style={{ background: t.compareAltStickyBg }}
                      >
                        Home Collection
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-3.5 text-xs ${
                            t.isDoctors ? "text-[#FECACA]" : "text-[#E6F4EA]"
                          } ${pkg.featured ? t.compareFeaturedCellBg : ""}`}
                        >
                          {pkg.homeCollectionAvailable
                            ? "Available where offered"
                            : "Partner lab visit"}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 px-5 py-3.5 text-xs font-medium text-white/75"
                        style={{ background: t.compareAltStickyBg }}
                      >
                        Report Timeframe
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-3.5 text-xs text-white/75 ${
                            pkg.featured ? t.compareFeaturedCellBg : ""
                          }`}
                        >
                          {pkg.reportTimeframe ?? "Lab dependent"}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 px-5 py-3.5 text-xs font-medium text-white/75"
                        style={{ background: t.compareAltStickyBg }}
                      >
                        Preparation
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-3.5 text-xs text-white/75 ${
                            pkg.featured ? t.compareFeaturedCellBg : ""
                          }`}
                        >
                          {pkg.fastingInfo}
                        </td>
                      ))}
                    </tr>

                    {allCategories.map((cat) => (
                      <tr key={cat}>
                        <th
                          scope="row"
                          className="sticky left-0 z-10 px-5 py-3 text-xs font-medium text-white/70"
                          style={{ background: t.compareAltStickyBg }}
                        >
                          {cat}
                        </th>
                        {selectedPackages.map((pkg) => {
                          const found = pkg.includedTestGroups.find(
                            (g) => g.category === cat
                          );
                          return (
                            <td
                              key={pkg.id}
                              className={`px-5 py-3 align-top text-xs ${
                                pkg.featured ? t.compareFeaturedCellBg : ""
                              }`}
                            >
                              {found ? (
                                <div>
                                  <span
                                    className={`inline-flex items-center gap-1 font-medium ${t.compareAccentText}`}
                                  >
                                    <CheckCircle2
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    Included
                                  </span>
                                  <p className="mt-0.5 text-[11px] text-white/60">
                                    {found.tests.map((t) => t.name).join(", ")}
                                  </p>
                                </div>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-white/35">
                                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                  Not included
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}

                    <tr className="bg-white/[0.02]">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 px-5 py-4 text-xs font-medium text-white/75"
                        style={{ background: t.compareStickyBg }}
                      >
                        Book
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-4 ${
                            pkg.featured ? t.compareFeaturedCellBg : ""
                          }`}
                        >
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => onBookNow(pkg)}
                              className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[7px] px-4 text-xs font-medium transition ${t.compareBookBtnClass}`}
                            >
                              Book Now
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onViewTests(pkg)}
                              className="min-h-8 text-xs text-white/70 underline-offset-2 hover:text-white hover:underline"
                            >
                              Inspect all {pkg.testCount} tests
                            </button>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

