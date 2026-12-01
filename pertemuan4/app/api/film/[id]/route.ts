import { NextRequest, NextResponse } from "next/server";
import { filmStore, GENRE_OPTIONS, type GenreFilm } from "@/app/lib/FilmStore";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const item = filmStore.find((f) => f.id === id);

  if (!item) {
    return NextResponse.json(
      { error: `Film dengan ID "${id}" tidak ditemukan.` },
      { status: 404 },
    );
  }

  return NextResponse.json({ data: item }, { status: 200 });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const idx = filmStore.findIndex((f) => f.id === id);

  if (idx === -1) {
    return NextResponse.json(
      { error: `Film dengan ID "${id}" tidak ditemukan.` },
      { status: 404 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Body JSON tidak valid." },
      { status: 400 },
    );
  }

  const lama = filmStore[idx];
  const nextRating =
    body.rating !== undefined ? Number(body.rating) : lama.rating;
  const nextStatus = body.status !== undefined ? body.status : lama.status;
  const nextGenre =
    body.genre !== undefined ? (body.genre as GenreFilm) : lama.genre;
  const nextJudul =
    body.judul !== undefined
      ? typeof body.judul === "string"
        ? body.judul.trim()
        : ""
      : lama.judul;

  if (nextJudul.length < 2) {
    return NextResponse.json(
      { error: "Judul film minimal 2 karakter." },
      { status: 400 },
    );
  }

  if (Number.isNaN(nextRating) || nextRating < 1 || nextRating > 10) {
    return NextResponse.json(
      { error: "Rating harus di antara 1 sampai 10." },
      { status: 400 },
    );
  }

  if (!GENRE_OPTIONS.includes(nextGenre)) {
    return NextResponse.json({ error: "Genre tidak valid." }, { status: 400 });
  }

  if (nextStatus !== "Selesai" && nextStatus !== "Rencana Nonton") {
    return NextResponse.json(
      { error: 'Status harus "Selesai" atau "Rencana Nonton".' },
      { status: 400 },
    );
  }

  const updated = {
    ...lama,
    judul: nextJudul,
    rating: Number(nextRating.toFixed(1)),
    status: nextStatus,
    genre: nextGenre,
  };

  filmStore[idx] = updated;

  return NextResponse.json(
    { message: "Data film diperbarui.", data: updated },
    { status: 200 },
  );
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const idx = filmStore.findIndex((f) => f.id === id);

  if (idx === -1) {
    return NextResponse.json(
      { error: `Film dengan ID "${id}" tidak ditemukan.` },
      { status: 404 },
    );
  }

  const [dihapus] = filmStore.splice(idx, 1);

  return NextResponse.json(
    { message: "Film berhasil dihapus.", data: dihapus },
    { status: 200 },
  );
}
