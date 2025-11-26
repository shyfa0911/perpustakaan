import { GetBukuById } from "../lib/Action";

export default async function PeminjamanPage({ params }) {
  const { id } = params;
  const buku = await GetBukuById(id);

  return (
    <section className="min-h-screen flex justify-center items-center bg-gray-50 px-5">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Form Peminjaman Buku
        </h2>

        <div className="flex gap-4 items-center mb-6">
          <img
            src={buku.Cover}
            className="w-24 h-32 object-cover rounded-xl shadow"
          />
          <div>
            <h3 className="font-semibold text-lg">{buku.judul}</h3>
            <p className="text-gray-500 text-sm">{buku.kategori}</p>
          </div>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Tanggal Pinjam</label>
            <input type="date" className="w-full p-3 border rounded-xl" />
          </div>

          <div>
            <label className="block text-sm mb-1">Tanggal Pengembalian</label>
            <input type="date" className="w-full p-3 border rounded-xl" />
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition">
            Ajukan Peminjaman
          </button>
        </form>
      </div>
    </section>
  );
}
