"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { BookingModal } from "@/components/health-packages/BookingModal";
import type { HealthPackage } from "@/data/healthPackages";

export function PackageDetailBookingAction({ pkg }: { pkg: HealthPackage }) {
  const [openPkg, setOpenPkg] = useState<HealthPackage | null>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenPkg(pkg)}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-110"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Book via WhatsApp
      </button>

      <BookingModal
        key={openPkg?.id ?? "closed"}
        pkg={openPkg}
        initialPincode=""
        onClose={() => setOpenPkg(null)}
        variant="doctors"
      />
    </>
  );
}
