"use client";

import Image from "next/image";
import { Camera, Mail, Phone, User } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-blue-50 px-6 py-10 flex justify-center">
      <div className="w-full max-w-3xl">
        {/* HEADER */}
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Profile</h1>

        {/* PROFILE CARD */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-6">
          {/* TOP SECTION */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <Image
                src="/assets/default-profile.png" // ganti sesuai file kamu
                width={110}
                height={110}
                alt="User Profile"
                className="rounded-full border-4 border-blue-200 shadow-md object-cover"
              />

              {/* Camera Button */}
              <button className="absolute bottom-0 right-0 bg-blue-600 p-2 rounded-full shadow-md hover:bg-blue-700">
                <Camera size={18} color="white" />
              </button>
            </div>

            <h2 className="text-xl font-semibold text-blue-900 mt-4">
              Nama Pengguna
            </h2>
            <p className="text-blue-700 text-sm">Anggota Perpustakaan</p>
          </div>

          {/* DETAIL CARD */}
          <div className="mt-8 space-y-5">
            {/* Username */}
            <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
              <User className="text-blue-600" />
              <div>
                <p className="text-blue-700 text-sm">Username</p>
                <p className="font-semibold text-blue-900">user123</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
              <Mail className="text-blue-600" />
              <div>
                <p className="text-blue-700 text-sm">Email</p>
                <p className="font-semibold text-blue-900">user@gmail.com</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
              <Phone className="text-blue-600" />
              <div>
                <p className="text-blue-700 text-sm">No. Telepon</p>
                <p className="font-semibold text-blue-900">081234567890</p>
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex gap-4">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium">
              Edit Profile
            </button>

            <button className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-700 py-3 rounded-xl font-medium">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
