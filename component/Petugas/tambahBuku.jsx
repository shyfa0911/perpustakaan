"use client";

import { useState } from "react";
import { FiX } from "react-icons/fi";

export default function ModalTambahBuku({
  kategoriList = [],
  rakList = [],
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState({
    Cover: "",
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

  const [newKategori, setNewKategori] = useState("");
  const [kategoriBaruMode, setKategoriBaruMode] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black"
        >
          <FiX size={24} />
        </button>

        <h2 className="text-xl font-bold mb-4">Tambah Buku</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit({ ...form, newKategori });
          }}
          className="space-y-3"
        >
          <input
            name="Cover"
            placeholder="URL Cover"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          <input
            name="isbn"
            placeholder="ISBN"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          <input
            name="judul"
            placeholder="Judul"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          <input
            name="penulis"
            placeholder="Penulis"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          <textarea
            name="sinopsis"
            placeholder="Sinopsis"
            className="w-full border p-2 rounded h-24"
            onChange={handleChange}
          />

          <input
            name="penerbit"
            placeholder="Penerbit"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          <input
            name="jumlah_halaman"
            type="number"
            placeholder="Jumlah Halaman"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          <input
            name="tahun_terbit"
            type="number"
            placeholder="Tahun Terbit"
            className="w-full border p-2 rounded"
            onChange={handleChange}
          />

          {/* Dropdown kategori */}
          <div>
            <label className="font-semibold text-sm">Kategori</label>
            <div className="flex gap-2 mt-1">
              {!kategoriBaruMode ? (
                <>
                  <select
                    name="id_kategori"
                    className="border p-2 rounded w-full"
                    onChange={handleChange}
                  >
                    <option value="">-- Pilih Kategori --</option>
                    {kategoriList.map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.nama}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    className="px-3 py-2 bg-blue-500 text-white rounded"
                    onClick={() => setKategoriBaruMode(true)}
                  >
                    Baru
                  </button>
                </>
              ) : (
                <>
                  <input
                    type="text"
                    value={newKategori}
                    onChange={(e) => setNewKategori(e.target.value)}
                    placeholder="Kategori baru..."
                    className="border p-2 w-full rounded"
                  />
                  <button
                    type="button"
                    className="px-3 py-2 bg-gray-500 text-white rounded"
                    onClick={() => setKategoriBaruMode(false)}
                  >
                    X
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Dropdown rak */}
          <div>
            <label className="font-semibold text-sm">Rak</label>
            <select
              name="id_rak"
              className="border p-2 rounded w-full mt-1"
              onChange={handleChange}
            >
              <option value="">-- Pilih Rak --</option>
              {rakList.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nama_rak}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded"
          >
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
}
