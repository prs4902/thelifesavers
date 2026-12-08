"use client";

import { ArrowUpDown, Search, SlidersHorizontal, X } from "lucide-react";

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "tests-desc";

export type PriceRangeOption = "all" | "under-1000" | "1000-2000" | "above-2000";

interface PackageSearchProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  sortBy: SortOption;
  onSortChange: (val: SortOption) => void;
  priceRange: PriceRangeOption;
  onPriceRangeChange: (val: PriceRangeOption) => void;
  onOpenMobileFilters: () => void;
  activeFilterCount: number;
}

export function PackageSearch({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  onOpenMobileFilters,
  activeFilterCount,
}: PackageSearchProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      {/* Search input */}
      <search className="relative flex-1 lg:max-w-md">
        <label htmlFor="discovery-search-input" className="sr-only">
          Search health packages by name or test
        </label>
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id="discovery-search-input"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search packages or tests (e.g. Diabetes, Vitamin D)..."
          className="min-h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-9 text-sm text-slate-900 shadow-xs placeholder:text-slate-500 focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-200"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search query"
            className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </search>

      {/* Desktop price range + sort + mobile drawer button */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="hidden items-center gap-2 sm:flex">
          <label
            htmlFor="price-range-select"
            className="text-xs font-semibold text-slate-600"
          >
            Price:
          </label>
          <select
            id="price-range-select"
            value={priceRange}
            onChange={(e) =>
              onPriceRangeChange(e.target.value as PriceRangeOption)
            }
            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 shadow-xs focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-200"
          >
            <option value="all">All Prices</option>
            <option value="under-1000">Under ₹1,000</option>
            <option value="1000-2000">₹1,000 – ₹2,000</option>
            <option value="above-2000">Above ₹2,000</option>
          </select>
        </div>

        <div className="flex flex-1 items-center gap-2 sm:flex-none">
          <ArrowUpDown
            className="h-4 w-4 shrink-0 text-slate-500"
            aria-hidden="true"
          />
          <label htmlFor="sort-packages-select" className="sr-only">
            Sort packages
          </label>
          <select
            id="sort-packages-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 shadow-xs focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-200 sm:w-auto"
          >
            <option value="featured">Sort: Recommended Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="tests-desc">Most Included Tests</option>
          </select>
        </div>

        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-red-200 bg-white px-3.5 text-xs font-bold text-red-700 shadow-xs transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 sm:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filters
          {activeFilterCount > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

