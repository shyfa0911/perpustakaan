"use client";

import { useState } from "react";
import Sidebar from "../../../component/User/Sidebar";
import Navbar from "../../../component/User/Navbar";
import Notification from "../../../component/User/Notification";

export default function Homepage() {
  const [open, setOpen] = useState(false); // kontrol sidebar dari sini

  return (
    <div className="flex">
      {/* SIDEBAR */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* CONTENT GESER */}
      <div
        className={`flex-1 flex flex-col min-h-screen duration-300 ${
          open ? "ml-72" : "ml-20"
        }`}
      >
        <Navbar />

        <div className="p-6">
          <Notification />
        </div>
      </div>
    </div>
  );
}
