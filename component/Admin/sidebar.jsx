"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Sidebar({ onChange }) {
  const [active, setActive] = useState("dashboard");

  const menus = [
    { key: "dashboard", label: "Dashboard" },
    { key: "buku", label: "Manajemen Buku" },
    { key: "anggota", label: "Data Anggota" },
    { key: "peminjaman", label: "Peminjaman" },
    { key: "laporan", label: "Laporan" },
  ];

  return (
    <aside className="w-64 bg-white shadow-xl p-4 rounded-tr-2xl rounded-br-2xl">
      <h2 className="text-xl font-bold mb-6">Admin Perpustakaan</h2>
      <ul className="space-y-3">
        {menus.map((menu) => (
          <li key={menu.key}>
            <Button
              variant={active === menu.key ? "default" : "outline"}
              className="w-full justify-start"
              onClick={() => {
                setActive(menu.key);
                onChange(menu.key);
              }}
            >
              {menu.label}
            </Button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
