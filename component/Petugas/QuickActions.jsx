"use client";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";

export default function QuickActions({ onAddBook }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-6 flex items-center justify-between gap-4">
      <div className="flex gap-3">
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          <FiPlus /> Tambah Buku Baru
        </button>

        <button className="px-4 py-2 rounded-lg bg-green-50 text-green-700">
          Import CSV
        </button>
        <button className="px-4 py-2 rounded-lg bg-yellow-50 text-yellow-700">
          Export Laporan
        </button>
      </div>

      <div className="text-sm text-gray-500">
        Quick actions untuk operasi harian
      </div>

      {open && (
        <AddBookModal onClose={() => setOpen(false)} onAdd={onAddBook} />
      )}
    </div>
  );
}

function AddBookModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    stock: 1,
  });

  const submit = (e) => {
    e.preventDefault();
    const newBook = { id: Date.now(), ...form };
    onAdd(newBook);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form
        onSubmit={submit}
        className="bg-white p-6 rounded-xl w-full max-w-md"
      >
        <h4 className="text-lg font-bold mb-4">Tambah Buku Baru</h4>

        <label className="block text-sm text-gray-600">Judul</label>
        <input
          required
          value={form.title}
          onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
          className="w-full border rounded-md p-2 mb-3"
        />

        <label className="block text-sm text-gray-600">Pengarang</label>
        <input
          required
          value={form.author}
          onChange={(e) => setForm((s) => ({ ...s, author: e.target.value }))}
          className="w-full border rounded-md p-2 mb-3"
        />

        <label className="block text-sm text-gray-600">Kategori</label>
        <input
          required
          value={form.category}
          onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))}
          className="w-full border rounded-md p-2 mb-3"
        />

        <label className="block text-sm text-gray-600">Stok</label>
        <input
          type="number"
          min={1}
          value={form.stock}
          onChange={(e) =>
            setForm((s) => ({ ...s, stock: Number(e.target.value) }))
          }
          className="w-full border rounded-md p-2 mb-4"
        />

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border"
          >
            Batal
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}
