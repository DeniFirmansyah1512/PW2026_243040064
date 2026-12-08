import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catatan Praktikum",
  description: "CRUD Next.js + Prisma + Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
