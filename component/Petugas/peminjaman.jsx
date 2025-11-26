"use client";
import { useState } from "react";
import { FiCheckCircle, FiXCircle, FiClock } from "react-icons/fi";

const dummyLoans = [
  {
    id: 1,
    nama: "Adit Pratama",
    judul: "Laskar Pelangi",
    tanggal: "2025-01-18",
    status: "Menunggu",
  },
  {
    id: 2,
    nama: "Salsa Maulida",
    judul: "Bumi - Tere Liye",
    tanggal: "2025-01-17",
    status: "Disetujui",
  },
  {
    id: 3,
    nama: "Rafi Akbar",
    judul: "Dilan 1990",
    tanggal: "2025-01-16",
    status: "Ditolak",
  },
];

export default function PeminjamanList() {
  const [loans, setLoans] = useState(dummyLoans);

  const handleStatus = (id, newStatus) => {
    setLoans((prev) =>
      prev.map((loan) =>
        loan.id === id ? { ...loan, status: newStatus } : loan
      )
    );
  };

  return (
    <div className="p-8 w-full">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Data Peminjaman</h1>

      <div className="bg-white shadow-xl rounded-xl p-6">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-blue-100 text-blue-700">
              <th className="px-4 py-3">Nama Siswa</th>
              <th className="px-4 py-3">Judul Buku</th>
              <th className="px-4 py-3">Tanggal</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {loans.map((loan) => (
              <tr key={loan.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{loan.nama}</td>
                <td className="px-4 py-3">{loan.judul}</td>
                <td className="px-4 py-3">{loan.tanggal}</td>
                <td className="px-4 py-3">
                  {loan.status === "Menunggu" && (
                    <span className="flex items-center gap-2 text-yellow-600 font-semibold">
                      <FiClock /> Menunggu
                    </span>
                  )}
                  {loan.status === "Disetujui" && (
                    <span className="flex items-center gap-2 text-green-600 font-semibold">
                      <FiCheckCircle /> Disetujui
                    </span>
                  )}
                  {loan.status === "Ditolak" && (
                    <span className="flex items-center gap-2 text-red-600 font-semibold">
                      <FiXCircle /> Ditolak
                    </span>
                  )}
                </td>

                <td className="px-4 py-3 text-center flex gap-2 justify-center">
                  <button
                    onClick={() => handleStatus(loan.id, "Disetujui")}
                    className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"
                  >
                    ACC
                  </button>

                  <button
                    onClick={() => handleStatus(loan.id, "Ditolak")}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    Tolak
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
