import { ChevronDown } from "lucide-react";
import { MARKETPLACE_FAQS } from "@/data/healthPackagesMarketplace";

export function FAQ() {
  return (
    <section
      id="faqs"
      aria-labelledby="marketplace-faq-heading"
      className="border-t border-[#E8E8E8] bg-[#FDFDFD] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[860px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="marketplace-faq-heading"
            className="font-semibold tracking-[-0.03em] text-[#171717]"
            style={{
              fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
              lineHeight: 1.12,
            }}
          >
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[15.5px] leading-[1.6] text-[#737373]">
            Key details on checkup inclusions, fasting preparation, pincode
            availability, and report delivery.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#E8E8E8] border-y border-[#E8E8E8]">
          {MARKETPLACE_FAQS.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="brand-disclosure group"
            >
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-5 text-left text-[16px] font-medium text-[#171717] select-none transition-colors hover:text-[#DE2825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] sm:text-[17px]">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 -rotate-90 text-[#737373] transition-transform duration-200 group-open:rotate-0 group-open:text-[#DE2825]"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-5 pr-6 text-[15px] leading-[1.65] text-[#737373]">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
