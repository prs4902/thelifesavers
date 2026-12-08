import { Fragment_Mono } from "next/font/google";

const fragmentMono = Fragment_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fragment-mono",
});

export default function PackagesLayout({
  children,
}: LayoutProps<"/packages">) {
  return (
    <div
      className={`${fragmentMono.variable} min-h-screen overflow-x-clip bg-[#FDFCFC] text-[#192324]`}
    >
      {children}
    </div>
  );
}

