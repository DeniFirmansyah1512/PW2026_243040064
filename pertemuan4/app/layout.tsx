import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CinePulse — Katalog & Kurasi Film",
  description: "Kelola daftar film dan jelajahi kurasi data publik.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#FAF8F4] text-slate-800 antialiased">
        <header className="sticky top-0 z-20 border-b border-[#E5DEC9] bg-[#FAF8F4]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="h-3 w-3 rounded-full bg-[#C87D5E]" />
              <span className="text-base font-bold tracking-tight text-slate-900">
                CinePulse
              </span>
            </Link>

            <nav className="flex items-center gap-2 text-xs sm:text-sm font-medium">
              <Link
                href="/"
                className="rounded-xl px-3 py-2 text-slate-700 hover:bg-[#E7F2EC] transition"
              >
                Katalog Film
              </Link>
              <Link
                href="/katalog-publik"
                className="rounded-xl bg-[#295E47] px-3.5 py-2 text-[#FAF8F4] hover:bg-[#1E4735] transition"
              >
                API Publik
              </Link>
              <Link
                href="/inspirasi"
                className="hidden sm:inline-block rounded-xl border border-[#DDD4BF] bg-white px-3 py-2 text-slate-600 hover:bg-[#F4EFE6] transition"
              >
                Latihan Resep
              </Link>
            </nav>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}
