"use client";

import { useState, useEffect } from "react";
import { GetBuku } from "../../lib/Action";
import CardBuku from "./listBuku";

export default function KategoriPage() {
  const [books, setBooks] = useState([]);
  const [active, setActive] = useState(0); // <-- kategori aktif

  useEffect(() => {
    async function fetchAll() {
      const data = await GetBuku(0);
      setBooks(data);
    }
    fetchAll();
  }, []);

  const handleFilter = async (id) => {
    setActive(id);
    const data = await GetBuku(id);
    setBooks(data);
  };

  // CLASS BUTTON DINAMIS
  const btnClass = (id) =>
    `px-4 py-2 rounded-lg shadow transition-all duration-300
     ${
       active === id
         ? "bg-blue-700 text-white scale-105 shadow-lg"
         : "bg-blue-200 text-blue-900 hover:bg-blue-300 hover:scale-105"
     }`;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">Kategori Buku</h1>

      <div className="flex flex-wrap gap-3 mb-8">
        <button onClick={() => handleFilter(0)} className={btnClass(0)}>
          All
        </button>

        <button onClick={() => handleFilter(1)} className={btnClass(1)}>
          Non-Fiksi
        </button>

        <button onClick={() => handleFilter(2)} className={btnClass(2)}>
          Buku Paket
        </button>

        <button onClick={() => handleFilter(3)} className={btnClass(3)}>
          Komik
        </button>

        <button onClick={() => handleFilter(4)} className={btnClass(4)}>
          Novel
        </button>
      </div>

      <div className="p-6">
        <CardBuku data={books} />
      </div>
    </div>
  );
}
