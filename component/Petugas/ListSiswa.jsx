"use client";

import { Pencil, Trash } from "lucide-react";
import Swal from "sweetalert2";
import { deleteUser } from "@/lib/Action";
import { useState } from "react";
import ModalUser from "./modalUser";

export default function ListUser({ users }) {
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const refresh = () => window.location.reload();
  const handleDelete = (id) => {
    Swal.fire({
      title: "Yakin ingin menghapus?",
      text: "Data user akan dihapus permanen!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Hapus",
      cancelButtonText: "Batal",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteUser(id);

        Swal.fire("Berhasil", "User berhasil dihapus", "success").then(() =>
          window.location.reload()
        );
      }
    });
  };

  return (
    <>
      <ModalUser
        key={selectedUser ? selectedUser.id_user : "tambah"}
        open={open}
        onClose={() => {
          setOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
        refresh={refresh}
      />

      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-blue-900">Data User</h2>
          <button
            onClick={() => {
              setSelectedUser(null);
              setOpen(true);
            }}
            className="font-bold bg-gradient-to-b from-[#02D3F5] to-[#0467ED] text-white px-5 py-2 rounded-full"
          >
            + user
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-blue-50 text-blue-900">
                <th className="p-3 border">No</th>
                <th className="p-3 border">Username</th>
                <th className="p-3 border">NIPD</th>
                <th className="p-3 border">Kelas</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border">Role</th>
                <th className="p-3 border">Act</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u, i) => (
                <tr key={u.id_user} className="hover:bg-blue-50 transition">
                  <td className="p-3 border text-center">{i + 1}</td>
                  <td className="p-3 border">{u.username}</td>
                  <td className="p-3 border">{u.nipd || "-"}</td>
                  <td className="p-3 border">{u.kelas || "-"}</td>
                  <td className="p-3 border">{u.email}</td>
                  <td className="p-3 border">{u.role_user}</td>
                  <td>
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => {
                          setSelectedUser(u);
                          setOpen(true);
                        }}
                        className="px-2 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition flex items-center gap-1"
                      >
                        <Pencil size={16} />
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(u.id_user)}
                        className="px-2 py-1 bg-red-500 text-white rounded-md flex items-center gap-1"
                      >
                        <Trash size={16} />
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
