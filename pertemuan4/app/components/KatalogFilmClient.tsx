"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  GENRE_OPTIONS,
  type FilmItem,
  type GenreFilm,
} from "@/app/lib/FilmStore";

const GENRE_STYLE: Record<GenreFilm, string> = {
  Drama: "bg-[#FCECE6] text-[#9E472A] border-[#F0CFC2]",
  "Sci-Fi": "bg-[#E5F1F5] text-[#265A6E] border-[#C3DFEA]",
  Animasi: "bg-[#E7F2EC] text-[#295E47] border-[#C4DFD1]",
  Dokumenter: "bg-[#F0ECFA] text-[#563F7D] border-[#D6CCEE]",
};

export default function KatalogFilmClient() {
  const [films, setFilms] = useState<FilmItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [genreFilter, setGenreFilter] = useState("Semua");
  const [keyword, setKeyword] = useState("");

  const [judul, setJudul] = useState("");
  const [sutradara, setSutradara] = useState("");
  const [tahun, setTahun] = useState("2024");
  const [genre, setGenre] = useState<GenreFilm>("Drama");
  const [rating, setRating] = useState("8.5");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState("8.5");
  const [editStatus, setEditStatus] =
    useState<FilmItem["status"]>("Selesai");

  const [notif, setNotif] = useState<{
    type: "ok" | "err";
    msg: string;
  } | null>(null);

  async function fetchFilms(qVal = keyword, gVal = genreFilter) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (qVal.trim()) params.set("q", qVal.trim());
      if (gVal !== "Semua") params.set("genre", gVal);

      const res = await fetch(`/api/film?${params.toString()}`, {
        cache: "no-store",
      });
      const json = await res.json();
      if (res.ok) {
        setFilms(json.data ?? []);
      } else {
        setNotif({ type: "err", msg: json.error || "Gagal memuat data." });
      }
    } catch {
      setNotif({ type: "err", msg: "Koneksi ke /api/film gagal." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFilms(keyword, genreFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [genreFilter]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setNotif(null);
    setSaving(true);

    try {
      const res = await fetch("/api/film", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          judul,
          sutradara,
          tahun: Number(tahun),
          genre,
          rating: Number(rating),
          status: "Rencana Nonton",
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        setNotif({ type: "err", msg: json.error || "Input tidak valid." });
        return;
      }

      setJudul("");
      setSutradara("");
      setNotif({
        type: "ok",
        msg: `"${json.data.judul}" berhasil ditambahkan.`,
      });
      await fetchFilms(keyword, genreFilter);
    } catch {
      setNotif({ type: "err", msg: "Gagal mengirim data baru." });
    } finally {
      setSaving(false);
    }
  }

  function openEdit(item: FilmItem) {
    setEditingId(item.id);
    setEditRating(String(item.rating));
    setEditStatus(item.status);
    setNotif(null);
  }

  async function handlePatch(id: string) {
    setNotif(null);
    try {
      const res = await fetch(`/api/film/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: Number(editRating),
          status: editStatus,
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        setNotif({ type: "err", msg: json.error || "Gagal update data." });
        return;
      }

      setEditingId(null);
      setNotif({
        type: "ok",
        msg: `"${json.data.judul}" berhasil diperbarui.`,
      });
      await fetchFilms(keyword, genreFilter);
    } catch {
      setNotif({ type: "err", msg: "Gagal menghubungi server PATCH." });
    }
  }

  async function handleDelete(id: string, title: string) {
    setNotif(null);
    try {
      const res = await fetch(`/api/film/${id}`, { method: "DELETE" });
      const json = await res.json();

      if (!res.ok) {
        setNotif({ type: "err", msg: json.error || "Gagal menghapus." });
        return;
      }

      setNotif({ type: "ok", msg: `"${title}" berhasil dihapus.` });
      await fetchFilms(keyword, genreFilter);
    } catch {
      setNotif({ type: "err", msg: "Gagal menghubungi server DELETE." });
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-slate-800 px-5 py-8">
      <div className="mx-auto max-w-5xl space-y-7">
        <div className="rounded-[28px] border border-[#E5DEC9] bg-gradient-to-r from-[#F4EFE6] via-[#FAF8F4] to-[#E7F2EC] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block rounded-full bg-[#E7F2EC] px-3 py-1 text-xs font-semibold text-[#295E47]">
              Tugas Pertemuan 4 • Katalog Film
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Ruang Catatan Film & Tontonan
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              Terhubung langsung ke Route Handler{" "}
              <code className="rounded bg-white/80 px-1.5 py-0.5 text-xs">
                /api/film
              </code>{" "}
              (GET, POST, PATCH, DELETE).
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-medium">
            <Link
              href="/katalog-publik"
              className="rounded-xl bg-[#295E47] px-4 py-2.5 text-[#FAF8F4] hover:bg-[#1E4735] transition"
            >
              API Publik →
            </Link>
            <Link
              href="/inspirasi"
              className="rounded-xl border border-[#DDD4BF] bg-white px-4 py-2.5 text-slate-700 hover:bg-[#F4EFE6] transition"
            >
              Inspirasi Kelas
            </Link>
          </div>
        </div>

        {notif && (
          <div
            className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
              notif.type === "ok"
                ? "border-[#BBD9C9] bg-[#E7F2EC] text-[#224C39]"
                : "border-[#EBC0B1] bg-[#FCECE6] text-[#8F3B1F]"
            }`}
          >
            {notif.msg}
          </div>
        )}

        <form
          onSubmit={handleCreate}
          className="rounded-[26px] border border-[#E7E1D3] bg-white p-6 space-y-4 shadow-2xs"
        >
          <h2 className="text-base font-semibold text-slate-900">
            Tambah Film Baru
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              type="text"
              placeholder="Judul film"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className="lg:col-span-2 rounded-xl border border-[#DDD4BF] bg-[#FAF8F4] px-3.5 py-2.5 text-sm focus:border-[#295E47] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              placeholder="Sutradara"
              value={sutradara}
              onChange={(e) => setSutradara(e.target.value)}
              className="rounded-xl border border-[#DDD4BF] bg-[#FAF8F4] px-3.5 py-2.5 text-sm focus:border-[#295E47] focus:bg-white focus:outline-none"
            />
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value as GenreFilm)}
              className="rounded-xl border border-[#DDD4BF] bg-[#FAF8F4] px-3.5 py-2.5 text-sm focus:border-[#295E47] focus:bg-white focus:outline-none"
            >
              {GENRE_OPTIONS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Tahun"
                value={tahun}
                onChange={(e) => setTahun(e.target.value)}
                className="w-1/2 rounded-xl border border-[#DDD4BF] bg-[#FAF8F4] px-3 py-2.5 text-sm focus:border-[#295E47] focus:bg-white focus:outline-none"
              />
              <input
                type="number"
                step="0.1"
                min="1"
                max="10"
                placeholder="Skor"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="w-1/2 rounded-xl border border-[#DDD4BF] bg-[#FAF8F4] px-3 py-2.5 text-sm focus:border-[#295E47] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#C87D5E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B46B4D] disabled:opacity-60 transition cursor-pointer"
            >
              {saving ? "Menyimpan..." : "+ Tambah Film"}
            </button>
          </div>
        </form>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {["Semua", ...GENRE_OPTIONS].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenreFilter(g)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                  genreFilter === g
                    ? "bg-[#295E47] text-white"
                    : "border border-[#E7E1D3] bg-white text-slate-600 hover:bg-[#F4EFE6]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchFilms(keyword, genreFilter);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              placeholder="Cari judul / sutradara..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="rounded-xl border border-[#DDD4BF] bg-white px-3.5 py-2 text-sm focus:border-[#295E47] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl border border-[#DDD4BF] bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F4EFE6] cursor-pointer"
            >
              Cari
            </button>
          </form>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((k) => (
              <div
                key={k}
                className="h-40 rounded-[26px] border border-[#E7E1D3] bg-white/70 animate-pulse p-6"
              />
            ))}
          </div>
        ) : films.length === 0 ? (
          <div className="rounded-[26px] border border-dashed border-[#D8CEB8] bg-white/70 p-10 text-center text-sm text-slate-500">
            Tidak ada film ditemukan.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {films.map((film) => {
              const isEdit = editingId === film.id;
              return (
                <div
                  key={film.id}
                  className="rounded-[26px] border border-[#E7E1D3] bg-white p-6 flex flex-col justify-between gap-4 shadow-2xs transition hover:-translate-y-0.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-3 py-0.5 text-xs font-medium ${
                          GENRE_STYLE[film.genre]
                        }`}
                      >
                        {film.genre} • {film.tahun}
                      </span>
                      <span className="text-xs font-semibold text-slate-600">
                        ★ {film.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {film.judul}
                    </h3>
                    <p className="text-sm text-slate-500">
                      Sutradara: {film.sutradara}
                    </p>
                    <span className="inline-block rounded-lg bg-[#F4EFE6] px-2.5 py-1 text-xs font-medium text-slate-700">
                      {film.status}
                    </span>
                  </div>

                  {isEdit ? (
                    <div className="rounded-2xl bg-[#FAF8F4] border border-[#E7E1D3] p-3.5 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="10"
                          value={editRating}
                          onChange={(e) => setEditRating(e.target.value)}
                          className="rounded-lg border border-[#DDD4BF] bg-white px-2.5 py-1.5 text-xs"
                        />
                        <select
                          value={editStatus}
                          onChange={(e) =>
                            setEditStatus(e.target.value as FilmItem["status"])
                          }
                          className="rounded-lg border border-[#DDD4BF] bg-white px-2.5 py-1.5 text-xs"
                        >
                          <option value="Rencana Nonton">Rencana Nonton</option>
                          <option value="Selesai">Selesai</option>
                        </select>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-lg px-3 py-1.5 text-xs text-slate-600 hover:bg-stone-200/60 cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePatch(film.id)}
                          className="rounded-lg bg-[#295E47] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          Simpan
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between pt-3 border-t border-[#F2ECE0]">
                      <button
                        type="button"
                        onClick={() => openEdit(film)}
                        className="rounded-xl border border-[#DDD4BF] px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#E7F2EC] transition cursor-pointer"
                      >
                        Edit Skor / Status
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(film.id, film.judul)}
                        className="rounded-xl border border-[#EBC0B1] px-3.5 py-1.5 text-xs font-semibold text-[#9E472A] hover:bg-[#FCECE6] transition cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
