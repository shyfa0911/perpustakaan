"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { tambahBuku, editBuku } from "@/lib/Action";

export default function ModalBuku({ open, onClose, buku, refresh }) {
  const [form, setForm] = useState({
    cover: "",
    isbn: "",
    judul: "",
    penulis: "",
    sinopsis: "",
    penerbit: "",
    jumlah_halaman: "",
    tahun_terbit: "",
    id_kategori: "",
    id_rak: "",
  });

  useEffect(() => {
    if (!open) return;

    if (buku) {
      setForm({
        cover: buku.cover || "",
        isbn: buku.isbn || "",
        judul: buku.judul || "",
        penulis: buku.penulis || "",
        sinopsis: buku.sinopsis || "",
        penerbit: buku.penerbit || "",
        jumlah_halaman: buku.jumlah_halaman || "",
        tahun_terbit: buku.tahun_terbit || "",
        id_kategori: buku.id_kategori || "",
        id_rak: buku.id_rak || "",
      });
    } else {
      setForm({
        cover: "",
        isbn: "",
        judul: "",
        penulis: "",
        sinopsis: "",
        penerbit: "",
        jumlah_halaman: "",
        tahun_terbit: "",
        id_kategori: "",
        id_rak: "",
      });
    }
  }, [buku, open]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (buku) {
      await editBuku({ ...form, id_books: buku.id_books });
      Swal.fire("Berhasil", "Buku berhasil diupdate", "success");
    } else {
      await tambahBuku(form);
      Swal.fire("Berhasil", "Buku berhasil ditambahkan", "success");
    }

    onClose();
    refresh();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-full max-w-4xl p-6">
        <h2 className="text-xl font-bold mb-4">
          {buku ? "Edit Buku" : "Tambah Buku"}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-6">
          {/* PREVIEW COVER */}
          <div className="col-span-1">
            <div className="w-full h-64 border rounded-lg overflow-hidden flex items-center justify-center bg-gray-100">
              {form.cover ? (
                <img
                  src={form.cover}
                  alt="Preview Cover"
                  className="object-cover w-full h-full"
                  onError={(e) => (e.target.src = "/no-image.png")}
                />
              ) : (
                <span className="text-gray-400 text-sm">Preview Cover</span>
              )}
            </div>

            <input
              type="text"
              name="cover"
              value={form.cover}
              onChange={handleChange}
              placeholder="URL Cover Buku"
              className="border p-2 rounded w-full mt-3"
            />
          </div>

          {/* FORM DETAIL */}
          <div className="col-span-2 grid grid-cols-2 gap-4">
            <input
              name="isbn"
              value={form.isbn}
              onChange={handleChange}
              placeholder="ISBN"
              className="border p-2 rounded"
            />

            <input
              name="judul"
              value={form.judul}
              onChange={handleChange}
              placeholder="Judul Buku"
              className="border p-2 rounded"
            />

            <input
              name="penulis"
              value={form.penulis}
              onChange={handleChange}
              placeholder="Penulis"
              className="border p-2 rounded"
            />

            <input
              name="penerbit"
              value={form.penerbit}
              onChange={handleChange}
              placeholder="Penerbit"
              className="border p-2 rounded"
            />

            <input
              name="jumlah_halaman"
              value={form.jumlah_halaman}
              onChange={handleChange}
              placeholder="Jumlah Halaman"
              type="number"
              className="border p-2 rounded"
            />

            <input
              name="tahun_terbit"
              value={form.tahun_terbit}
              onChange={handleChange}
              placeholder="Tahun Terbit"
              type="number"
              className="border p-2 rounded"
            />

            <input
              name="id_kategori"
              value={form.id_kategori}
              onChange={handleChange}
              placeholder="ID Kategori"
              className="border p-2 rounded"
            />

            <input
              name="id_rak"
              value={form.id_rak}
              onChange={handleChange}
              placeholder="ID Rak"
              className="border p-2 rounded"
            />

            <textarea
              name="sinopsis"
              value={form.sinopsis}
              onChange={handleChange}
              placeholder="Sinopsis Buku"
              className="border p-2 rounded col-span-2 h-24 resize-none"
            />
          </div>

          {/* BUTTON */}
          <div className="col-span-3 flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
