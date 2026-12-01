import Link from "next/link";

interface ExternalItem {
  id: number;
  title: string;
  description: string;
  category: string;
  rating: number;
}

export default async function KatalogPublikPage() {
  const res = await fetch("https://dummyjson.com/products?limit=6", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data dari API publik.");
  }

  const json: { products: ExternalItem[] } = await res.json();

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-slate-800 px-5 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="rounded-[28px] border border-[#E7E1D3] bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="rounded-full bg-[#E5F1F5] px-3 py-1 text-xs font-semibold text-[#265A6E]">
              Server Component • API Publik
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Kurasi Katalog Eksternal
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Diambil secara <code className="text-xs">async/await</code> dari{" "}
              <code className="text-xs">dummyjson.com/products</code>.
            </p>
          </div>
          <Link
            href="/film"
            className="rounded-xl bg-[#295E47] px-4 py-2.5 text-xs font-semibold text-[#FAF8F4] hover:bg-[#1E4735] transition self-start sm:self-auto"
          >
            ← Kembali ke Katalog Film
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {json.products.map((item) => (
            <div
              key={item.id}
              className="rounded-[26px] border border-[#E7E1D3] bg-white p-6 space-y-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-[#E7F2EC] px-2.5 py-0.5 font-medium text-[#295E47]">
                  {item.category}
                </span>
                <span className="font-semibold text-slate-600">
                  ★ {item.rating}
                </span>
              </div>
              <h2 className="text-base font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
