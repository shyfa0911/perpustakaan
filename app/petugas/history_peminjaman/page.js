import Sidebar from "../../../component/Petugas/sidebar";
import Header from "../../../component/Petugas/nav";
import HistoryList from "../../../component/Petugas/history";

export default function HistoryPage() {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header title="History Peminjaman" />
        <HistoryList />
      </main>
    </div>
  );
}
