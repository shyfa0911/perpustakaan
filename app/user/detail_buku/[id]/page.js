import Image from "next/image";
import { BukuDetail } from "../../../../lib/Action";
import Link from "next/link";

export default async function DetailBuku({ params }) {
  const { id } = params;
  const buku = await BukuDetail(id);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        <Image
          src={buku.Cover}
          alt={buku.judul}
          width={192}
          height={256}
          className="rounded-xl shadow-md object-cover"
        />

        <div>
          <h1 className="text-2xl font-bold">{buku.judul}</h1>
          <p className="text-sm mt-1 italic text-gray-700">
            Kategori: {buku.kategori}
          </p>
          <h1 className="text-3xl font-extrabold text-[#0d1b2a] mb-3">
            {buku.judul}
          </h1>

          <p className="text-gray-600 text-md mb-2">
            <span className="font-semibold text-[#1b263b]">Penulis:</span>{" "}
            {buku.penulis}
          </p>

          <p className="text-gray-600 text-md mb-2">
            <span className="font-semibold text-[#1b263b]">ISBN:</span>{" "}
            {buku.isbn}
          </p>

          <p className="text-gray-600 text-md mb-2">
            <span className="font-semibold text-[#1b263b]">Penerbit:</span>{" "}
            {buku.penerbit}
          </p>

          <p className="text-gray-600 text-md mb-2">
            <span className="font-semibold text-[#1b263b]">Tahun Terbit:</span>{" "}
            {buku.tahun_terbit}
          </p>

          <p className="text-gray-600 text-md mb-2">
            <span className="font-semibold text-[#1b263b]">
              Jumlah Halaman:
            </span>{" "}
            {buku.jumlah_halaman} halaman
          </p>

          <p className="text-gray-600 text-md mb-4">
            <span className="font-semibold text-[#1b263b]">Kategori:</span>{" "}
            {buku.kategori}
          </p>

          <p className="text-gray-600 text-md mb-6">
            <span className="font-semibold text-[#1b263b]">Rak:</span>{" "}
            {buku.id_rak}
          </p>

          <p className="mt-4 text-gray-800">{buku.sinopsis}</p>

          <Link
            href={`/user/detail_peminjaman/${buku.id_books}`}
            className="inline-block mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Ajukan Peminjaman
          </Link>
        </div>
      </div>
    </div>
  );
}
