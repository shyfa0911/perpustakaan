"use client";
import Image from "next/image";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { useState } from "react";
import { Register } from "../../lib/Action";
// import { z } from "zod";

// // 🧠 Skema validasi Zod
// const RegisterSchema = z.object({
//   firstName: z.string().min(2, "Nama depan minimal 2 huruf"),
//   lastName: z.string().min(2, "Nama belakang minimal 2 huruf"),
//   email: z.string().email("Email tidak valid"),
//   password: z.string().min(6, "Password minimal 6 karakter"),
//   role: z.string().nonempty("Pilih role terlebih dahulu"),
// });

export default function Register_user() {
  const [role, setRole] = useState("");
  //   // const [roles, setRoles] = useState([]);
  //   const [formData, setFormData] = useState({
  //     firstName: "",
  //     lastName: "",
  //     email: "",
  //     password: "",
  //     role: "",
  //   });
  //   const [errors, setErrors] = useState({});

  //   // 🔹 Ambil data role dari API
  //   // useEffect(() => {
  //   //   fetch("/api/roles")
  //   //     .then((res) => res.json())
  //   //     .then((data) => setRoles(data))
  //   //     .catch((err) => console.error("Error fetching roles:", err));
  //   // }, []);

  //   // 🔹 Saat submit
  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //     const result = RegisterSchema.safeParse(formData);

  //     if (!result.success) {
  //       const fieldErrors = {};
  //       result.error.errors.forEach((err) => {
  //         fieldErrors[err.path[0]] = err.message;
  //       });
  //       setErrors(fieldErrors);
  //       return;
  //     }

  //     setErrors({});
  //     console.log("✅ Data valid:", formData);
  //     // TODO: kirim ke backend (insert ke database)
  //   };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 mt-5">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* PANEL KIRI */}
        <div className="relative md:w-1/2 h-64 md:h-auto flex flex-col justify-center items-center text-white text-center p-10">
          <Image
            src="/assets/TB.jpg"
            alt="Background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-4">Create your Account</h2>
            <p className="text-lg text-gray-200">
              Daftarkan dirimu dan nikmati kemudahan akses koleksi buku digital!
            </p>
          </div>
        </div>

        {/* PANEL FORM */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-blue-500 mb-8 text-center">
            Sign Up
          </h2>

          <form className="space-y-5" action={Register}>
            {/* USERNAME */}
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="border border-gray-300 rounded-lg py-2 px-3 w-full"
              required
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="border border-gray-300 rounded-lg py-2 px-3 w-full"
              required
            />

            {/* PASSWORD */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="border border-gray-300 rounded-lg py-2 px-3 w-full"
              required
            />

            {/* ROLE */}
            <select
              name="role_user"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border border-gray-300 rounded-lg py-2 px-3 w-full"
              required
            >
              <option value="">-- Pilih Role --</option>
              <option value="Siswa">Siswa</option>
              <option value="Petugas">Petugas</option>
            </select>

            {/* === FIELD KHUSUS SISWA === */}
            {role === "Siswa" && (
              <>
                <input
                  type="text"
                  name="nipd"
                  placeholder="NIPD"
                  className="border border-gray-300 rounded-lg py-2 px-3 w-full"
                  required
                />

                <input
                  type="text"
                  name="kelas"
                  placeholder="Kelas"
                  className="border border-gray-300 rounded-lg py-2 px-3 w-full"
                  required
                />
              </>
            )}

            {/* === FIELD KHUSUS PETUGAS / ADMIN === */}
            {role === "Petugas" && (
              <input
                type="text"
                name="nip"
                placeholder="NIP Pegawai"
                className="border border-gray-300 rounded-lg py-2 px-3 w-full"
                required
              />
            )}

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white rounded-lg py-2 hover:bg-blue-600 transition"
            >
              Sign Up
            </button>
          </form>

          <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-300" />
            <span className="mx-2 text-gray-400 text-sm">or</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <div className="flex justify-center gap-4 mt-4">
            <button
              type="button"
              className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              <FaGoogle className="text-red-500 text-xl" />
            </button>
            <button
              type="button"
              className="w-12 h-12 flex items-center justify-center bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              <FaFacebookF className="text-white text-xl" />
            </button>
          </div>

          <p className="text-center text-sm text-gray-700 mt-6">
            Sudah punya akun?{" "}
            <a href="/login" className="text-blue-500 hover:underline">
              Masuk di sini
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
