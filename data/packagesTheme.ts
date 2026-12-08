export type PackagesThemeVariant = "coframe" | "doctors";

export interface PackagesThemeConfig {
  variant: PackagesThemeVariant;
  isDoctors: boolean;
  lightPageBg: string;
  lightText: string;
  heroBg: string;
  heroRadial: string;
  heroDotRgb: string;
  heroGradientText: string;
  heroPinColor: string;
  heroSubmitBg: string;
  heroValidText: string;
  bannerBg: string;
  funnelBg: string;
  funnelPixelRgb: string;
  funnelPixelDefault: string;
  funnelPixelFocus: string;
  funnelAccent: string;
  funnelSecondaryAccent: string;
  compareBg: string;
  compareStickyBg: string;
  compareAltStickyBg: string;
  compareFeaturedHeaderBg: string;
  compareFeaturedCellBg: string;
  compareAccentText: string;
  compareBookBtnClass: string;
  ctaCardBg: string;
  ctaRadial: string;
  footerBg: string;
  footerDotRgb: string;
  showcaseTintSurfaces: readonly string[];
}

export const PACKAGES_THEMES: Record<
  PackagesThemeVariant,
  PackagesThemeConfig
> = {
  coframe: {
    variant: "coframe",
    isDoctors: false,
    lightPageBg: "#FDFCFC",
    lightText: "#192324",
    heroBg: "#090B15",
    heroRadial:
      "radial-gradient(ellipse 75% 60% at 50% 28%, rgba(116, 129, 64, 0.24) 0%, rgba(69, 130, 126, 0.16) 40%, rgba(9, 11, 21, 0.96) 80%)",
    heroDotRgb: "230, 244, 234",
    heroGradientText: "from-[#E6F4EA] via-[#C6DA7E] to-[#8BC6C1]",
    heroPinColor: "#45827E",
    heroSubmitBg: "bg-[#1F212F] hover:bg-[#353742]",
    heroValidText: "text-[#C6DA7E]",
    bannerBg: "#1E2024",
    funnelBg: "#1F2326",
    funnelPixelRgb: "230, 244, 234",
    funnelPixelDefault: "#F1F3EE",
    funnelPixelFocus: "#E6F4EA",
    funnelAccent: "#E6F4EA",
    funnelSecondaryAccent: "#C6DA7E",
    compareBg: "#1E2024",
    compareStickyBg: "#23262B",
    compareAltStickyBg: "#1E2024",
    compareFeaturedHeaderBg:
      "bg-[linear-gradient(180deg,rgba(136,150,79,0.22)_0%,rgba(69,130,126,0.12)_100%)]",
    compareFeaturedCellBg: "bg-[#88964F]/[0.08]",
    compareAccentText: "text-[#C6DA7E]",
    compareBookBtnClass: "bg-white text-[#1F212F] hover:bg-[#E6F4EA]",
    ctaCardBg: "#1E2024",
    ctaRadial:
      "radial-gradient(circle at 85% 25%, rgba(136,150,79,0.28), transparent 52%), radial-gradient(circle at 20% 90%, rgba(69,130,126,0.22), transparent 55%)",
    footerBg: "#1E2024",
    footerDotRgb: "230, 244, 234",
    showcaseTintSurfaces: [
      "rgb(222, 223, 217)",
      "rgb(221, 228, 229)",
      "rgb(235, 231, 225)",
      "rgb(224, 224, 230)",
    ],
  },
  doctors: {
    variant: "doctors",
    isDoctors: true,
    lightPageBg: "#FFFFFF",
    lightText: "#111827",
    heroBg: "#14090B",
    heroRadial:
      "radial-gradient(ellipse 78% 62% at 50% 26%, rgba(220, 38, 38, 0.34) 0%, rgba(185, 28, 28, 0.16) 44%, rgba(20, 9, 11, 0.98) 84%)",
    heroDotRgb: "254, 202, 202",
    heroGradientText: "from-[#FFFFFF] via-[#FECACA] to-[#F87171]",
    heroPinColor: "#DC2626",
    heroSubmitBg:
      "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] hover:brightness-110",
    heroValidText: "text-[#FECACA]",
    bannerBg: "#DC2626",
    funnelBg: "#160B0D",
    funnelPixelRgb: "254, 202, 202",
    funnelPixelDefault: "#FEE2E2",
    funnelPixelFocus: "#FFFFFF",
    funnelAccent: "#FFFFFF",
    funnelSecondaryAccent: "#FCA5A5",
    compareBg: "#13090B",
    compareStickyBg: "#1C0E11",
    compareAltStickyBg: "#13090B",
    compareFeaturedHeaderBg:
      "bg-[linear-gradient(180deg,rgba(220,38,38,0.28)_0%,rgba(255,255,255,0.06)_100%)]",
    compareFeaturedCellBg: "bg-red-600/[0.09]",
    compareAccentText: "text-[#FCA5A5]",
    compareBookBtnClass:
      "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] text-white hover:brightness-110",
    ctaCardBg: "#13090B",
    ctaRadial:
      "radial-gradient(circle at 85% 25%, rgba(220,38,38,0.34), transparent 54%), radial-gradient(circle at 20% 90%, rgba(255,255,255,0.08), transparent 55%)",
    footerBg: "#13090B",
    footerDotRgb: "254, 202, 202",
    showcaseTintSurfaces: [
      "#FEE2E2",
      "#FEF2F2",
      "#FFF1F2",
      "#F8FAFC",
    ],
  },
};

export function getPackagesTheme(
  variant: PackagesThemeVariant = "coframe"
): PackagesThemeConfig {
  return PACKAGES_THEMES[variant];
}
