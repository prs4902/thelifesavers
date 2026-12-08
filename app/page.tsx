import Link from "next/link";
import About from "@/app/about/about";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-extrabold text-slate-950">hello</h1>
      <About />
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/packages"
          className="inline-flex min-h-11 items-center rounded-full bg-[#1F212F] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
        >
          Explore Packages (New Page)
        </Link>
        <Link
          href="/explore-package-same-theme"
          className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Explore Package same theme
        </Link>
      </div>
    </main>
  );
}
