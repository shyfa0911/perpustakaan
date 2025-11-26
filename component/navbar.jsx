"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-200 ease-[cubic-bezier(.4,0,.2,1)]
        
        ${scrolled ? "px-6 py-3" : "px-0 py-0"}
      `}
    >
      {/* Wrapper yang berubah: rounded + bg + shadow */}
      <div
        className={`
          flex justify-between items-center
          transition-all duration-200 ease-[cubic-bezier(.4,0,.2,1)]

          ${
            scrolled
              ? "bg-[#0B1D39] backdrop-blur-xl rounded-2xl shadow-lg px-6 py-3"
              : "bg-[#0B1D39] rounded-none px-10 py-4"
          }
        `}
      >
        {/* GRID 3 KOLOM */}
        <div className="grid grid-cols-3 items-center w-full">
          {/* KIRI — LOGO */}
          <div className="flex items-center">
            <img src="/assets/BookZone.png" className="h-10" alt="logo" />
          </div>

          {/* TENGAH — MENU */}
          <div className="text-white hidden md:flex justify-center items-center gap-10">
            <Link href="/" className="hover:text-[#02D3F5] transition">
              Home
            </Link>
            <Link href="/book" className="hover:text-[#02D3F5] transition">
              Books
            </Link>
            <Link href="/about" className="hover:text-[#02D3F5] transition">
              About
            </Link>
            <Link href="/contact" className="hover:text-[#02D3F5] transition">
              Contact
            </Link>
          </div>

          {/* KANAN — BUTTON LOGIN */}
          <div className="hidden md:flex justify-end">
            <Link href="/login">
              <button className="text-white bg-gradient-to-b from-[#02D3F5] to-[#0467ED] px-5 py-1 rounded-full shadow-md">
                Masuk
              </button>
            </Link>
          </div>

          {/* MOBILE — HAMBURGER */}
          <div className="text-white md:hidden flex justify-end">
            <button className="text-3xl" onClick={() => setOpen(!open)}>
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="text-white md:hidden bg-[#0B1D39]/90 backdrop-blur-xl py-4 text-center space-y-4 rounded-b-2xl">
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/Books" onClick={() => setOpen(false)}>
            Books
          </Link>
          <Link href="/About" onClick={() => setOpen(false)}>
            About
          </Link>
          <Link href="/Contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <Link href="/login" onClick={() => setOpen(false)}>
            <button className="bg-gradient-to-b from-[#02D3F5] to-[#0467ED] px-5 py-1 rounded-full shadow-md">
              Masuk
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
