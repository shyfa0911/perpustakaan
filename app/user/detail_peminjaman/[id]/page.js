import { getServerSession } from "next-auth";
import { authOptions } from "../../../api/auth/[...nextauth]/route";
import pool from "../../../../lib/db";
import FormPeminjaman from "../../../../component/User/formPeminjaman";

export default async function PengajuanPeminjaman({ params }) {
  const { id } = await params;

  // Ambil session user
  const session = await getServerSession(authOptions);
  const id_user = session?.user?.id;

  if (!id_user) {
    return <p>User tidak ditemukan / belum login</p>;
  }

  // Ambil detail buku
  const [bukuRows] = await pool.execute(
    "SELECT * FROM books WHERE id_books = ?",
    [id]
  );

  if (!bukuRows.length) {
    return <p>Buku tidak ditemukan</p>;
  }

  const buku = bukuRows[0];

  // Ambil detail user
  const [userRows] = await pool.execute(
    "SELECT * FROM users WHERE id_user = ?",
    [id_user]
  );

  if (!userRows.length) {
    return <p>User tidak ditemukan di database</p>;
  }

  const user = userRows[0];

  return <FormPeminjaman buku={buku} user={user} />;
}
