"use client";
import Link from "next/link";
import { FiHome, FiBook, FiSettings, FiLogOut, FiClock } from "react-icons/fi";
import Logout from "../logoutButton";

export default function Sidebar({ open, setOpen }) {
  const menu = [
    { title: "Home", icon: <FiHome />, href: "/user" },
    { title: "Books", icon: <FiBook />, href: "/user/wishlist_buku" },
    { title: "History", icon: <FiClock />, href: "/user/history" },
    { title: "Settings", icon: <FiSettings />, href: "/user/settings" },
  ];

  return (
    <div
      onClick={() => setOpen(!open)}
      className={`${
        open ? "w-72" : "w-20"
      } bg-[#0d1b2a] fixed h-screen p-5 pt-8 duration-300 z-50`}
    >
      {/* LOGO */}
      <div className="flex items-center gap-x-3 mb-10">
        <img
          src={open ? "../assets/BookZone.png" : "../assets/Logobookzone.png"}
          className={`cursor-pointer duration-300 ${open ? "h-10" : "h-9"}`}
        />
      </div>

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

              {open && (
                <span className="font-medium text-[15px]">{item.title}</span>
              )}
            </li>
          </Link>
        ))}
      </ul>

      {/* LOGOUT */}
      <div className="absolute bottom-6 left-5 flex items-center gap-x-4 text-gray-400 cursor-pointer hover:text-white duration-200">
        <FiLogOut className="text-xl" />
        {open && <Logout />}
      </div>
    </div>
  );
}
