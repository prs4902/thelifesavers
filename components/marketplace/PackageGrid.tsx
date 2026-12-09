"use client";

import { motion } from "framer-motion";
import { RotateCcw, SearchX } from "lucide-react";
import type {
  MarketplacePackage,
  PincodeServiceArea,
} from "@/data/healthPackagesMarketplace";
import { PackageCard } from "./PackageCard";

interface PackageGridProps {
  packages: MarketplacePackage[];
  comparedIds: string[];
  checkedArea: PincodeServiceArea | null;
  checkedPincode: string;
  onViewDetails: (pkg: MarketplacePackage) => void;
  onToggleCompare: (pkg: MarketplacePackage) => void;
  onBookPackage: (pkg: MarketplacePackage) => void;
  onResetAll: () => void;
}

export function PackageGrid({
  packages,
  comparedIds,
  checkedArea,
  checkedPincode,
  onViewDetails,
  onToggleCompare,
  onBookPackage,
  onResetAll,
}: PackageGridProps) {
  const compareLimitReached = comparedIds.length >= 3;

  if (packages.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#E8E8E8] bg-[#F7F7F7] px-6 py-16 text-center">
        <SearchX
          className="mx-auto h-8 w-8 text-[#737373]"
          aria-hidden="true"
        />
        <h3 className="mt-3 text-[19px] font-semibold text-[#171717]">
          No matching health packages found
        </h3>
        <p className="mx-auto mt-1.5 max-w-md text-[15px] text-[#737373]">
          Try clearing filters or searching for another biomarker such as CBC,
          HbA1c, Thyroid, or Vitamin D.
        </p>
        <button
          type="button"
          onClick={onResetAll}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#171717] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#DE2825]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {packages.map((pkg, idx) => {
        const isCompared = comparedIds.includes(pkg.id);
        const compareDisabled = !isCompared && compareLimitReached;

        return (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0.01, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.35,
              delay: Math.min((idx % 3) * 0.06, 0.18),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full"
          >
            <PackageCard
              pkg={pkg}
              isCompared={isCompared}
              compareDisabled={compareDisabled}
              checkedArea={checkedArea}
              checkedPincode={checkedPincode}
              onViewDetails={onViewDetails}
              onToggleCompare={onToggleCompare}
              onBookPackage={onBookPackage}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
