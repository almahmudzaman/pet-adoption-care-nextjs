'use client';

import { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-base-200 flex flex-col">

      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-72 bg-base-100 border-r hidden lg:block">
          <div className="p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              🐾 Adopter Dashboard
            </h2>

            <nav className="space-y-2">
              <a href="/dashboard" className="block px-4 py-3 rounded-xl hover:bg-base-200 font-medium">🏠 Overview</a>
              <a href="/pets" className="block px-4 py-3 rounded-xl hover:bg-base-200 font-medium">🔍 Find Pets</a>
              <a href="/favorites" className="block px-4 py-3 rounded-xl hover:bg-base-200 font-medium">❤️ Favorites</a>
              <a href="/applications" className="block px-4 py-3 rounded-xl hover:bg-base-200 font-medium">📋 My Applications</a>
              <a href="/consultations" className="block px-4 py-3 rounded-xl hover:bg-base-200 font-medium">🩺 Consultations</a>
              <a href="/profile" className="block px-4 py-3 rounded-xl hover:bg-base-200 font-medium">👤 Profile</a>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-10 overflow-auto">
          {children}
        </main>
      </div>

    </div>
  );
}