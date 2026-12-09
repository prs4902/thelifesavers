import {
  Building2,
  FileText,
  Home,
  ListChecks,
  MapPin,
  ReceiptIndianRupee,
  ShieldAlert,
} from "lucide-react";
import {
  MARKETPLACE_DISCLAIMER,
  MARKETPLACE_TRUST_CAPABILITIES,
} from "@/data/healthPackagesMarketplace";

const CAPABILITY_ICONS = [
  Building2,
  ListChecks,
  ReceiptIndianRupee,
  MapPin,
  Home,
  FileText,
] as const;

export function TrustSection() {
  return (
    <section
      id="trust-and-clarity"
      aria-labelledby="trust-section-heading"
      className="border-t border-[#E8E8E8] bg-[#F7F7F7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-16">
          {/* Left Intro & Platform Disclaimer */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2
              id="trust-section-heading"
              className="font-semibold tracking-[-0.03em] text-[#171717]"
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                lineHeight: 1.12,
              }}
            >
              Clear diagnostic coordination.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#737373]">
              Every package listing focuses on factual test inclusions,
              transparent pricing notes, and realistic availability before you
              commit to a booking.
            </p>

            <div className="mt-6 rounded-xl border border-[#E8E8E8] bg-[#FDFDFD] p-4 sm:p-5">
              <p className="flex items-center gap-2 text-[13.5px] font-semibold text-[#171717]">
                <ShieldAlert
                  className="h-4 w-4 shrink-0 text-[#DE2825]"
                  aria-hidden="true"
                />
                Platform Responsibility Notice
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#737373]">
                {MARKETPLACE_DISCLAIMER}
              </p>
            </div>
          </div>

          {/* Right Capabilities Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {MARKETPLACE_TRUST_CAPABILITIES.map((item, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E8E8E8] bg-[#FDFDFD] p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8E8E8] bg-[#F7F7F7] text-[#171717]">
                    <Icon className="h-4 w-4 text-[#DE2825]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.015em] text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#737373]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
