import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-700 text-white mt-20 rounded-t-3xl shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* LOGO & DESKRIPSI */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/mnt/data/cfb18d7b-48fa-4dc6-b4d0-eb83c4d99baf.png"
              alt="Logo Website"
              className="w-14 h-14 rounded-xl object-cover"
            />
            <h2 className="text-xl font-bold tracking-wide">
              Perpustakaan Digital
            </h2>
          </div>
          <p className="text-sm text-blue-100 leading-relaxed">
            Platform perpustakaan modern untuk memudahkan siswa dan guru dalam
            mengakses, meminjam, dan mengelola buku secara cepat dan efisien.
          </p>
        </div>

        {/* MENU CEPAT */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Menu Cepat</h3>
          <ul className="space-y-2 text-sm text-blue-100">
            <li className="hover:text-white transition">Beranda</li>
            <li className="hover:text-white transition">Katalog Buku</li>
            <li className="hover:text-white transition">Wishlist</li>
            <li className="hover:text-white transition">Riwayat Peminjaman</li>
            <li className="hover:text-white transition">Tentang Kami</li>
          </ul>
        </div>

        {/* KONTAK */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Hubungi Kami</h3>
          <ul className="space-y-3 text-sm text-blue-100">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> Jl. Pendidikan No. 12, Indonesia
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> info@perpustakaan.id
            </li>
            <li className="flex items-center gap-2">
              <FaPhone /> +62 812 3456 7890
            </li>
          </ul>

          <div className="flex gap-4 mt-6">
            <a className="hover:scale-110 transition" href="#">
              <FaInstagram size={20} />
            </a>
            <a className="hover:scale-110 transition" href="#">
              <FaFacebookF size={20} />
            </a>
            <a className="hover:scale-110 transition" href="#">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/20 text-center py-4 text-sm text-blue-200">
        © {new Date().getFullYear()} Perpustakaan Digital. All rights reserved.
      </div>
    </footer>
  );
}
