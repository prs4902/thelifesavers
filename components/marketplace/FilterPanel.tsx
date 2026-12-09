"use client";

import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { MarketplaceCategory } from "@/data/healthPackagesMarketplace";
import { SearchBar } from "./SearchBar";

export type MarketplacePriceRange =
  | "all"
  | "under-1000"
  | "1000-2000"
  | "above-2000";

export type MarketplaceTestCountRange = "all" | "1-5" | "6-8" | "9-plus";

export type MarketplaceSortOption =
  | "recommended"
  | "price-asc"
  | "price-desc"
  | "tests-desc";

interface FilterPanelProps {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  categories: MarketplaceCategory[];
  selectedCategory: MarketplaceCategory;
  onSelectCategory: (c: MarketplaceCategory) => void;
  priceRange: MarketplacePriceRange;
  onPriceRangeChange: (v: MarketplacePriceRange) => void;
  testCountRange: MarketplaceTestCountRange;
  onTestCountRangeChange: (v: MarketplaceTestCountRange) => void;
  onlyHomeCollection: boolean;
  onToggleHomeCollection: (v: boolean) => void;
  sortBy: MarketplaceSortOption;
  onSortChange: (v: MarketplaceSortOption) => void;
  totalMatching: number;
  hasActiveFilters: boolean;
  onResetAll: () => void;
}

