import { Suspense } from "react";
import { createNote, deleteNote, getNotes, updateNote } from "./actions";

async function NotesList() {
  const notes = await getNotes();

  return (
    <section className="space-y-3">
      <h2 className="font-semibold text-sm">
        Daftar Catatan Tersimpan ({notes.length})
      </h2>

      {notes.length === 0 ? (
        <p className="text-sm text-gray-500">
          Belum ada catatan di database.
        </p>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="border p-4 rounded space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-block text-xs font-medium px-2.5 py-0.5 rounded bg-stone-100 text-stone-700">
                {note.category}
              </span>
            </div>

            <form action={updateNote} className="space-y-2">
              <input type="hidden" name="id" value={note.id} />
              <input
                type="text"
                name="title"
                defaultValue={note.title}
                className="w-full font-semibold border-b pb-1 text-sm"
              />
              <textarea
                name="content"
                defaultValue={note.content}
                className="w-full text-sm border p-2 rounded"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-1 rounded text-xs cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </form>

            <form action={deleteNote}>
              <input type="hidden" name="id" value={note.id} />
              <button
                type="submit"
                className="text-red-600 text-xs underline cursor-pointer"
              >
                Hapus Catatan
              </button>
            </form>
          </div>
        ))
      )}
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Catatan Praktikum (Next.js + Prisma + Supabase)
      </h1>

      <form action={createNote} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Catatan Baru</h2>

        <input
          type="text"
          name="title"
          placeholder="Judul catatan..."
          required
          className="w-full border p-2 rounded text-sm"
        />

        <select
          name="category"
          defaultValue="Umum"
          className="w-full border p-2 rounded text-sm bg-white"
        >
          <option value="Kuliah">Kuliah</option>
          <option value="Pribadi">Pribadi</option>
          <option value="Umum">Umum</option>
        </select>

        <textarea
          name="content"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full border p-2 rounded text-sm"
        />

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm cursor-pointer"
        >
          Simpan Catatan
        </button>
      </form>

      <Suspense
        fallback={
          <p className="text-sm text-gray-500">Memuat catatan...</p>
        }
      >
        <NotesList />
      </Suspense>
    </main>
  );
}
