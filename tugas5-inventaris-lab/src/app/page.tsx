import { Suspense } from "react";
import {
  createLabItem,
  deleteLabItem,
  getLabItems,
  updateLabItem,
} from "./actions";

type PageProps = {
  searchParams: Promise<{ q?: string }>;
};

async function LabItemsSection({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolvedParams = await searchParams;
  const query = (resolvedParams.q || "").trim();
  const items = await getLabItems(query);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-sm">
          Daftar Inventaris ({items.length})
        </h2>
        {query && (
          <a href="/" className="text-xs text-blue-600 underline">
            Reset pencarian ({query})
          </a>
        )}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-gray-500">
          {query
            ? `Tidak ada barang yang cocok dengan kata kunci "${query}".`
            : "Belum ada data barang lab di database."}
        </p>
      ) : (
        items.map((item) => (
          <div key={item.id} className="border p-4 rounded space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span
                className={`px-2.5 py-0.5 rounded font-medium ${
                  item.isAvailable
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {item.isAvailable ? "Tersedia" : "Dipinjam / Perbaikan"}
              </span>
              <span className="text-gray-400">ID #{item.id}</span>
            </div>

            <form action={updateLabItem} className="space-y-2">
              <input type="hidden" name="id" value={item.id} />

              <input
                type="text"
                name="name"
                defaultValue={item.name}
                required
                className="w-full font-semibold border-b pb-1 text-sm"
              />

              <input
                type="text"
                name="location"
                defaultValue={item.location}
                required
                className="w-full text-sm border p-2 rounded"
              />

              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  name="isAvailable"
                  defaultChecked={item.isAvailable}
                />
                <span>Barang tersedia di lab</span>
              </label>

              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-1 rounded text-xs cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </form>

            <form action={deleteLabItem}>
              <input type="hidden" name="id" value={item.id} />
              <button
                type="submit"
                className="text-red-600 text-xs underline cursor-pointer"
              >
                Hapus Barang
              </button>
            </form>
          </div>
        ))
      )}
    </section>
  );
}

export default function HomePage({ searchParams }: PageProps) {
  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Inventaris Barang Lab (Next.js + Prisma + Supabase)
      </h1>

      <form action="/" method="GET" className="flex gap-2">
        <input
          type="text"
          name="q"
          placeholder="Cari nama barang atau lokasi lab..."
          className="flex-1 border p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="border px-3 py-2 rounded text-sm cursor-pointer"
        >
          Cari
        </button>
      </form>

      <form action={createLabItem} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Barang Lab</h2>

        <input
          type="text"
          name="name"
          placeholder="Nama barang (misal: Kabel LAN Cat6, Multimeter)..."
          required
          className="w-full border p-2 rounded text-sm"
        />

        <input
          type="text"
          name="location"
          defaultValue="Lab Komputer 1"
          placeholder="Lokasi penyimpanan..."
          required
          className="w-full border p-2 rounded text-sm"
        />

        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input type="checkbox" name="isAvailable" defaultChecked />
          <span>Tersedia (aktif digunakan/disimpan di lab)</span>
        </label>

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm cursor-pointer"
        >
          Simpan Barang
        </button>
      </form>

      <Suspense
        fallback={
          <p className="text-sm text-gray-500">Memuat data inventaris...</p>
        }
      >
        <LabItemsSection searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
