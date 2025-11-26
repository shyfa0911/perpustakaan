"use client";
import { useEffect, useState } from "react";

// contoh action
// export async function GetHistory(userId, status = "all") { ... }
import { GetHistory } from "../../lib/Action";

const statusList = [
  { label: "Semua", value: "all" },
  { label: "Dipinjam", value: "dipinjam" },
  { label: "Dikembalikan", value: "dikembalikan" },
  { label: "Terlambat", value: "terlambat" },
];

export default function HistoryPeminjaman({ userId }) {
  const [status, setStatus] = useState("all");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await GetHistory(userId, status);
      setHistory(data);
    } catch (error) {
      console.error("Gagal mengambil history", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [status]);

  return (
    <div className="ml-30">
      <h2 className="text-xl font-bold mb-4">History Peminjaman</h2>

      {/* Filter Status */}
      <div className="flex gap-2 mb-4">
        {statusList.map((item) => (
          <button
            key={item.value}
            onClick={() => setStatus(item.value)}
            className={`px-4 py-2 rounded-full text-sm transition ${
              status === item.value ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading && <p>Loading...</p>}

      {!loading && history.length === 0 && (
        <p className="text-gray-500">Tidak ada data peminjaman</p>
      )}

      <div className="grid gap-4">
        {history.map((item) => (
          <div
            key={item.id_peminjaman}
            className="flex gap-4 bg-white p-4 rounded-lg shadow"
          >
            <img
              src={item.cover}
              alt={item.judulBuku}
              className="w-20 h-28 object-cover rounded"
            />

            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">{item.judulBuku}</h3>
                <span
                  className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    item.status === "dipinjam"
                      ? "bg-yellow-100 text-yellow-800"
                      : item.status === "dikembalikan"
                      ? "bg-green-100 text-green-800"
                      : item.status === "terlambat"
                      ? "bg-red-100 text-red-800"
                      : "bg-gray-200"
                  }`}
                >
                  {item.status.toUpperCase()}
                </span>
              </div>

              <p className="text-sm text-gray-500">Penulis: {item.penulis}</p>
              <p className="text-sm">Kategori Buku: {item.kategori}</p>

              <div className="mt-2 text-sm">
                <p>Tanggal Pinjam : {item.tanggalPinjam}</p>
                <p>Tanggal Kembali : {item.tanggalKembali}</p>
                <br />
                <p>Denda : Rp {item.denda}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
