// app/petugas/buku/page.jsx
import Sidebar from "../../../component/Petugas/sidebar";
import KategoriPage from "../../../component/Petugas/kategoribuku";
import { GetBuku } from "../../../lib/Action";

export default async function BukuPage() {
  const buku = await GetBuku(); // ⬅️ ambil semua data buku
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6">
        <div className="mt-6">
          <KategoriPage data={buku} />
        </div>
      </main>
    </div>
  );
}
