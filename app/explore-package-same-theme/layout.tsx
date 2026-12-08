import { Fragment_Mono } from "next/font/google";

const fragmentMono = Fragment_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fragment-mono",
});

export default function ExplorePackageSameThemeLayout({
  children,
}: LayoutProps<"/explore-package-same-theme">) {
  return (
    <div
      className={`${fragmentMono.variable} min-h-screen overflow-x-clip bg-[#FFFFFF] text-[#111827]`}
    >
      {children}
    </div>
  );
}
