"use client";

import type { MarketplaceCategory } from "@/data/healthPackagesMarketplace";

interface CategoryNavigationProps {
  categories: MarketplaceCategory[];
  selected: MarketplaceCategory;
  onSelect: (category: MarketplaceCategory) => void;
  countsByCategory: Record<string, number>;
}

export function CategoryNavigation({
  categories,
  selected,
  onSelect,
  countsByCategory,
}: CategoryNavigationProps) {
  return (
    <div
      role="group"
      aria-label="Filter packages by category"
      className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 py-1 sm:flex-wrap sm:overflow-visible"
    >
      {categories.map((category) => {
        const isActive = selected === category;
        const count = countsByCategory[category] ?? 0;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
            className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] ${
              isActive
                ? "border-[#DE2825] bg-[#DE2825] text-white"
                : "border-[#E8E8E8] bg-[#FDFDFD] text-[#171717] hover:border-[#171717]/30 hover:bg-[#F7F7F7]"
            }`}
          >
            <span>{category}</span>
            <span
              className={`tabular-nums text-[12px] ${
                isActive ? "text-white/85" : "text-[#737373]"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
