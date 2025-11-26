"use client";

import { useState } from "react";
import { Bell, Shield, Globe, Moon } from "lucide-react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifEmail, setNotifEmail] = useState(true);
  const [newsletter, setNewsletter] = useState(false);

  return (
    <div className="min-h-screen bg-blue-50 px-6 py-10 flex justify-center">
      <div className="w-full max-w-3xl">
        {/* HEADER */}
        <h1 className="text-3xl font-bold text-blue-900 mb-6">Settings</h1>

        {/* WRAPPER */}
        <div className="space-y-6">
          {/* APPEARANCE */}
          <section className="bg-white shadow-lg rounded-2xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="text-blue-600" />
              <h2 className="text-xl font-semibold text-blue-900">
                Appearance
              </h2>
            </div>

            <div className="flex justify-between items-center py-3">
              <p className="text-blue-800 font-medium">Dark Mode</p>
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
                className="w-5 h-5 accent-blue-600"
              />
            </div>
          </section>

          {/* NOTIFICATIONS */}
          <section className="bg-white shadow-lg rounded-2xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="text-blue-600" />
              <h2 className="text-xl font-semibold text-blue-900">
                Notifications
              </h2>
            </div>

            <div className="flex justify-between items-center py-3">
              <p className="text-blue-800 font-medium">Email Notifications</p>
              <input
                type="checkbox"
                checked={notifEmail}
                onChange={() => setNotifEmail(!notifEmail)}
                className="w-5 h-5 accent-blue-600"
              />
            </div>

            <div className="flex justify-between items-center py-3">
              <p className="text-blue-800 font-medium">Newsletter</p>
              <input
                type="checkbox"
                checked={newsletter}
                onChange={() => setNewsletter(!newsletter)}
                className="w-5 h-5 accent-blue-600"
              />
            </div>
          </section>

          {/* SECURITY */}
          <section className="bg-white shadow-lg rounded-2xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="text-blue-600" />
              <h2 className="text-xl font-semibold text-blue-900">Security</h2>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium">
                Change Password
              </button>
              <button className="w-full bg-blue-100 hover:bg-blue-200 text-blue-700 py-3 rounded-xl font-medium">
                Manage Login Devices
              </button>
            </div>
          </section>

          {/* LANGUAGE */}
          <section className="bg-white shadow-lg rounded-2xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="text-blue-600" />
              <h2 className="text-xl font-semibold text-blue-900">Language</h2>
            </div>

            <select className="w-full border border-blue-200 rounded-xl p-3 text-blue-800 focus:ring-2 focus:ring-blue-400">
              <option>English</option>
              <option>Indonesian</option>
              <option>Japanese</option>
            </select>
          </section>
        </div>
      </div>
    </div>
  );
}
