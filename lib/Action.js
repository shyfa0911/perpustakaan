"use server";
import bcrypt from "bcryptjs";
import db from "./db";
import { redirect } from "next/navigation";

// REGISTER
export async function Register(formData) {
  const username = formData.get("username");
  const email = formData.get("email");
  const password = bcrypt.hashSync(formData.get("password"));
  const role_user = formData.get("role_user");
  const nipd = formData.get("nipd");
  const kelas = formData.get("kelas");
  const nip = formData.get("nip");

  await db.execute(
    `INSERT INTO users (username, email, password, role_user, nipd, kelas, nip) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [username, email, password, role_user, nipd, kelas, nip]
  );

  redirect("/login");
}

export async function loginUser(formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [
    email,
  ]);

  if (!rows.length) throw new Error("Email tidak terdaftar");

  const user = rows[0];
  const isValid = bcrypt.compareSync(password, user.password);

  if (!isValid) throw new Error("Password salah");

  const { password: _, ...cleanUser } = user;
  return cleanUser;
}

export async function getUserByEmail(email) {
  const [users] = await db.execute("SELECT * FROM users WHERE email = ?", [
    email,
  ]);

  if (!users.length) return null;
  return users[0];
}

// export async function loginUser(formData) {
//   const email = formData.get("email");
//   const password = formData.get("password");

//   await signIn("credentials", {
//     email,
//     password,
//     redirectTo:"../user/page.js",
//   });
// }

export async function getBookById(id) {
  const [rows] = await db.execute("SELECT * FROM buku WHERE id_buku = ?", [id]);
  return rows[0];
}

// AMBIL SEMUA KATEGORI
export async function GetKategori() {
  const [rows] = await db.execute("SELECT * FROM kategori");
  return rows;
}

// AMBIL BUKU BERDASARKAN KATEGORI
export async function GetBuku(id_kategori = 0) {
  try {
    const [rows] = await db.execute("CALL buku_by_kategori(?)", [id_kategori]);

    return rows[0]; // hasil SELECT ada di rows[0]
  } catch (error) {
    console.error("Error buku_by_kategori:", error);
    return [];
  }
}

// DETAIL BUKU
export async function BukuDetail(id) {
  const [rows] = await db.execute(
    `
    SELECT *
    FROM books
    WHERE id_books = ?
    `,
    [id]
  );

  return rows[0] || null;
}

//list user
export async function GetUsers() {
  try {
    const [rows] = await db.execute(
      "SELECT * FROM users ORDER BY id_user DESC"
    );
    return rows || [];
  } catch (err) {
    console.error("GetUsers ERROR:", err);
    return [];
  }
}

//fungsi peminjaman
export async function PeminjamanUser(formData) {
  const id_user = formData.get("id_user");
  const id_books = formData.get("id_books");
  const tgl_pengembalian = formData.get("tgl_pengembalian");

  try {
    const res = await db.execute("CALL PeminjamanUser(?, ?, ?)", [
      id_user,
      id_books,
      tgl_pengembalian,
    ]);

    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

// fungsi menampilkan history
export async function GetHistory(userId, status = "all") {
  const [rows] = await db.query(`CALL GetHistory(?, ?);`, [userId, status]);
  // Hasil procedure MySQL selalu berupa array dalam array
  return rows[0];
}

// tambah buku
export async function tambahBuku(data) {
  const {
    cover,
    isbn,
    judul,
    penulis,
    sinopsis,
    penerbit,
    jumlah_halaman,
    tahun_terbit,
    id_kategori,
    id_rak,
  } = data;

  await db.query("CALL tambah_buku(?,?,?,?,?,?,?,?,?,?)", [
    cover,
    isbn,
    judul,
    penulis,
    sinopsis,
    penerbit,
    jumlah_halaman,
    tahun_terbit,
    id_kategori,
    id_rak,
  ]);
}

// EDIT
export async function editBuku(data) {
  const {
    id_books,
    cover,
    isbn,
    judul,
    penulis,
    sinopsis,
    penerbit,
    jumlah_halaman,
    tahun_terbit,
    id_kategori,
    id_rak,
  } = data;

  await db.query("CALL edit_buku(?,?,?,?,?,?,?,?,?,?,?)", [
    id_books,
    cover,
    isbn,
    judul,
    penulis,
    sinopsis,
    penerbit,
    jumlah_halaman,
    tahun_terbit,
    id_kategori,
    id_rak,
  ]);
}

// HAPUS
export async function hapusBuku(id_books) {
  await db.query("call hapus_buku(?)", [id_books]);
}

// fungsi edit user
export async function editUser(formData) {
  const { id_user, username, nipd, kelas, nip, email, role } = formData;

  await db.query("call edit_user(?,?,?,?,?,?,?)", [
    id_user,
    username,
    nipd,
    kelas,
    nip,
    email,
    role,
  ]);
}

// tambah user
export async function tambahUser(formData) {
  const { username, nipd, kelas, nip, email, password, role } = formData;

  await db.query("call tambah_user(?,?,?,?,?,?,?)", [
    username,
    nipd,
    kelas,
    nip,
    email,
    password,
    role,
  ]);
}

// fungsi hapus user
export async function deleteUser(id_user) {
  await db.query("call hapus_user(?)", [id_user]);
}
