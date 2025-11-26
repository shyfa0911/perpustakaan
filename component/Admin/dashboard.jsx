"use client";
import { useState } from "react";
import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { StatCard } from "@/components/admin/StatCard";
import { BookTable } from "@/components/admin/BookTable";
import { FiBook, FiUsers, FiClipboard, FiBarChart2 } from "react-icons/fi";

export default function DashboardAdmin() {
  const [menu, setMenu] = useState("dashboard");

  const stats = [
    { title: "Total Buku", value: 1280, icon: <FiBook size={28} /> },
    { title: "Total Siswa", value: 540, icon: <FiUsers size={28} /> },
    { title: "Peminjaman Aktif", value: 76, icon: <FiClipboard size={28} /> },
    {
      title: "Denda Terkumpul",
      value: "Rp 1.250.000",
      icon: <FiBarChart2 size={28} />,
    },
  ];

  return (
    <div className="min-h-screen flex bg-[#e9f2ff]">
      <Sidebar onChange={setMenu} />

      <main className="flex-1 p-6 space-y-6">
        <Navbar />

        {menu === "dashboard" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((item, i) => (
                <StatCard key={i} {...item} />
              ))}
            </div>

            <BookTable />
          </>
        )}

        {menu === "buku" && <div>Manajemen Buku (Coming Soon)</div>}
        {menu === "anggota" && <div>Data Anggota (Coming Soon)</div>}
        {menu === "peminjaman" && <div>Data Peminjaman (Coming Soon)</div>}
        {menu === "laporan" && <div>Laporan Perpustakaan (Coming Soon)</div>}
      </main>
    </div>
  );
}
