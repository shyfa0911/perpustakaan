import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative h-[90vh] bg-cover bg-center flex justify-center items-center "
      style={{ backgroundImage: "url('../assets/TB.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-xs"></div>

      <div className="relative z-10 md:p-12 md:w-3/4 transform">
        <div className="justify-between items-center gap-8">
          {/* TEKS RATA TENGAH */}
          <div className="text-center mt-15">
            <h2 className="text-5xl md:text-3xl font-bold text-white">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-[#02D3F5] to-[#0467ED] bg-clip-text text-transparent">
                BookZone
              </span>
            </h2>

            <p className="my-3 text-2xl md:text-lg text-white text-center">
              Akses buku dari website aja! Jelajahi ribuan koleksibuku sekolah
            </p>
            <p className="my-3 text-2xl md:text-lg text-white text-center">
              dengan mudah, cepat, dan modern.{" "}
            </p>
          </div>

          {/* GAMBAR */}
          <div>
            <img src="../assets/Book.png" alt="" className="w-80" />
          </div>
        </div>

        <Link href="/login">
          <button className="font-bold bg-gradient-to-b from-[#02D3F5] to-[#0467ED] text-white px-5 py-2 rounded-full transition hidden md:block mx-auto ">
            Cari Buku
          </button>
        </Link>
      </div>
    </section>
  );
}
