import Link from "next/link";
import { GetBuku } from "../lib/Action";
import { Star, Stars } from "lucide-react";

export default async function SemuaBuku({ kategori = "all" }) {
  const books = await GetBuku(kategori);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 justify-items-center">
        {books.map((buku) => (
          <Link
            key={buku.id_books}
            href={`/user/detail_buku/${buku.id_books}`}
            className="relative group w-44 sm:w-52 h-72 rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100/60 to-blue-300/40 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
          >
            <img
              src={buku.Cover}
              alt={buku.judul}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/90 via-[#0d1b2a]/20 to-transparent" />

            <span className="absolute top-3 left-3 bg-white/80 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full shadow">
              {buku.kategori}
            </span>

            <div className="absolute bottom-0 left-e0 right-0 p-4 text-white">
              <h3 className="font-bold text-sm sm:text-base leading-tight">
                <Stars />
                {buku.judul.length > 25
                  ? buku.judul.slice(0, 25) + "..."
                  : buku.judul}
              </h3>
              <p className="text-xs mt-1 italic opacity-90">
                {buku.sinopsis.length > 25
                  ? buku.sinopsis.slice(0, 50) + "..."
                  : buku.sinopsis}
              </p>
              <div className="flex items-center justify-end gap-1 mt-2">
                <h3 className="font-bold text-sm sm:text-base">4.5</h3>
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
