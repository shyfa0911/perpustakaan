"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FiHome,
  FiBook,
  FiUsers,
  FiClipboard,
  FiClock,
  FiLogOut,
  FiMenu,
} from "react-icons/fi";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  const menu = [
    { title: "Dashboard", icon: <FiHome />, href: "/petugas" },
    {
      title: "Data Peminjaman",
      icon: <FiClipboard />,
      href: "/petugas/peminjaman",
    },
    {
      title: "History Pengembalian",
      icon: <FiClock />,
      href: "/petugas/history_peminjaman",
    },
    { title: "Kelola Buku", icon: <FiBook />, href: "/petugas/listBuku" },
    { title: "Data Siswa", icon: <FiUsers />, href: "/petugas/List_user" },
  ];

  return (
    <div
      onClick={() => setOpen(!open)}
      className={`${
        open ? "w-78" : "w-20"
      } bg-[#0d1b2a] h-screen p-5 pt-8 relative duration-300`}
    >
      {/* TOGGLE BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="absolute -right-3 top-10 w-7 h-7 bg-blue-700 hover:bg-blue-600
        rounded-full flex items-center justify-center transition-all duration-300"
      >
        <FiMenu size={15} />
      </button>

      {/* TITLE */}
      <h2
        className={`text-xl font-bold mb-10 whitespace-nowrap transition-all duration-300 
          ${!open && "opacity-0 translate-x-5 hidden"}
        `}
      >
        Dashboard Petugas
      </h2>

      {/* MENU */}
      <ul className="flex flex-col gap-3">
        {menu.map((item, i) => (
          <Link key={i} href={item.href}>
            <li
              className={`flex items-center text-white rounded-lg cursor-pointer transition-all duration-200 ${
                open ? "gap-x-5 px-4 py-3" : "gap-x-0 px-3 py-3 justify-center"
              } hover:bg-blue-800`}
            >
              <span className="text-2xl">{item.icon}</span>

              {/* label cuma muncul kalau open */}
              {open && (
                <span className="font-medium text-[15px] transition-opacity duration-300">
                  {item.title}
                </span>
              )}
            </li>
          </Link>
        ))}
      </ul>

      {/* LOGOUT */}
      <div className="absolute bottom-8 left-6 flex items-center gap-x-4 cursor-pointer hover:text-white transition">
        <FiLogOut className="text-2xl" />
        {open && <span className="font-medium text-[15px]">Logout</span>}
      </div>
    </div>
  );
}
