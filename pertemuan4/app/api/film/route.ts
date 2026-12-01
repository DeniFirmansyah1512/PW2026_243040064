import { NextRequest, NextResponse } from "next/server";
import {
  filmStore,
  GENRE_OPTIONS,
  type FilmItem,
  type GenreFilm,
} from "@/app/lib/FilmStore";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const genre = (searchParams.get("genre") ?? "").trim();

  const data = filmStore.filter((item) => {
    const cocokGenre = !genre || genre === "Semua" || item.genre === genre;
    const cocokCari =
      !q ||
      item.judul.toLowerCase().includes(q) ||
      item.sutradara.toLowerCase().includes(q);
    return cocokGenre && cocokCari;
  });

  return NextResponse.json({ total: data.length, data }, { status: 200 });
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Body JSON tidak valid." },
      { status: 400 },
    );
  }

  const judul = typeof body.judul === "string" ? body.judul.trim() : "";
  const sutradara =
    typeof body.sutradara === "string" ? body.sutradara.trim() : "";
  const tahun = Number(body.tahun);
  const genre = body.genre as GenreFilm;
  const rating = body.rating !== undefined ? Number(body.rating) : 8.0;
  const status =
    body.status === "Selesai" || body.status === "Rencana Nonton"
      ? body.status
      : "Rencana Nonton";

  if (judul.length < 2) {
    return NextResponse.json(
      { error: "Judul film wajib diisi minimal 2 karakter." },
      { status: 400 },
    );
  }

  if (sutradara.length < 2) {
    return NextResponse.json(
      { error: "Nama sutradara wajib diisi minimal 2 karakter." },
      { status: 400 },
    );
  }

  if (!Number.isInteger(tahun) || tahun < 1900 || tahun > 2030) {
    return NextResponse.json(
      { error: "Tahun harus bilangan bulat antara 1900–2030." },
      { status: 400 },
    );
  }

  if (!GENRE_OPTIONS.includes(genre)) {
    return NextResponse.json(
      { error: `Genre harus salah satu dari: ${GENRE_OPTIONS.join(", ")}.` },
      { status: 400 },
    );
  }

  if (Number.isNaN(rating) || rating < 1 || rating > 10) {
    return NextResponse.json(
      { error: "Rating harus antara 1 sampai 10." },
      { status: 400 },
    );
  }

  const baru: FilmItem = {
    id: `film-${Date.now()}`,
    judul,
    sutradara,
    tahun,
    genre,
    rating: Number(rating.toFixed(1)),
    status,
  };

  filmStore.unshift(baru);

  return NextResponse.json(
    { message: "Film berhasil ditambahkan.", data: baru },
    { status: 201 },
  );
}