export function FilterPanel({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onSelectCategory,
  priceRange,
  onPriceRangeChange,
  testCountRange,
  onTestCountRangeChange,
  onlyHomeCollection,
  onToggleHomeCollection,
  sortBy,
  onSortChange,
  totalMatching,
  hasActiveFilters,
  onResetAll,
}: FilterPanelProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) dialog.showModal();
    else if (!drawerOpen && dialog.open) dialog.close();
  }, [drawerOpen]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    const onClose = () => setDrawerOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const activeFilterCount =
    (priceRange !== "all" ? 1 : 0) +
    (testCountRange !== "all" ? 1 : 0) +
    (onlyHomeCollection ? 1 : 0) +
    (selectedCategory !== "All Packages" ? 1 : 0);

  return (
    <div className="rounded-xl border border-[#E8E8E8] bg-[#F7F7F7] p-3.5 sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Search Input */}
        <div className="flex-1 lg:max-w-sm">
          <SearchBar value={searchQuery} onChange={onSearchChange} />
        </div>

        {/* Desktop Horizontal Discovery Controls */}
        <div className="hidden flex-1 flex-wrap items-center justify-end gap-2.5 lg:flex">
          <select
            aria-label="Filter by price range"
            value={priceRange}
            onChange={(e) =>
              onPriceRangeChange(e.target.value as MarketplacePriceRange)
            }
            className="min-h-11 rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[13.5px] font-medium text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="all">All Prices</option>
            <option value="under-1000">Under ₹1,000</option>
            <option value="1000-2000">₹1,000 – ₹2,000</option>
            <option value="above-2000">Above ₹2,000</option>
          </select>

          <select
            aria-label="Filter by number of included tests"
            value={testCountRange}
            onChange={(e) =>
              onTestCountRangeChange(
                e.target.value as MarketplaceTestCountRange
              )
            }
            className="min-h-11 rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[13.5px] font-medium text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="all">Any Test Count</option>
            <option value="1-5">1–5 Tests</option>
            <option value="6-8">6–8 Tests</option>
            <option value="9-plus">9+ Tests</option>
          </select>

          <select
            aria-label="Filter by package category"
            value={selectedCategory}
            onChange={(e) =>
              onSelectCategory(e.target.value as MarketplaceCategory)
            }
            className="min-h-11 max-w-[200px] rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[13.5px] font-medium text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[13.5px] font-medium text-[#171717] transition-colors hover:border-[#171717]/25">
            <input
              type="checkbox"
              checked={onlyHomeCollection}
              onChange={(e) => onToggleHomeCollection(e.target.checked)}
              className="h-4 w-4 accent-[#DE2825]"
            />
            <span>Home collection</span>
          </label>

          <select
            aria-label="Sort health packages"
            value={sortBy}
            onChange={(e) =>
              onSortChange(e.target.value as MarketplaceSortOption)
            }
            className="min-h-11 rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[13.5px] font-medium text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="tests-desc">Included Tests</option>
          </select>
        </div>

        {/* Mobile / Tablet Filter Sheet Trigger & Sort */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-4 text-[14px] font-medium text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#DE2825] px-1.5 text-[11px] font-semibold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          <select
            aria-label="Sort health packages"
            value={sortBy}
            onChange={(e) =>
              onSortChange(e.target.value as MarketplaceSortOption)
            }
            className="min-h-11 flex-1 rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[14px] font-medium text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="tests-desc">Included Tests</option>
          </select>
        </div>
      </div>

      {/* Status & Reset Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E8E8] pt-3 text-[13px] text-[#737373]">
        <span aria-live="polite" className="tabular-nums">
          Showing <strong className="font-semibold text-[#171717]">{totalMatching}</strong>{" "}
          {totalMatching === 1 ? "option" : "options"}
          {selectedCategory !== "All Packages" ? ` in ${selectedCategory}` : ""}
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-md px-2.5 text-[13px] font-medium text-[#DE2825] transition-colors hover:bg-[#FEF4F4]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>

      {/* Mobile Filter Bottom Sheet */}
      <dialog
        ref={drawerRef}
        aria-labelledby="mobile-filter-sheet-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-0 mt-auto max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-2xl border-t border-[#E8E8E8] bg-[#FDFDFD] p-5 text-[#171717] shadow-2xl lg:hidden"
      >
        <div className="flex items-center justify-between border-b border-[#E8E8E8] pb-3.5">
          <h2 id="mobile-filter-sheet-title" className="text-[17px] font-semibold">
            Filter Health Packages
          </h2>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close filter drawer"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] text-[#171717]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          <div>
            <label
              htmlFor="mobile-category-select"
              className="block text-[13px] font-semibold text-[#171717]"
            >
              Category
            </label>
            <select
              id="mobile-category-select"
              value={selectedCategory}
              onChange={(e) =>
                onSelectCategory(e.target.value as MarketplaceCategory)
              }
              className="mt-2 min-h-11 w-full rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-3 text-[14px] text-[#171717]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-[13px] font-semibold text-[#171717]">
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
                  className={`min-h-11 rounded-lg border px-3 text-[13px] font-medium transition-colors ${
                    priceRange === opt.id
                      ? "border-[#DE2825] bg-[#FEF4F4] text-[#DE2825]"
                      : "border-[#E8E8E8] bg-[#FDFDFD] text-[#171717]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[13px] font-semibold text-[#171717]">
              Included Tests
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(
                [
                  { id: "all", label: "Any Count" },
                  { id: "1-5", label: "1–5 Tests" },
                  { id: "6-8", label: "6–8 Tests" },
                  { id: "9-plus", label: "9+ Tests" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onTestCountRangeChange(opt.id)}
                  className={`min-h-11 rounded-lg border px-3 text-[13px] font-medium transition-colors ${
                    testCountRange === opt.id
                      ? "border-[#DE2825] bg-[#FEF4F4] text-[#DE2825]"
                      : "border-[#E8E8E8] bg-[#FDFDFD] text-[#171717]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex min-h-11 cursor-pointer items-center justify-between rounded-lg border border-[#E8E8E8] bg-[#F7F7F7] px-3.5 text-[14px] font-medium text-[#171717]">
            <span>Home sample collection available</span>
            <input
              type="checkbox"
              checked={onlyHomeCollection}
              onChange={(e) => onToggleHomeCollection(e.target.checked)}
              className="h-4 w-4 accent-[#DE2825]"
            />
          </label>
        </div>

        <div className="mt-6 flex gap-2.5">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetAll}
              className="min-h-11 rounded-lg border border-[#E8E8E8] px-4 text-[14px] font-medium text-[#171717]"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="min-h-11 flex-1 rounded-lg bg-[#DE2825] px-4 text-[14px] font-medium text-white"
          >
            Show {totalMatching} Results
          </button>
        </div>
      </dialog>
    </div>
  );
}
