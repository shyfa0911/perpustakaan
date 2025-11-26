"use client";

import Swal from "sweetalert2";
import { tambahUser, editUser } from "@/lib/Action";
import { useEffect, useState } from "react";

export default function ModalUser({ open, onClose, user, refresh }) {
  const [form, setForm] = useState({
    username: "",
    nipd: "",
    kelas: "",
    nip: "",
    email: "",
    password: "",
    role: "Siswa",
  });

  useEffect(() => {
    if (!open) return;

    if (user) {
      setForm({
        username: user.username || "",
        nipd: user.nipd || "",
        kelas: user.kelas || "",
        nip: user.nip || "",
        email: user.email || "",
        password: user.password || "",
        role: user.role_user || "Siswa",
      });
    } else {
      setForm({
        username: "",
        nipd: "",
        kelas: "",
        nip: "",
        email: "",
        password: "",
        role: "Siswa",
      });
    }
  }, [user, open]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { ...form };

    // ✅ Kalau siswa, hapus nip agar tidak kirim null ke DB
    if (form.role === "Siswa") {
      delete payload.nip;
    }

    if (user) {
      await editUser({ ...payload, id_user: user.id_user });
      Swal.fire("Berhasil", "User diupdate", "success");
    } else {
      await tambahUser(payload);
      Swal.fire("Berhasil", "User ditambahkan", "success");
    }

    onClose();
    refresh();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg">
        <h2 className="text-lg font-bold mb-4">
          {user ? "Edit User" : "Tambah User"}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
            className="border p-2 rounded"
          />

          <input
            name="nipd"
            value={form.nipd}
            onChange={handleChange}
            placeholder="NIPD"
            className="border p-2 rounded"
          />

          <input
            name="kelas"
            value={form.kelas}
            onChange={handleChange}
            placeholder="Kelas"
            className="border p-2 rounded"
          />

          {/* ✅ NIP hanya muncul untuk Admin & Petugas */}
          {(form.role === "Admin" || form.role === "Petugas") && (
            <input
              name="nip"
              value={form.nip}
              onChange={handleChange}
              placeholder="NIP"
              className="border p-2 rounded"
            />
          )}

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="border p-2 rounded"
          />

          <input
            type="text"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="border p-2 rounded"
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="Admin">Admin</option>
            <option value="Petugas">Petugas</option>
            <option value="Siswa">Siswa</option>
          </select>

          <div className="col-span-2 flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
