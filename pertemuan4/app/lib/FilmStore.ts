export type GenreFilm = "Drama" | "Sci-Fi" | "Animasi" | "Dokumenter";

export interface FilmItem {
  id: string;
  judul: string;
  sutradara: string;
  tahun: number;
  genre: GenreFilm;
  rating: number;
  status: "Selesai" | "Rencana Nonton";
}

export const GENRE_OPTIONS: GenreFilm[] = [
  "Drama",
  "Sci-Fi",
  "Animasi",
  "Dokumenter",
];

const globalForFilm = globalThis as unknown as {
  __pertemuan4Films?: FilmItem[];
};

const initialData: FilmItem[] = [
  {
    id: "film-1",
    judul: "Past Lives",
    sutradara: "Celine Song",
    tahun: 2023,
    genre: "Drama",
    rating: 8.8,
    status: "Selesai",
  },
  {
    id: "film-2",
    judul: "Dune: Part Two",
    sutradara: "Denis Villeneuve",
    tahun: 2024,
    genre: "Sci-Fi",
    rating: 8.7,
    status: "Selesai",
  },
  {
    id: "film-3",
    judul: "Flow",
    sutradara: "Gints Zilbalodis",
    tahun: 2024,
    genre: "Animasi",
    rating: 8.5,
    status: "Rencana Nonton",
  },
];

export const filmStore: FilmItem[] =
  globalForFilm.__pertemuan4Films ?? [...initialData];

if (!globalForFilm.__pertemuan4Films) {
  globalForFilm.__pertemuan4Films = filmStore;
}
