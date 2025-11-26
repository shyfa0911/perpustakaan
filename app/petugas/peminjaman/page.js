// app/petugas/peminjaman/page.jsx
import ListPeminjaman from "../../../component/Petugas/peminjaman";
import Sidebar from "../../../component/Petugas/sidebar";

export default function PeminjamanPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 flex flex-col p-6">
        <div className="mt-6">
          <ListPeminjaman />
        </div>
      </main>
    </div>
  );
}
