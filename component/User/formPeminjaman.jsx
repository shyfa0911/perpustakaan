"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PeminjamanUser } from "../../lib/Action";

export default function FormPeminjaman({ buku, user }) {
  const [tanggal, setTanggal] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const result = await PeminjamanUser(formData);

    if (result?.success) {
      alert("Berhasil meminjam buku!");

      // ⏳ Tunggu 2 detik lalu redirect
      setTimeout(() => {
        router.push("/user");
      }, 2000);
    } else {
      alert("Gagal meminjam buku!");
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1D39] p-10 text-white flex justify-center">
      <div className="w-full max-w-2xl bg-[#112a4d] p-8 rounded-xl shadow-lg border border-blue-700/30">
        <h1 className="text-3xl font-bold text-blue-300 mb-6 text-center">
          Form Pengajuan Peminjaman
        </h1>

        {/* Detail Buku */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold">{buku.judul}</h2>
          <p className="text-gray-300">{buku.penulis}</p>

          <img
            src={buku.Cover}
            alt={buku.judul}
            className="w-full h-64 object-cover rounded-lg mt-4 shadow"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Hidden IDs */}
          <input type="hidden" name="id_user" value={user.id_user} />
          <input type="hidden" name="id_books" value={buku.id_books} />

          <div>
            <label className="text-sm text-gray-300">Nama Peminjam</label>
            <input
              type="text"
              value={user.username}
              disabled
              className="w-full mt-1 p-3 rounded-lg bg-[#0B1D39] border border-blue-500"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">
              Tanggal Pengembalian
            </label>
            <input
              type="date"
              required
              name="tgl_pengembalian"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg bg-[#0B1D39] border border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 transition p-3 rounded-lg font-semibold"
          >
            Pinjam Buku
          </button>
        </form>
      </div>
    </div>
  );
}
