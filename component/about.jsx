// pages/about.js
import Head from "next/head";
import Image from "next/image";

const steps = [
  "Pilih Buku",
  "Ajukan Peminjaman",
  "Menunggu Disetujui",
  "Ambil Buku",
  "Kembalikan Tepat Waktu",
  "Denda Jika Terlambat",
];

export default function AboutPage() {
  return (
    <>
      <div>
        <title>About — Perpustakaan Taruna Bhakti</title>
        <meta
          name="description"
          content="Tentang Perpustakaan & alur peminjaman buku"
        />
      </div>

      <main className="min-h-screen bg-gradient-to-b from-[#F7FBFF] to-white text-gray-800">
        <section className="max-w-6xl mx-auto px-6 py-14">
          {/* HERO */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                Tentang <span className="text-blue-600">Perpustakaan</span>{" "}
                Taruna Bhakti
              </h1>
              <p className="text-gray-600 text-lg mb-6">
                Pusat sumber belajar modern, nyaman, dan digital — lengkap
                dengan koleksi terbaru, ruang baca adaptif, dan sistem
                peminjaman yang memudahkan siswa.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <li className="flex items-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <div className="font-semibold">Ribuan Koleksi</div>
                    <div className="text-sm text-gray-500">
                      Buku pelajaran, fiksi, referensi.
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <div className="font-semibold">Ruang Nyaman</div>
                    <div className="text-sm text-gray-500">
                      Area baca & study room yang cozy.
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="flex justify-center">
              <div className="rounded-2xl overflow-hidden shadow-lg w-full max-w-[450px]">
                <img
                  src="../assets/perpustakaan1.png"
                  alt="Perpustakaan"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Gambar kiri */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="../assets/perpustakaan2.png"
                alt="Perpustakaan"
                className="object-cover w-xl"
              />
            </div>

            {/* Teks kanan */}
            <div>
              <h2 className="text-2xl md:text-5xl font-extrabold mb-6 text-gray-800">
                Jam Operasional
              </h2>

              <p className="text-lg text-gray-600 mb-6">
                Perpustakaan Taruna Bhakti buka setiap hari sekolah dan siap
                mendukung semua kegiatan belajar kamu.
              </p>

              <div className="space-y-4 text-xl">
                <div className="font-semibold text-gray-800 flex justify-between border-b pb-2">
                  <span>Senin – Jumat</span>
                  <span>07.00 – 16.00</span>
                </div>

                <div className="font-semibold text-gray-800 flex justify-between border-b pb-2">
                  <span>Sabtu</span>
                  <span>07.00 – 12.00</span>
                </div>

                <div className="font-semibold text-gray-500 flex justify-between border-b pb-2">
                  <span>Minggu & Hari Libur</span>
                  <span>Tutup</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
