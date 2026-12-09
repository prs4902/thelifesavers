"use client";

import {
  ArrowRight,
  Building2,
  Check,
  GitCompareArrows,
  Home,
} from "lucide-react";
import { PackageIcon } from "@/components/health-packages/PackageIcon";
import type {
  MarketplacePackage,
  PincodeServiceArea,
} from "@/data/healthPackagesMarketplace";

interface PackageCardProps {
  pkg: MarketplacePackage;
  isCompared: boolean;
  compareDisabled: boolean;
  checkedArea: PincodeServiceArea | null;
  checkedPincode: string;
  onViewDetails: (pkg: MarketplacePackage) => void;
  onToggleCompare: (pkg: MarketplacePackage) => void;
  onBookPackage: (pkg: MarketplacePackage) => void;
}

export function PackageCard({
  pkg,
  isCompared,
  compareDisabled,
  checkedArea,
  checkedPincode,
  onViewDetails,
  onToggleCompare,
  onBookPackage,
}: PackageCardProps) {
  const hasDiscount =
    typeof pkg.originalPrice === "number" && pkg.originalPrice > pkg.price;
  const discountPct = hasDiscount
    ? Math.round(
        (((pkg.originalPrice as number) - pkg.price) /
          (pkg.originalPrice as number)) *
          100
      )
    : 0;

  const keyTests = pkg.includedTestGroups
    .flatMap((group) => group.tests.map((test) => test.name))
    .slice(0, 4);

  const areaAvailable = checkedArea
    ? checkedArea.availablePackageIds.includes(pkg.id)
    : null;
  const areaHomeCollection =
    checkedArea && areaAvailable
      ? pkg.homeCollectionAvailable && checkedArea.homeCollectionSupported
      : pkg.homeCollectionAvailable;

  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-2xl border bg-[#FDFDFD] p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6 ${
        pkg.featured
          ? "border-[#DE2825]/45 shadow-[0_8px_28px_-12px_rgba(222,40,37,0.16)] hover:border-[#DE2825]/70 hover:shadow-[0_14px_34px_-14px_rgba(222,40,37,0.22)]"
          : "border-[#E8E8E8] hover:border-[#171717]/25 hover:shadow-[0_12px_28px_-14px_rgba(23,23,23,0.1)]"
      }`}
    >
      {/* Top */}
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md border border-[#E8E8E8] bg-[#F7F7F7] px-2.5 py-0.5 text-[12px] font-medium text-[#737373]">
              {pkg.primaryCategory}
            </span>
            {pkg.featured && (
              <span className="inline-flex items-center rounded-md bg-[#FEF4F4] px-2.5 py-0.5 text-[12px] font-semibold text-[#DE2825] ring-1 ring-[#F7D4D3]">
                Featured
              </span>
            )}
          </div>

          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-transform duration-200 group-hover:scale-105 ${
              pkg.featured
                ? "border-[#F7D4D3] bg-[#FEF4F4] text-[#DE2825]"
                : "border-[#E8E8E8] bg-[#F7F7F7] text-[#171717]"
            }`}
            aria-hidden="true"
          >
            <PackageIcon iconKey={pkg.iconKey} className="h-4 w-4" />
          </span>
        </div>

        <h3
          className="mt-4 font-semibold tracking-[-0.02em] text-[#171717]"
          style={{
            fontSize: "clamp(1.125rem, 1.4vw, 1.375rem)",
            lineHeight: 1.25,
          }}
        >
          {pkg.name}
        </h3>

        <p className="mt-2 text-[14.5px] leading-[1.55] text-[#737373]">
          {pkg.shortDescription}
        </p>

        {/* Middle: Pricing & Count */}
        <div className="mt-5 rounded-xl border border-[#E8E8E8] bg-[#F7F7F7] p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-[26px] font-semibold tracking-[-0.02em] text-[#171717]">
                ₹{pkg.price.toLocaleString("en-IN")}
              </span>
              {hasDiscount && (
                <span className="text-[14px] text-[#737373] line-through">
                  ₹{(pkg.originalPrice as number).toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {hasDiscount && discountPct > 0 && (
              <span className="rounded-full bg-[#FEF4F4] px-2.5 py-0.5 text-[12px] font-semibold text-[#DE2825] tabular-nums">
                {discountPct}% off
              </span>
            )}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#171717]">
            <span className="font-medium tabular-nums">
              {pkg.testCount} included {pkg.testCount === 1 ? "test" : "tests"}
              {pkg.parameterCount ? ` (${pkg.parameterCount} parameters)` : ""}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[#737373]">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {pkg.labName}
            </span>
          </div>

          {/* Availability indicator */}
          <div className="mt-2 text-[12.5px]">
            {checkedArea ? (
              areaAvailable ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-[#171717]">
                  <Home className="h-3.5 w-3.5 text-[#DE2825]" aria-hidden="true" />
                  {areaHomeCollection
                    ? `Home collection in ${checkedArea.pincode}`
                    : `Partner lab visit in ${checkedArea.pincode}`}
                </span>
              ) : (
                <span className="text-[#737373]">
                  Not listed in demo area {checkedArea.pincode}
                </span>
              )
            ) : checkedPincode ? (
              <span className="text-[#737373]">
                Live inventory pending for {checkedPincode}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[#737373]">
                <Home className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {pkg.homeCollectionLabel}
              </span>
            )}
          </div>
        </div>

        {/* Key Included Tests (3-5 scannable items) */}
        <div className="mt-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[#737373]">
            Key included tests
          </p>
          <ul className="mt-2 space-y-1.5">
            {keyTests.map((testName) => (
              <li
                key={testName}
                className="flex items-start gap-2 text-[13.5px] leading-[1.45] text-[#171717]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DE2825]"
                  aria-hidden="true"
                />
                <span>{testName}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="mt-6 space-y-2.5 border-t border-[#E8E8E8] pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(pkg)}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[13.5px] font-medium text-[#171717] transition-colors hover:border-[#171717]/30 hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
          >
            View Included Tests
          </button>

          <button
            type="button"
            aria-pressed={isCompared}
            disabled={compareDisabled}
            onClick={() => onToggleCompare(pkg)}
            className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-3 text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] ${
              isCompared
                ? "border-[#DE2825] bg-[#FEF4F4] text-[#DE2825]"
                : compareDisabled
                ? "cursor-not-allowed border-[#E8E8E8] bg-[#F7F7F7] text-[#737373]/60"
                : "border-[#E8E8E8] bg-[#FDFDFD] text-[#171717] hover:border-[#171717]/30 hover:bg-[#F7F7F7]"
            }`}
          >
            <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isCompared ? "Added" : "Compare"}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onBookPackage(pkg)}
          className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-[14px] font-medium text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] ${
            pkg.featured
              ? "bg-[#DE2825] hover:bg-[#C41E1B]"
              : "bg-[#171717] hover:bg-[#DE2825]"
          }`}
        >
          <span>Book This Package</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onViewDetails(pkg)}
          className="block w-full py-1 text-center text-[12.5px] font-medium text-[#737373] underline-offset-4 hover:text-[#171717] hover:underline"
        >
          View Details &amp; Preparation
        </button>
      </div>
    </article>
  );
}
