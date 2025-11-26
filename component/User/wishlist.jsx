"use client";

import { Heart, Trash2 } from "lucide-react";

export default function WishlistPage() {
  const wishlist = [
    {
      id: 1,
      judul: "Laut Bercerita",
      penulis: "Leila S. Chudori",
      cover: "/assets/lauter.jpg",
    },
    {
      id: 2,
      judul: "Bumi",
      penulis: "Tere Liye",
      cover: "/assets/bumi.jpg",
    },
    {
      id: 3,
      judul: "The Psychology of Money",
      penulis: "Morgan Housel",
      cover: "/assets/psych-money.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-blue-50 px-6 py-10 flex justify-center">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Heart size={30} className="text-blue-700" />
          <h1 className="text-3xl font-bold text-blue-900">Wishlist Buku</h1>
        </div>

        {/* Wishlist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {wishlist.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-xl shadow-sm border border-blue-100 hover:shadow-md transition p-4 flex flex-col"
            >
              <div className="w-full h-40 bg-blue-100 rounded-lg overflow-hidden flex items-center justify-center">
                <img
                  src={book.cover}
                  alt={book.judul}
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="mt-4">
                <h2 className="text-lg font-semibold text-blue-900">
                  {book.judul}
                </h2>
                <p className="text-blue-700 text-sm mt-1">{book.penulis}</p>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <button className="text-sm text-blue-700 hover:underline">
                  Lihat Detail
                </button>

                <button className="text-red-500 hover:bg-red-100 p-2 rounded-lg transition">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
