import Link from "next/link";
import SemuaBuku from "../component/semuabuku";
import { GetKategori } from "../lib/Action";

export default async function Book() {
  const kategori = await GetKategori();

  return (
    <section className="px-4 md:px-8 py-10 text-left max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-3">Koleksi buku</h2>

      <div className="flex justify-start gap-4 flex-wrap">
        <Link
          href="/book"
          className="bg-gradient-to-b from-[#02D3F5] to-[#0467ED] text-white px-5 py-2 rounded-full"
        >
          Semua Buku
        </Link>

        {kategori.map((item) => (
          <Link
            key={item.id_kategori}
            href={`/book?kategori=${item.id_kategori}`}
            className="bg-gradient-to-b from-[#02D3F5] to-[#0467ED] text-white px-5 py-2 rounded-full"
          >
            {item.kategori}
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <SemuaBuku />
      </div>
    </section>
  );
}
