import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <div className="bg-[#FDFDFD]">
      {/* Final Charcoal Conversion Section */}
      <section
        aria-labelledby="final-cta-heading"
        className="border-t border-[#E8E8E8] bg-[#FDFDFD] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#171717] px-6 py-12 text-[#FDFDFD] sm:px-12 sm:py-16">
            <div className="max-w-[620px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[12px] font-medium text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DE2825]" />
                The Life Savers Health Packages
              </span>
              <h2
                id="final-cta-heading"
                className="mt-4 font-semibold tracking-[-0.03em] text-white"
                style={{
                  fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                  lineHeight: 1.12,
                }}
              >
                Take a step towards understanding your health.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-white/70">
                Explore available health packages and find the diagnostic
                testing options that suit your requirements.
              </p>
              <div className="mt-7">
                <a
                  href="#discover-packages"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#DE2825] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#C41E1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Browse Health Packages
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-[#E8E8E8] bg-[#FDFDFD] py-12 text-[#171717]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Image
                  src="/images/TLS_-_Logo.png"
                  alt="The Life Savers logo"
                  width={30}
                  height={30}
                  className="h-7 w-7 object-contain"
                />
                <span className="text-[15px] font-semibold tracking-[-0.02em]">
                  The Life Savers
                </span>
              </Link>
              <p className="mt-3 max-w-xs text-[13.5px] leading-[1.6] text-[#737373]">
                Healthcare technology platform helping users discover, compare,
                and book preventive health checkup packages with partner
                laboratories.
              </p>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#737373]">
                Explore
              </h3>
              <ul className="mt-3 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href="https://thelifesavers.in/about"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#discover-packages"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    Health Packages
                  </a>
                </li>
                <li>
                  <a
                    href="#discover-packages"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    Individual Tests
                  </a>
                </li>
                <li>
                  <a
                    href="https://thelifesavers.in/contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#737373]">
                Policies
              </h3>
              <ul className="mt-3 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href="https://thelifesavers.in/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://thelifesavers.in/terms-and-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    Terms and Conditions
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#737373]">
                Connect
              </h3>
              <ul className="mt-3 space-y-2.5 text-[14px]">
                <li>
                  <a
                    href="https://thelifesavers.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    thelifesavers.in
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#171717] transition-colors hover:text-[#DE2825]"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E8E8E8] pt-6 text-[12.5px] text-[#737373] sm:flex-row sm:items-center">
            <p>© 2026 The Life Savers. All rights reserved.</p>
            <p>
              Diagnostic tests are performed and reports are issued directly by
              independent partner laboratories.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
