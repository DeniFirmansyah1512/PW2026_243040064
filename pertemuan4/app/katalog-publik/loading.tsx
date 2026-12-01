export default function LoadingKatalogPublik() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] px-5 py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="h-28 rounded-[28px] border border-[#E7E1D3] bg-white/80 animate-pulse p-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-32 rounded-[26px] border border-[#E7E1D3] bg-white/70 animate-pulse p-6"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
