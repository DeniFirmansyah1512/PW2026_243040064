"use client";

export default function ErrorKatalogPublik({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#FAF8F4] px-5 py-12">
      <div className="mx-auto max-w-xl rounded-[26px] border border-[#EBC0B1] bg-[#FCECE6] p-8 text-center space-y-4">
        <h2 className="text-lg font-bold text-[#8F3B1F]">
          Gagal memuat data API publik
        </h2>
        <p className="text-sm text-slate-700">
          {error.message || "Terjadi kesalahan saat mengambil data."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-xl bg-[#9E472A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#82381F] cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>
    </div>
  );
}
