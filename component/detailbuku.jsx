import Link from "next/link";
import Image from "next/image";

export default function DetailBuku({ buku }) {
  return (
    <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 flex flex-col md:flex-row gap-8">
      <Image
        src={buku.Cover}
        alt={buku.judul}
        width={256}
        height={384}
        className="w-full md:w-64 h-96 object-cover rounded-2xl shadow-lg"
      />

      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{buku.judul}</h1>
        <p className="text-blue-600 font-medium mb-4">{buku.kategori}</p>

        <p className="text-gray-600 leading-relaxed">
          {buku.deskripsi || "Deskripsi buku belum tersedia."}
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            href={`/peminjaman/${buku.id_books}`}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition"
          >
            📚 Pinjam Buku
          </Link>

          <Link
            href="/book"
            className="px-6 py-3 border rounded-full text-gray-600 hover:bg-gray-100"
          >
            Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}
