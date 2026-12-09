import { CalendarCheck, GitCompareArrows, Search } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Explore",
    description:
      "Discover health packages and individual diagnostic tests.",
    Icon: Search,
  },
  {
    number: "02",
    title: "Compare",
    description:
      "Understand inclusions, prices, laboratories, and availability.",
    Icon: GitCompareArrows,
  },
  {
    number: "03",
    title: "Book",
    description:
      "Select your preferred available package and follow the booking process.",
    Icon: CalendarCheck,
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-t border-[#E8E8E8] bg-[#FDFDFD] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[600px]">
          <h2
            id="how-it-works-heading"
            className="font-semibold tracking-[-0.03em] text-[#171717]"
            style={{
              fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
              lineHeight: 1.12,
            }}
          >
            How it works
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-[#737373]">
            Three straightforward steps from comparing diagnostic inclusions to
            scheduling your test.
          </p>
        </div>

        <ol className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {/* Thin desktop connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-6 hidden h-px bg-[#E8E8E8] md:block"
          />

          {STEPS.map((step) => {
            const Icon = step.Icon;
            return (
              <li
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-[#E8E8E8] bg-[#FDFDFD] p-6 transition-colors hover:border-[#171717]/20"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#E8E8E8] bg-[#F7F7F7] text-[#171717]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className="text-[13px] font-semibold tracking-[0.06em] text-[#DE2825] tabular-nums"
                    style={{
                      fontFamily: "var(--font-geist-mono), monospace",
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.02em] text-[#171717]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#737373]">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
