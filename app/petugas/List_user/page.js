import ListSiswa from "../../../component/Petugas/ListSiswa";
import Sidebar from "../../../component/Petugas/sidebar";
import { GetUsers } from "../../../lib/Action";

export default async function PageSiswa() {
  const users = await GetUsers(); // WAJIB ADA

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 flex flex-col p-6">
        <div className="mt-6 div flex-1 p-8 bg-gray-100 min-h-screen">
          <h1 className="text-2xl font-bold mb-6">Data Siswa</h1>

          <ListSiswa users={users} />
        </div>
      </main>
    </div>
  );
}
