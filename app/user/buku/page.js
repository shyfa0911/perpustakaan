import { GetBuku } from "../../../lib/Action";
import CardBuku from "../../../component/semuabuku";

export default async function BookPage() {
  const books = await GetBuku("all");

  return (
    <section className="px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Koleksi Buku</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
        {books.map((buku) => (
          <CardBuku
            key={buku.id_books}
            href={"/detail_buku/${id_books}"}
            buku={buku}
          />
        ))}
      </div>
    </section>
  );
}
