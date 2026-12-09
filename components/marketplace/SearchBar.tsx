"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (next: string) => void;
  id?: string;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  id = "marketplace-package-search",
  placeholder = "Search by package name or test (e.g. CBC, Thyroid, HbA1c)...",
}: SearchBarProps) {
  return (
    <search className="relative w-full">
      <label htmlFor={id} className="sr-only">
        Search health packages or included tests
      </label>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-11 w-full rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] pl-10 pr-10 text-[15px] text-[#171717] placeholder:text-[#737373] transition-colors focus:border-[#171717] focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search query"
          className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-[#737373] transition-colors hover:bg-[#F7F7F7] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#DE2825]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </search>
  );
}
