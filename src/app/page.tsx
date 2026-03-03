import React from 'react';
import Link from 'next/link';

export default function page() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6 bg-gray-100">
      <h1 className="text-2xl font-bold text-gray-800">Selamat Datang di KANTAH Gowa</h1>
      
      <div className="flex gap-4">
        {/* Tombol Ke Halaman TV */}
        <Link href="/TV">
          <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg transition-all transform hover:scale-105 flex items-center gap-2">
            <span>📺</span> Ke Halaman TV
          </button>
        </Link>

        {/* Tombol Ke Halaman Admin */}
        <Link href="/Admin">
          <button className="px-8 py-4 bg-[#7c4d2d] hover:bg-[#5d3a22] text-white font-bold rounded-2xl shadow-lg transition-all transform hover:scale-105 flex items-center gap-2">
            <span>🔐</span> Ke Halaman Admin
          </button>
        </Link>
      </div>
    </div>
  );
}