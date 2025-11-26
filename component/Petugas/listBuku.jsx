"use client";

import Link from "next/link";
import { FiEdit, FiTrash } from "react-icons/fi";
import Swal from "sweetalert2";
import { useState } from "react";
import { hapusBuku } from "@/lib/Action";
import ModalBuku from "./modalBuku";
import { Star } from "lucide-react";

export default function CardBuku({ data = [] }) {
  const booksData = data;

  const [open, setOpen] = useState(false);
  const [selectedBuku, setSelectedBuku] = useState(null);

  const refresh = () => window.location.reload();

  const handleDelete = (id) => {
    Swal.fire({
      title: "Yakin hapus buku ini?",
      text: "Data tidak bisa dikembalikan!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Hapus",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await hapusBuku(id);
        Swal.fire("Berhasil", "Buku berhasil dihapus", "success");
        refresh();
      }
    });
  };

  return (
    <>
      <ModalBuku
        open={open}
        buku={selectedBuku}
        onClose={() => {
          setOpen(false);
          setSelectedBuku(null);
        }}
        refresh={refresh}
      />

      <div className="py-10 px-5">
        {/* Tombol tambah */}
        <button
          type="button"
          onClick={() => {
            setSelectedBuku(null);
            setOpen(true);
          }}
          className="mb-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow"
        >
          + Tambah Buku
        </button>

        {/* List Buku */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
          {booksData?.map((buku) => (
            <Link
              key={buku?.id_books}
              href={`/petugas/detailBuku?id=${buku?.id_books}`}
              className="relative group w-44 sm:w-52 h-72 rounded-3xl overflow-hidden 
              bg-gradient-to-br from-blue-100/60 to-blue-300/40 
              backdrop-blur-xl shadow-xl hover:shadow-2xl 
              transition-all duration-500 hover:-translate-y-3"
            >
              {/* Cover */}
              <img
                src={buku?.Cover || "/img/default-book.png"}
                alt={buku?.judul || "Buku"}
                className="absolute inset-0 w-full h-full object-cover 
                group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/90 via-[#0d1b2a]/20 to-transparent" />

              {/* ⭐ Kategori + Edit Delete */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="bg-white/80 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {buku?.kategori || "Tanpa kategori"}
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    className="bg-yellow-400/80 hover:bg-yellow-500 text-black p-1 rounded"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedBuku(buku);
                      setOpen(true);
                    }}
                  >
                    <FiEdit className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    className="bg-red-500/80 hover:bg-red-600 text-white p-1 rounded"
                    onClick={(e) => {
                      e.preventDefault();
                      handleDelete(buku?.id_books);
                    }}
                  >
                    <FiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* ⭐ Judul + Sinopsis + Rating */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="font-bold text-sm sm:text-base leading-tight">
                  {buku?.judul
                    ? buku.judul.length > 25
                      ? buku.judul.slice(0, 25) + "..."
                      : buku.judul
                    : "Judul tidak tersedia"}
                </h3>

                <p className="text-xs mt-1 italic opacity-90">
                  {buku?.sinopsis
                    ? buku.sinopsis.length > 50
                      ? buku.sinopsis.slice(0, 50) + "..."
                      : buku.sinopsis
                    : "Sinopsis tidak tersedia"}
                </p>

                {/* Rating ala contoh */}
                <div className="flex items-center justify-end gap-1 mt-2">
                  <h3 className="font-bold text-sm sm:text-base">4.5</h3>
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
