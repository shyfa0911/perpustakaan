"use client";

import { useState } from "react";
import Sidebar from "../../component/Petugas/sidebar";
import Header from "../../component/Petugas/nav";
import StatsCard from "../../component/Petugas/StatsCard";
import QuickActions from "../../component/Petugas/QuickActions";
import BorrowChart from "../../component/Petugas/BorrowChart";
import CategoryStats from "../../component/Petugas/CategoryChart";
import VisitorStats from "../../component/Petugas/VisitorStats";
import RecentActivity from "../../component/Petugas/RecentActivity";

export default function Page() {
  const [books, setBooks] = useState(sampleBooks);
  const [activities, setActivities] = useState(sampleActivities);
  const [visitors, setVisitors] = useState(sampleVisitors);

  const addBook = (newBook) => {
    setBooks((s) => [newBook, ...s]);
    setActivities((a) => [
      {
        id: Date.now(),
        text: `Tambah buku '${newBook.title}'`,
        time: timeNow(),
      },
      ...a,
    ]);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6">
        <Header title="Dashboard Petugas" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <StatsCard title="Total Buku" value={books.length} />
          <StatsCard title="Dipinjam Hari Ini" value={32} />
          <StatsCard title="Kategori Terfavorit" value={"Novel"} />
          <StatsCard
            title="Pengunjung Hari Ini"
            value={visitors[todayIndex()].count}
          />
        </div>

        <QuickActions onAddBook={addBook} />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="col-span-2 bg-white p-6 rounded-xl shadow-md border">
            <h3 className="text-xl font-bold mb-4">
              Grafik Peminjaman Per Bulan
            </h3>
            <BorrowChart data={sampleMonthlyBorrow} />
          </section>

          <aside className="bg-white p-6 rounded-xl shadow-md border">
            <h3 className="text-xl font-bold mb-4">
              Statistik Kategori Buku Favorit
            </h3>
            <CategoryStats data={sampleCategoryStats} />
          </aside>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md border">
            <h3 className="text-xl font-bold mb-4">
              Jumlah Pengunjung Perpustakaan
            </h3>
            <VisitorStats data={visitors} />
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border">
            <h3 className="text-xl font-bold mb-4">Aktivitas Terbaru</h3>
            <RecentActivity data={activities} />
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-xl shadow-md border">
          <h3 className="text-xl font-bold mb-4">Daftar Buku (Terbaru)</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-gray-600">
                  <th className="py-2">Judul</th>
                  <th className="py-2">Pengarang</th>
                  <th className="py-2">Kategori</th>
                  <th className="py-2">Stok</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b) => (
                  <tr key={b.id} className="border-t">
                    <td className="py-3">{b.title}</td>
                    <td className="py-3">{b.author}</td>
                    <td className="py-3">{b.category}</td>
                    <td className="py-3">{b.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ---------------- SAMPLE HELPERS & DATA ---------------- */
function timeNow() {
  const d = new Date();
  return d.toLocaleTimeString();
}

function todayIndex() {
  const d = new Date();
  // mapping Mon->0 ... Sun->6 for sampleVisitors
  return (d.getDay() + 6) % 7;
}

const sampleBooks = [
  {
    id: 1,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Novel",
    stock: 4,
  },
  {
    id: 2,
    title: "Bumi Manusia",
    author: "Pramoedya Ananta Toer",
    category: "Sejarah",
    stock: 2,
  },
  {
    id: 3,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Pengembangan Diri",
    stock: 6,
  },
];

const sampleActivities = [
  { id: 1, text: "Rizky meminjam 'Laskar Pelangi'", time: "10:12" },
  { id: 2, text: "Salsa mengembalikan 'Bumi Manusia'", time: "09:50" },
  { id: 3, text: "Dewi meminjam 'Atomic Habits'", time: "08:30" },
];

const sampleMonthlyBorrow = [
  { month: "Jan", count: 120 },
  { month: "Feb", count: 98 },
  { month: "Mar", count: 140 },
  { month: "Apr", count: 180 },
  { month: "May", count: 160 },
  { month: "Jun", count: 190 },
  { month: "Jul", count: 200 },
  { month: "Aug", count: 220 },
  { month: "Sep", count: 180 },
  { month: "Oct", count: 150 },
  { month: "Nov", count: 170 },
  { month: "Dec", count: 210 },
];

const sampleCategoryStats = [
  { name: "Novel", value: 520 },
  { name: "Sejarah", value: 320 },
  { name: "Agama", value: 180 },
  { name: "Sains", value: 120 },
  { name: "Pengembangan Diri", value: 270 },
];

const sampleVisitors = [
  { day: "Mon", count: 80 },
  { day: "Tue", count: 60 },
  { day: "Wed", count: 90 },
  { day: "Thu", count: 75 },
  { day: "Fri", count: 120 },
  { day: "Sat", count: 200 },
  { day: "Sun", count: 50 },
];
