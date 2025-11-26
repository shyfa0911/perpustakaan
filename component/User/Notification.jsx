"use client";

import { Bell, BookOpen, CheckCircle, Info, XCircle } from "lucide-react";

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      type: "success",
      title: "Peminjaman Berhasil",
      message: "Buku 'Laskar Pelangi' berhasil dipinjam.",
      time: "2 jam lalu",
      icon: <CheckCircle className="text-green-600" />,
    },
    {
      id: 2,
      type: "info",
      title: "Pengembalian Buku",
      message: "Jangan lupa mengembalikan buku sebelum 25 November.",
      time: "1 hari lalu",
      icon: <Info className="text-blue-600" />,
    },
    {
      id: 3,
      type: "warning",
      title: "Peminjaman Hampir Jatuh Tempo",
      message: "Batas waktu peminjaman tinggal 2 hari lagi.",
      time: "3 hari lalu",
      icon: <XCircle className="text-red-600" />,
    },
    {
      id: 4,
      type: "general",
      title: "Kunjungan Tercatat",
      message: "Kunjungan kamu hari ini sudah masuk ke sistem.",
      time: "5 hari lalu",
      icon: <BookOpen className="text-blue-700" />,
    },
  ];

  return (
    <div className="min-h-screen bg-blue-50 px-6 py-10 flex justify-center">
      <div className="w-full max-w-3xl">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <Bell className="text-blue-700" size={30} />
          <h1 className="text-3xl font-bold text-blue-900">Notifications</h1>
        </div>

        {/* Notification List */}
        <div className="space-y-4">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="flex gap-4 bg-white rounded-xl border border-blue-100 p-4 shadow-sm hover:shadow-md transition"
            >
              {/* Icon */}
              <div className="text-3xl">{n.icon}</div>

              {/* Text Section */}
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-blue-900">
                  {n.title}
                </h2>
                <p className="text-blue-700 text-sm">{n.message}</p>
                <p className="text-xs text-blue-500 mt-1">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
  