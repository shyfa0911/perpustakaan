"use client";
import { getSession, signIn } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaFacebook, FaGoogle } from "react-icons/fa";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      alert("Email atau password salah!");
      setLoading(false);
      return;
    }

    const session = await getSession();
    const role = session?.user?.role;

    if (role === "Admin") router.push("/admin");
    else if (role === "Petugas") router.push("/petugas");
    else router.push("/user");

    setLoading(false);
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      {/* CARD UTAMA */}
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 main-w-[1000px] h-[550px]">
        {/* 🖼️ PANEL KIRI DENGAN BACKGROUND GAMBAR */}
        <div className="relative md:w-1/2 h-64 md:h-auto flex flex-col justify-center items-center text-white text-center p-10">
          <Image
            src="/assets/TB.jpg"
            alt="Background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
            <p className="text-lg text-gray-200">
              Masuk dan nikmati kemudahan mengakses koleksi buku digital dari
              mana saja !
            </p>
          </div>
        </div>

        {/* ⚪ PANEL KANAN FORM LOGIN */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-blue-500 mb-8 text-center">
            Sign In
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              name="email"
              placeholder="email"
              className="border border-gray-300 rounded-lg py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border border-gray-300 rounded-lg py-2 px-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              type="submit"
              className="w-full bg-blue-500 text-white font-semibold rounded-lg py-2 hover:bg-blue-600 transition"
            >
              Sign In
            </button>

            <div className="flex items-center my-4">
              <hr className="flex-grow border-gray-300" />
              <span className="mx-2 text-gray-400 text-sm">or</span>
              <hr className="flex-grow border-gray-300" />
            </div>

            <p className="text-center text-sm text-gray-700 mt-6">
              Belum punya akun?{" "}
              <a href="/register" className="text-blue-400 hover:underline">
                Daftar di sini
              </a>
            </p>

            {/* 🔘 LOGIN SOSIAL */}
            <div className="flex justify-center gap-4 mt-6">
              {/* 🔴 Google */}
              <button
                type="button"
                className="w-12 h-12 flex items-center justify-center 
                 border border-gray-300 rounded-lg 
                 hover:bg-gray-100 transition"
              >
                <FaGoogle className="text-red-500 text-xl" />
              </button>

              {/* 🔵 Facebook */}
              <button
                type="button"
                className="w-12 h-12 flex items-center justify-center 
                 bg-blue-600 rounded-lg 
                 hover:bg-blue-700 transition"
              >
                <FaFacebook className="text-white text-xl" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
