"use client";

import { ArrowRight, Check, Minus, Plus, Trash2, X } from "lucide-react";
import type {
  MarketplacePackage,
  PincodeServiceArea,
} from "@/data/healthPackagesMarketplace";

interface PackageComparisonProps {
  allPackages: MarketplacePackage[];
  selectedPackages: MarketplacePackage[];
  checkedArea: PincodeServiceArea | null;
  onToggleCompare: (pkg: MarketplacePackage) => void;
  onClearCompare: () => void;
  onBookPackage: (pkg: MarketplacePackage) => void;
  onViewDetails: (pkg: MarketplacePackage) => void;
}

export function PackageComparison({
  allPackages,
  selectedPackages,
  checkedArea,
  onToggleCompare,
  onClearCompare,
  onBookPackage,
  onViewDetails,
}: PackageComparisonProps) {
  const availableToAdd = allPackages.filter(
    (p) => !selectedPackages.some((s) => s.id === p.id)
  );

  const allTestCategories = Array.from(
    new Set(
      selectedPackages.flatMap((pkg) =>
        pkg.includedTestGroups.map((g) => g.category)
      )
    )
  );

  const lowestPrice =
    selectedPackages.length > 1
      ? Math.min(...selectedPackages.map((p) => p.price))
      : null;
  const highestTests =
    selectedPackages.length > 1
      ? Math.max(...selectedPackages.map((p) => p.testCount))
      : null;
  const pricesDiffer =
    new Set(selectedPackages.map((p) => p.price)).size > 1;
  const testsDiffer =
    new Set(selectedPackages.map((p) => p.testCount)).size > 1;
  const fastingDiffers =
    new Set(selectedPackages.map((p) => p.fastingRequired)).size > 1;

  const getCollectionDisplay = (pkg: MarketplacePackage) => {
    if (checkedArea) {
      if (!checkedArea.availablePackageIds.includes(pkg.id)) {
        return `Not listed for ${checkedArea.pincode}`;
      }
      return pkg.homeCollectionAvailable && checkedArea.homeCollectionSupported
        ? `Home collection or lab visit (${checkedArea.pincode})`
        : `Partner lab visit only (${checkedArea.pincode})`;
    }
    return pkg.homeCollectionAvailable
      ? "Home collection where supported"
      : "Partner lab visit";
  };

  return (
    <section
      id="compare-packages"
      aria-labelledby="compare-packages-heading"
      className="border-t border-[#E8E8E8] bg-[#F7F7F7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[640px]">
            <h2
              id="compare-packages-heading"
              className="font-semibold tracking-[-0.03em] text-[#171717]"
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                lineHeight: 1.12,
              }}
            >
              Compare packages side by side.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#737373]">
              Select two or three health checkups to evaluate total pricing,
              included tests, laboratory notes, preparation, and collection
              options.
            </p>
          </div>

          {selectedPackages.length > 0 && (
            <button
              type="button"
              onClick={onClearCompare}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3.5 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#DE2825] hover:text-[#DE2825] md:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear ({selectedPackages.length}/3)
            </button>
          )}
        </div>

        {/* Selector Strip */}
        <div className="mt-7 rounded-xl border border-[#E8E8E8] bg-[#FDFDFD] p-4">
          <p className="text-[13px] font-medium text-[#737373]">
            {selectedPackages.length < 3
              ? `Add packages to compare (${3 - selectedPackages.length} ${
                  3 - selectedPackages.length === 1 ? "slot" : "slots"
                } available):`
              : "Maximum of 3 packages selected. Remove one below to swap."}
          </p>

          {selectedPackages.length < 3 && (
            <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              {availableToAdd.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => onToggleCompare(pkg)}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#E8E8E8] bg-[#F7F7F7] px-3.5 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#DE2825] hover:bg-[#FEF4F4]"
                >
                  <Plus
                    className="h-3.5 w-3.5 text-[#DE2825]"
                    aria-hidden="true"
                  />
                  <span>{pkg.name}</span>
                  <span className="tabular-nums text-[#737373]">
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {selectedPackages.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#E8E8E8] bg-[#FDFDFD] p-10 text-center text-[15px] text-[#737373]">
            Select two or three packages from the list above or click{" "}
            <strong className="font-semibold text-[#171717]">Compare</strong> on
            any package card.
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="mt-6 hidden overflow-hidden rounded-2xl border border-[#E8E8E8] bg-[#FDFDFD] md:block">
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="marketplace-compare-caption"
                className="overflow-x-auto"
              >
                <table className="w-full min-w-[680px] border-collapse text-left">
                  <caption id="marketplace-compare-caption" className="sr-only">
                    Health checkup package side-by-side comparison
                  </caption>
                  <thead>
                    <tr className="border-b border-[#E8E8E8] bg-[#F7F7F7]">
                      <th
                        scope="col"
                        className="sticky left-0 z-10 w-52 bg-[#F7F7F7] px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.05em] text-[#737373]"
                      >
                        Comparison Field
                      </th>
                      {selectedPackages.map((pkg) => (
                        <th
                          key={pkg.id}
                          scope="col"
                          className={`min-w-[210px] px-5 py-4 align-top ${
                            pkg.featured ? "bg-[#FEF4F4]/60" : ""
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[12px] font-medium text-[#737373]">
                                {pkg.primaryCategory}
                              </span>
                              <p className="mt-1 text-[16px] font-semibold text-[#171717]">
                                {pkg.name}
                              </p>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${pkg.name} from comparison`}
                              onClick={() => onToggleCompare(pkg)}
                              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] text-[#737373] hover:border-[#DE2825] hover:text-[#DE2825]"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E8E8E8] text-[14px]">
                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#FDFDFD] px-5 py-4 font-medium text-[#737373]"
                      >
                        Total Price
                        {pricesDiffer && (
                          <span className="ml-1.5 inline-block rounded bg-[#FEF4F4] px-1.5 py-0.5 text-[11px] font-medium text-[#DE2825]">
                            Differs
                          </span>
                        )}
                      </th>
                      {selectedPackages.map((pkg) => {
                        const isBestPrice =
                          lowestPrice !== null &&
                          pricesDiffer &&
                          pkg.price === lowestPrice;
                        return (
                          <td
                            key={pkg.id}
                            className={`px-5 py-4 tabular-nums ${
                              pkg.featured ? "bg-[#FEF4F4]/30" : ""
                            }`}
                          >
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="text-[18px] font-semibold text-[#171717]">
                                ₹{pkg.price.toLocaleString("en-IN")}
                              </span>
                              {pkg.originalPrice &&
                                pkg.originalPrice > pkg.price && (
                                  <span className="text-[13px] text-[#737373] line-through">
                                    ₹{pkg.originalPrice.toLocaleString("en-IN")}
                                  </span>
                                )}
                              {isBestPrice && (
                                <span className="rounded-full bg-[#FEF4F4] px-2 py-0.5 text-[11px] font-semibold text-[#DE2825]">
                                  Lowest
                                </span>
                              )}
                            </div>
                          </td>
                        );
                      })}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#FDFDFD] px-5 py-4 font-medium text-[#737373]"
                      >
                        Included Tests
                        {testsDiffer && (
                          <span className="ml-1.5 inline-block rounded bg-[#FEF4F4] px-1.5 py-0.5 text-[11px] font-medium text-[#DE2825]">
                            Differs
                          </span>
                        )}
                      </th>
                      {selectedPackages.map((pkg) => {
                        const isMostTests =
                          highestTests !== null &&
                          testsDiffer &&
                          pkg.testCount === highestTests;
                        return (
                          <td
                            key={pkg.id}
                            className={`px-5 py-4 tabular-nums ${
                              pkg.featured ? "bg-[#FEF4F4]/30" : ""
                            }`}
                          >
                            <span className="font-semibold text-[#171717]">
                              {pkg.testCount} Tests
                            </span>
                            {pkg.parameterCount && (
                              <span className="text-[#737373]">
                                {" "}
                                ({pkg.parameterCount} Params)
                              </span>
                            )}
                            {isMostTests && (
                              <span className="ml-2 rounded-full bg-[#F7F7F7] px-2 py-0.5 text-[11px] font-semibold text-[#171717] ring-1 ring-[#E8E8E8]">
                                Most tests
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#FDFDFD] px-5 py-4 font-medium text-[#737373]"
                      >
                        Laboratory
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-4 text-[13.5px] text-[#171717] ${
                            pkg.featured ? "bg-[#FEF4F4]/30" : ""
                          }`}
                        >
                          {checkedArea
                            ? checkedArea.partnerLabLabel
                            : pkg.labName}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#FDFDFD] px-5 py-4 font-medium text-[#737373]"
                      >
                        Collection Options
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-4 text-[13.5px] text-[#171717] ${
                            pkg.featured ? "bg-[#FEF4F4]/30" : ""
                          }`}
                        >
                          {getCollectionDisplay(pkg)}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#FDFDFD] px-5 py-4 font-medium text-[#737373]"
                      >
                        Report Estimate
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-4 text-[13.5px] text-[#737373] ${
                            pkg.featured ? "bg-[#FEF4F4]/30" : ""
                          }`}
                        >
                          {pkg.reportTimeframe ?? "Supplied by partner lab"}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#FDFDFD] px-5 py-4 font-medium text-[#737373]"
                      >
                        Preparation
                        {fastingDiffers && (
                          <span className="ml-1.5 inline-block rounded bg-[#FEF4F4] px-1.5 py-0.5 text-[11px] font-medium text-[#DE2825]">
                            Differs
                          </span>
                        )}
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-4 text-[13.5px] text-[#171717] ${
                            pkg.featured ? "bg-[#FEF4F4]/30" : ""
                          }`}
                        >
                          {pkg.fastingInfo}
                        </td>
                      ))}
                    </tr>

                    {allTestCategories.map((cat) => {
                      const presenceDiffers =
                        new Set(
                          selectedPackages.map((p) =>
                            p.includedTestGroups.some((g) => g.category === cat)
                          )
                        ).size > 1;
                      return (
                        <tr key={cat}>
                          <th
                            scope="row"
                            className="sticky left-0 z-10 bg-[#FDFDFD] px-5 py-3.5 text-[13.5px] font-medium text-[#737373]"
                          >
                            {cat}
                            {presenceDiffers && (
                              <span className="ml-1.5 inline-block rounded bg-[#FEF4F4] px-1.5 py-0.5 text-[11px] font-medium text-[#DE2825]">
                                Differs
                              </span>
                            )}
                          </th>
                          {selectedPackages.map((pkg) => {
                            const group = pkg.includedTestGroups.find(
                              (g) => g.category === cat
                            );
                            return (
                              <td
                                key={pkg.id}
                                className={`px-5 py-3.5 align-top text-[13px] ${
                                  pkg.featured ? "bg-[#FEF4F4]/30" : ""
                                }`}
                              >
                                {group ? (
                                  <div>
                                    <span className="inline-flex items-center gap-1 font-medium text-[#171717]">
                                      <Check
                                        className="h-3.5 w-3.5 text-[#DE2825]"
                                        aria-hidden="true"
                                      />
                                      Included
                                    </span>
                                    <p className="mt-0.5 text-[12px] text-[#737373]">
                                      {group.tests
                                        .map((t) => t.name)
                                        .join(", ")}
                                    </p>
                                  </div>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-[#737373]">
                                    <Minus
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    Not included
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}

                    <tr className="bg-[#F7F7F7]">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#F7F7F7] px-5 py-4 font-medium text-[#737373]"
                      >
                        Action
                      </th>
                      {selectedPackages.map((pkg) => (
                        <td
                          key={pkg.id}
                          className={`px-5 py-4 ${
                            pkg.featured ? "bg-[#FEF4F4]/50" : ""
                          }`}
                        >
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => onBookPackage(pkg)}
                              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#171717] px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-[#DE2825]"
                            >
                              Book This Package
                              <ArrowRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => onViewDetails(pkg)}
                              className="min-h-8 text-[12.5px] font-medium text-[#737373] hover:text-[#171717] hover:underline"
                            >
                              Inspect {pkg.testCount} tests
                            </button>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Horizontally Scrollable Comparison Panels */}
            <div className="mt-6 md:hidden">
              <p className="mb-2.5 text-[12.5px] font-medium text-[#737373]">
                Swipe horizontally to compare selected panels →
              </p>
              <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2">
                {selectedPackages.map((pkg) => (
                  <article
                    key={pkg.id}
                    className={`w-[84vw] max-w-[340px] shrink-0 snap-center rounded-2xl border bg-[#FDFDFD] p-5 ${
                      pkg.featured ? "border-[#DE2825]/45" : "border-[#E8E8E8]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-[#E8E8E8] pb-3.5">
                      <div>
                        <span className="text-[12px] text-[#737373]">
                          {pkg.primaryCategory}
                        </span>
                        <h3 className="mt-0.5 text-[17px] font-semibold text-[#171717]">
                          {pkg.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${pkg.name} from comparison`}
                        onClick={() => onToggleCompare(pkg)}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#E8E8E8] text-[#737373]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <dl className="mt-4 space-y-3 text-[13.5px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#737373]">Price</dt>
                        <dd className="font-semibold tabular-nums text-[#171717]">
                          ₹{pkg.price.toLocaleString("en-IN")}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#737373]">Included Tests</dt>
                        <dd className="font-medium tabular-nums text-[#171717]">
                          {pkg.testCount} tests
                          {pkg.parameterCount
                            ? ` (${pkg.parameterCount} params)`
                            : ""}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#737373]">Laboratory</dt>
                        <dd className="mt-0.5 text-[#171717]">
                          {checkedArea
                            ? checkedArea.partnerLabLabel
                            : pkg.labName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#737373]">Collection</dt>
                        <dd className="mt-0.5 text-[#171717]">
                          {getCollectionDisplay(pkg)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#737373]">Report Estimate</dt>
                        <dd className="mt-0.5 text-[#171717]">
                          {pkg.reportTimeframe ?? "Supplied by partner lab"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#737373]">Preparation</dt>
                        <dd className="mt-0.5 text-[#171717]">
                          {pkg.fastingInfo}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-col gap-2 border-t border-[#E8E8E8] pt-4">
                      <button
                        type="button"
                        onClick={() => onBookPackage(pkg)}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#DE2825] px-4 text-[14px] font-medium text-white"
                      >
                        Book This Package
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onViewDetails(pkg)}
                        className="min-h-10 w-full rounded-lg border border-[#E8E8E8] text-[13.5px] font-medium text-[#171717]"
                      >
                        View Full Details
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
