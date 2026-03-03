"use client";
import React from 'react';
import Link from 'next/link';
import { Monitor, ShieldCheck, LayoutDashboard } from 'lucide-react';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
});

export default function HomePage() {
  return (
    <div className={`${poppins.className} min-h-screen w-full flex flex-col items-center justify-center p-6 text-white`}
      style={{ background: `radial-gradient(circle at center, #006b32 0%, #004d26 60%, #002b16 100%)` }}>
      
      {/* Ornamen Latar Belakang */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-yellow-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl text-center">
        {/* Logo/Icon */}
        <div className="mb-8 flex justify-center">
          <div className="bg-white/10 p-5 rounded-[30px] backdrop-blur-md border border-white/20 shadow-2xl">
            <LayoutDashboard size={48} className="text-yellow-400" />
          </div>
        </div>

        {/* Judul */}
        <h1 className="text-3xl md:text-5xl font-black mb-4">
          Sistem Monitoring <br/>
          <span className="text-yellow-400">Kantah Gowa</span>
        </h1>
        <p className="text-white/60 mb-12 text-sm md:text-lg font-medium max-w-lg mx-auto leading-relaxed">
          Panel kendali data petugas dan tampilan leaderboard real-time untuk efisiensi kinerja.
        </p>
        
        {/* Container Tombol */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch px-4">
          
          {/* Tombol Ke Halaman TV */}
          <Link href="/TV" className="group flex-1">
            <div className="h-full px-8 py-6 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-[25px] shadow-xl transition-all transform hover:-translate-y-2 flex flex-col items-center gap-4">
              <div className="bg-blue-600 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                <Monitor size={28} />
              </div>
              <div className="text-center">
                <span className="block font-black text-lg">Halaman TV</span>
                <span className="text-[10px] text-white/40 font-bold">Display Monitoring</span>
              </div>
            </div>
          </Link>

          {/* Tombol Ke Halaman Admin */}
          <Link href="/Admin" className="group flex-1">
            <div className="h-full px-8 py-6 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-[25px] shadow-xl transition-all transform hover:-translate-y-2 flex flex-col items-center gap-4">
              <div className="bg-yellow-500 p-3 rounded-2xl text-black group-hover:scale-110 transition-transform">
                <ShieldCheck size={28} />
              </div>
              <div className="text-center">
                <span className="block font-black text-lg">Panel Admin</span>
                <span className="text-[10px] text-white/40 font-bold">Manajemen Data</span>
              </div>
            </div>
          </Link>

        </div>

        {/* Footer */}
        <div className="mt-16 text-white/20 text-[10px] font-bold">
          © 2026 Kantah Kabupaten Gowa
        </div>
      </div>
    </div>
  );
}