"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  FlaskConical,
  GitCompareArrows,
  Home,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  PACKAGE_CATEGORIES,
  type HealthPackage,
  type PackageCategory,
} from "@/data/healthPackages";
import type {
  PriceRangeOption,
  SortOption,
} from "@/components/health-packages/PackageSearch";
import {
  getPackagesTheme,
  type PackagesThemeVariant,
} from "@/data/packagesTheme";
import { PixelEyebrow, TextBurstSpan } from "./CoframePrimitives";

interface PackagesShowcaseProps {
  packages: HealthPackage[];
  searchQuery: string;
  onSearchChange: (v: string) => void;
  selectedCategory: PackageCategory;
  onSelectCategory: (c: PackageCategory) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  priceRange: PriceRangeOption;
  onPriceRangeChange: (p: PriceRangeOption) => void;
  onlyHomeCollection: boolean;
  onToggleHomeCollection: (v: boolean) => void;
  hasActiveFilters: boolean;
  onClearAll: () => void;
  comparedIds: string[];
  onViewTests: (pkg: HealthPackage) => void;
  onToggleCompare: (pkg: HealthPackage) => void;
  onBookNow: (pkg: HealthPackage) => void;
  variant?: PackagesThemeVariant;
}

export function PackagesShowcase({
  packages,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  onlyHomeCollection,
  onToggleHomeCollection,
  hasActiveFilters,
  onClearAll,
  comparedIds,
  onViewTests,
  onToggleCompare,
  onBookNow,
  variant = "coframe",
}: PackagesShowcaseProps) {
  const t = getPackagesTheme(variant);
  const isDoctors = t.isDoctors;
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const mobileFilterRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = mobileFilterRef.current;
    if (!dialog) return;
    if (mobileFiltersOpen && !dialog.open) dialog.showModal();
    else if (!mobileFiltersOpen && dialog.open) dialog.close();
  }, [mobileFiltersOpen]);

  useEffect(() => {
    const dialog = mobileFilterRef.current;
    if (!dialog) return;
    const onClose = () => setMobileFiltersOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const compareLimitReached = comparedIds.length >= 3;

  return (
    <div data-nav-theme="light" className="relative z-[18]">
      <section
        id="packages-showcase"
        aria-labelledby="packages-showcase-title"
        className={`px-5 pb-20 pt-16 md:px-12 md:pb-[112px] md:pt-24 lg:px-20 ${
          isDoctors ? "bg-[#FFFFFF]" : "bg-[#FDFCFC]"
        }`}
      >
        <div className="mx-auto flex max-w-[1100px] flex-col gap-10 md:gap-12">
          {/* Header */}
          <div className="flex flex-col items-center gap-4 text-center">
            <PixelEyebrow label="Health Checkup Bundles" />
            <h2
              id="packages-showcase-title"
              className={`max-w-[920px] text-center text-[clamp(32px,4vw,48px)] font-normal leading-[1.08] tracking-[-0.04em] ${
                isDoctors ? "text-[#111827]" : "text-[#192324]"
              }`}
            >
              Find the right checkup
              <br />
              to <TextBurstSpan text="stay ahead of your health" variant={variant} />.
            </h2>
            <p className="max-w-[600px] text-[16px] leading-[24px] tracking-[-0.25px] text-[#192324]/65">
              Compare transparent package pricing, inspect included laboratory
              tests, and filter by health focus. Sample demonstration data shown.
            </p>
          </div>

          {/* Search + Filters Bar */}
          <div
            className={`space-y-4 rounded-[14px] border p-4 sm:p-5 ${
              isDoctors
                ? "border-[#FECACA] bg-[#FEF2F2]"
                : "border-[#192324]/10 bg-[#F7F8F6]"
            }`}
          >
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <search className="relative flex-1 lg:max-w-md">
                <label htmlFor="cf-showcase-search" className="sr-only">
                  Search packages or tests
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#192324]/45"
                  aria-hidden="true"
                />
                <input
                  id="cf-showcase-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search packages or tests (e.g. Thyroid, CBC, HbA1c)..."
                  className={`min-h-11 w-full rounded-[8px] border bg-white pl-10 pr-9 text-sm text-[#192324] placeholder:text-[#192324]/45 focus:outline-none ${
                    isDoctors
                      ? "border-[#FECACA] focus:border-[#DC2626]"
                      : "border-[#192324]/15 focus:border-[#88964F]"
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => onSearchChange("")}
                    className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-[#192324]/50 hover:bg-black/5"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </search>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Filter by price range"
                  value={priceRange}
                  onChange={(e) =>
                    onPriceRangeChange(e.target.value as PriceRangeOption)
                  }
                  className="hidden min-h-11 rounded-[8px] border border-[#192324]/15 bg-white px-3 text-xs font-medium text-[#192324] sm:block"
                >
                  <option value="all">All Prices</option>
                  <option value="under-1000">Under ₹1,000</option>
                  <option value="1000-2000">₹1,000 – ₹2,000</option>
                  <option value="above-2000">Above ₹2,000</option>
                </select>

                <select
                  aria-label="Sort health packages"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="min-h-11 flex-1 rounded-[8px] border border-[#192324]/15 bg-white px-3 text-xs font-medium text-[#192324] sm:flex-none"
                >
                  <option value="featured">Recommended Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="tests-desc">Most Included Tests</option>
                </select>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] border border-[#192324]/15 bg-white px-3.5 text-xs font-medium text-[#192324] sm:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Filters
                </button>
              </div>
            </div>

            {/* Category Chips */}
            <div
              role="group"
              aria-label="Filter packages by category"
              className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-0.5 sm:flex-wrap sm:overflow-visible"
            >
              {PACKAGE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectCategory(category)}
                    className={`min-h-9 shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? isDoctors
                          ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] text-white shadow-xs"
                          : "bg-[#1F212F] text-white"
                        : isDoctors
                        ? "border border-[#FECACA] bg-white text-[#111827]/80 hover:border-[#DC2626]/45 hover:text-[#B91C1C]"
                        : "border border-[#192324]/12 bg-white text-[#192324]/75 hover:border-[#192324]/30 hover:text-[#192324]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#192324]/70">
              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex cursor-pointer items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={onlyHomeCollection}
                    onChange={(e) => onToggleHomeCollection(e.target.checked)}
                    className={`h-4 w-4 ${
                      isDoctors ? "accent-[#DC2626]" : "accent-[#1F212F]"
                    }`}
                  />
                  <span>Home collection available</span>
                </label>
                <span aria-live="polite">
                  Showing <strong className="text-[#192324]">{packages.length}</strong>{" "}
                  {packages.length === 1 ? "package" : "packages"}
                </span>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className={`inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 text-xs font-medium ${
                    isDoctors
                      ? "border-[#FECACA] text-[#B91C1C] hover:bg-[#FEE2E2]"
                      : "border-[#192324]/15 text-[#192324] hover:bg-[#EEF0E2]"
                  }`}
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Clear all filters
                </button>
              )}
            </div>
          </div>

          {/* 2-Column Coframe Bento Grid */}
          {packages.length === 0 ? (
            <div className="rounded-[12px] border border-dashed border-[#192324]/20 bg-[#F7F8F6] px-6 py-14 text-center">
              <SearchX
                className="mx-auto h-8 w-8 text-[#192324]/50"
                aria-hidden="true"
              />
              <h3 className="mt-3 text-lg font-medium text-[#192324]">
                No matching packages found
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-[#192324]/65">
                Reset filters or try another search term such as CBC, Diabetes,
                or Thyroid.
              </p>
              <button
                type="button"
                onClick={onClearAll}
                className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-[8px] bg-[#1F212F] px-5 text-sm font-medium text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {packages.map((pkg, idx) => {
                const surface =
                  t.showcaseTintSurfaces[idx % t.showcaseTintSurfaces.length];
                const num = String(idx + 1).padStart(2, "0");
                const hasDiscount =
                  typeof pkg.originalPrice === "number" &&
                  pkg.originalPrice > pkg.price;
                const discountPct = hasDiscount
                  ? Math.round(
                      (((pkg.originalPrice as number) - pkg.price) /
                        (pkg.originalPrice as number)) *
                        100
                    )
                  : 0;
                const isCompared = comparedIds.includes(pkg.id);
                const disableCompare = !isCompared && compareLimitReached;
                const topTests = pkg.includedTestGroups
                  .flatMap((g) => g.tests.map((t) => t.name))
                  .slice(0, 3);

                return (
                  <motion.article
                    key={pkg.id}
                    initial={{ opacity: 0.01, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.38,
                      delay: Math.min((idx % 2) * 0.08, 0.2),
                    }}
                    className={`group flex flex-col justify-between gap-5 rounded-[12px] border p-2 transition-all duration-300 hover:-translate-y-1 ${
                      isDoctors ? "bg-white" : "bg-[#FDFCFC]"
                    } ${
                      pkg.featured
                        ? isDoctors
                          ? "border-[#DC2626]/55 shadow-[0_22px_50px_-18px_rgba(220,38,38,0.22)]"
                          : "border-[#88964F] shadow-[0_22px_50px_-18px_rgba(116,129,64,0.28)]"
                        : isDoctors
                        ? "border-[#FECACA] hover:border-[#DC2626]/45 hover:shadow-[0_20px_42px_-18px_rgba(220,38,38,0.14)]"
                        : "border-[#192324]/[0.09] hover:border-[#192324]/25 hover:shadow-[0_20px_42px_-18px_rgba(25,35,36,0.14)]"
                    }`}
                  >
                    {/* Top Copy Section */}
                    <div className="flex flex-col gap-3 px-4 pt-4 md:px-6 md:pt-5">
                      <div className="flex items-center justify-between gap-2">
                        <PixelEyebrow label={`${num} • ${pkg.primaryCategory}`} />
                        {pkg.featured && (
                          <span
                            className={`rounded-[4px] px-2 py-0.5 text-[10px] uppercase tracking-[0.06em] ${
                              isDoctors
                                ? "bg-[#FEE2E2] text-[#B91C1C]"
                                : "bg-[#EEF0E2] text-[#4F5A1F]"
                            }`}
                            style={{
                              fontFamily:
                                "var(--font-fragment-mono), ui-monospace, monospace",
                            }}
                          >
                            Featured
                          </span>
                        )}
                      </div>

                      <h3 className="text-[24px] font-normal leading-[30px] tracking-[-0.8px] text-[#192324]">
                        <Link
                          href={`/packages/${pkg.slug}`}
                          className="underline-offset-4 hover:underline"
                        >
                          {pkg.name}
                        </Link>
                      </h3>

                      <p className="text-[15px] leading-[22px] tracking-[-0.2px] text-[#192324]/65">
                        {pkg.shortDescription}
                      </p>
                    </div>

                    {/* Bottom Coframe Tinted Frosted-Glass Showcase Area */}
                    <div
                      className="relative mt-auto flex flex-col justify-between overflow-hidden rounded-[8px] p-4 sm:p-5"
                      style={{ background: surface }}
                    >
                      {/* Frosted Glass Inner Card */}
                      <div
                        className="rounded-[12px] border border-white/70 p-4 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.12)]"
                        style={{
                          background:
                            "linear-gradient(rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.48) 100%)",
                          backdropFilter: "blur(14px)",
                          WebkitBackdropFilter: "blur(14px)",
                        }}
                      >
                        {/* Price & Badge Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#192324]/10 pb-3">
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-medium tracking-tight text-[#192324]">
                              ₹{pkg.price.toLocaleString("en-IN")}
                            </span>
                            {hasDiscount && (
                              <span className="text-xs text-[#192324]/45 line-through">
                                ₹{(pkg.originalPrice as number).toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>

                          {hasDiscount && discountPct > 0 ? (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] ${
                                isDoctors
                                  ? "bg-[#FEE2E2] text-[#B91C1C]"
                                  : "bg-[#C6DA7E]/55 text-[#192324]"
                              }`}
                              style={{
                                fontFamily:
                                  "var(--font-fragment-mono), ui-monospace, monospace",
                              }}
                            >
                              <span
                                className={`h-1.5 w-1.5 ${
                                  isDoctors ? "bg-[#DC2626]" : "bg-[#4F5A1F]"
                                }`}
                              />
                              SAVE {discountPct}%
                            </span>
                          ) : (
                            <span
                              className="rounded-[4px] bg-white/80 px-2.5 py-1 text-[11px] uppercase tracking-[0.04em] text-[#192324]/75"
                              style={{
                                fontFamily:
                                  "var(--font-fragment-mono), ui-monospace, monospace",
                              }}
                            >
                              {pkg.testCount} TESTS
                            </span>
                          )}
                        </div>

                        {/* Ranked Test Rows (Coframe list style) */}
                        <div className="mt-3 space-y-1.5">
                          {topTests.map((testName, tIdx) => (
                            <div
                              key={testName}
                              className={`flex items-center justify-between gap-2 rounded-[6px] px-2.5 py-2 text-xs ${
                                tIdx === 0
                                  ? isDoctors
                                    ? "bg-[#FEE2E2]"
                                    : "bg-[#EEF0E2]"
                                  : "bg-white/75"
                              }`}
                            >
                              <span className="truncate font-medium text-[#192324]">
                                <span
                                  className="mr-2 text-[#192324]/50"
                                  style={{
                                    fontFamily:
                                      "var(--font-fragment-mono), ui-monospace, monospace",
                                  }}
                                >
                                  0{tIdx + 1}
                                </span>
                                {testName}
                              </span>
                              <span className="h-1.5 w-12 shrink-0 overflow-hidden rounded-full bg-[#192324]/10">
                                <span
                                  className={`block h-full rounded-full ${
                                    isDoctors
                                      ? "bg-gradient-to-r from-[#B91C1C] to-[#EF4444]"
                                      : "bg-[#88964F]"
                                  }`}
                                  style={{ width: `${92 - tIdx * 14}%` }}
                                />
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Metadata strip */}
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#192324]/70">
                          <span className="inline-flex items-center gap-1">
                            <FlaskConical
                              className={`h-3.5 w-3.5 ${
                                isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                              }`}
                              aria-hidden="true"
                            />
                            {pkg.testCount} Tests
                            {pkg.parameterCount
                              ? ` (${pkg.parameterCount} Params)`
                              : ""}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock
                              className={`h-3.5 w-3.5 ${
                                isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                              }`}
                              aria-hidden="true"
                            />
                            {pkg.fastingRequired ? "Fasting req." : "No fasting"}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 ${
                              isDoctors ? "text-[#B91C1C]" : "text-[#4F5A1F]"
                            }`}
                          >
                            <Home className="h-3.5 w-3.5" aria-hidden="true" />
                            {pkg.homeCollectionAvailable ? "Home visit" : "Lab"}
                          </span>
                        </div>
                      </div>

                      {/* Card CTAs */}
                      <div className="mt-3.5 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewTests(pkg)}
                          className="min-h-10 flex-1 rounded-[7px] border border-[#192324]/15 bg-white/90 px-3 text-xs font-medium text-[#192324] transition hover:bg-white"
                        >
                          View All {pkg.testCount} Tests
                        </button>

                        <button
                          type="button"
                          aria-pressed={isCompared}
                          disabled={disableCompare}
                          onClick={() => onToggleCompare(pkg)}
                          className={`inline-flex min-h-10 items-center justify-center gap-1 rounded-[7px] border px-3 text-xs font-medium transition ${
                            isCompared
                              ? isDoctors
                                ? "border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C]"
                                : "border-[#4F5A1F] bg-[#EEF0E2] text-[#192324]"
                              : disableCompare
                              ? "cursor-not-allowed border-[#192324]/10 bg-white/40 text-[#192324]/35"
                              : "border-[#192324]/15 bg-white/90 text-[#192324] hover:bg-white"
                          }`}
                        >
                          {isCompared ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Added
                            </>
                          ) : (
                            <>
                              <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                              Compare
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onBookNow(pkg)}
                          className={`inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-[7px] px-4 text-xs font-medium text-white transition sm:w-auto ${
                            isDoctors
                              ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] shadow-xs hover:brightness-110"
                              : "bg-[#1F212F] hover:bg-[#32364c]"
                          }`}
                        >
                          Book Now
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="mt-2 text-[11px] text-[#192324]/60">
                        {pkg.collectionChargeNote}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>

        {/* Mobile Filter Drawer */}
        <dialog
          ref={mobileFilterRef}
          aria-labelledby="cf-mobile-filter-title"
          {...({ closedby: "any" } as Record<string, string>)}
          className="m-0 mt-auto w-full max-w-none rounded-t-2xl border-t border-[#192324]/10 bg-[#FDFCFC] p-6 text-[#192324] shadow-2xl sm:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#192324]/10 pb-3">
            <h2 id="cf-mobile-filter-title" className="text-base font-medium">
              Filter Health Packages
            </h2>
            <button
              type="button"
              aria-label="Close filter drawer"
              onClick={() => setMobileFiltersOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-[#192324]/15"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#192324]/60">
                Price Range
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "all", label: "All Prices" },
                    { id: "under-1000", label: "Under ₹1,000" },
                    { id: "1000-2000", label: "₹1,000 – ₹2,000" },
                    { id: "above-2000", label: "Above ₹2,000" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onPriceRangeChange(opt.id)}
                    className={`min-h-10 rounded-[8px] border text-xs font-medium ${
                      priceRange === opt.id
                        ? "border-[#1F212F] bg-[#1F212F] text-white"
                        : "border-[#192324]/15 bg-white text-[#192324]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="min-h-11 w-full rounded-[8px] bg-[#1F212F] text-xs font-medium text-white"
            >
              Show {packages.length} Results
            </button>
          </div>
        </dialog>
      </section>
    </div>
  );
}

