"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Timer, ArrowUp, Star, Info, Megaphone } from 'lucide-react';
import { initialSurveyors, calculateStars } from '../lib/data';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
});

const StarRating = ({ count }: { count: number }) => {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star 
          key={i} 
          size={12} 
          className={`${i < count ? 'fill-yellow-400 text-yellow-400' : 'text-white/20'}`} 
        />
      ))}
    </div>
  );
};

interface PodiumHorizontalCardProps {
  user: typeof initialSurveyors[0] | null;
  rank: number;
  highlight?: boolean;
}

function PodiumHorizontalCard({ user, rank, highlight }: PodiumHorizontalCardProps) {
  if (!user) return null;
  const stars = calculateStars(user.tunggakanSekarang);
  const rankIcons: Record<number, React.ReactNode> = {
    1: <Trophy size={16} className="text-white" />,
    2: <Award size={16} className="text-white" />,
    3: <Award size={16} className="text-white" />
  };

  return (
    /* Menambahkan background hijau solid di sini agar tidak mengambang */
    <div className={`relative w-full rounded-[35px] border p-5 flex items-center gap-6 shadow-2xl overflow-hidden transition-all duration-500 
      ${highlight ? 'bg-[#1a5d34] border-yellow-500/40' : 'bg-[#144a29] border-white/10'}`}>
      
      <div className={`absolute top-0 right-0 px-5 py-1.5 rounded-bl-2xl font-black text-xl ${highlight ? 'bg-yellow-500 text-black' : 'bg-white/10 text-white/50'}`}>
        #{rank}
      </div>
      <div className="relative shrink-0">
        <div className={`w-16 h-16 rounded-full border-4 ${highlight ? 'border-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.4)]' : 'border-white/10'} overflow-hidden`}>
          <img src={user.foto} className="w-full h-full object-cover" alt={user.nama} />
        </div>
        <div className={`absolute -bottom-1 -right-1 rounded-full p-1.5 shadow-lg ${highlight ? 'bg-yellow-500' : 'bg-blue-500'}`}>
          {rankIcons[rank as keyof typeof rankIcons]}
        </div>
      </div>
      <div className="flex flex-col pt-3">
        {/* Menambahkan .trim() untuk fix error \r\n di image_4ed8c1.jpg */}
        <h3 className={`text-xl font-bold leading-none mb-1 ${highlight ? 'text-yellow-400' : 'text-white'}`}>{user.nama.trim()}</h3>
        <div className="mb-2"><StarRating count={stars} /></div>
        <div className="flex items-baseline gap-2">
          <span className={`text-3xl font-black ${highlight ? 'text-yellow-400' : 'text-white'}`}>{user.tunggakanSekarang}</span>
          <span className="text-[10px] font-bold opacity-80 text-white">Tunggakan</span>
        </div>
      </div>
    </div>
  );
}

export default function TVLineboard() {
  const [data] = useState(initialSurveyors);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).replace(/\./g, ':') + ' WITA';
  };
  
  const sortedData = [...data].sort((a, b) => a.tunggakanSekarang - b.tunggakanSekarang);
  const top3 = sortedData.slice(0, 3);
  const others = sortedData.slice(3);
  // duplicate the list for seamless looping regardless of length
  const displayOthers = [...others, { type: 'SEP' }, ...others];

  return (
    <div 
      className={`${poppins.className} h-screen w-full relative overflow-auto sm:overflow-hidden text-white flex flex-col`}
      style={{ background: `radial-gradient(circle at center, #008f44 0%, #004d26 60%, #002b16 100%)` }}
    >
      <div className="absolute bottom-0 right-0 z-0 pointer-events-none opacity-10">
        <img src="/surveyor-bg.png" alt="Surveyor BG" className="w-[600px] h-auto object-contain transform translate-y-10 translate-x-10" />
      </div>

      <header className="w-full px-6 sm:px-10 py-6 flex flex-col sm:flex-row justify-between items-center bg-black/30 backdrop-blur-xl border-b border-white/10 z-30 shrink-0">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
          <img src="/logo-kantah.png" alt="Logo" className="w-16 h-16 object-contain mx-auto sm:mx-0" />
          <div>
            <h1 className="text-3xl font-bold leading-none">KEMENTERIAN ATR/BPN</h1>
            <div className="flex flex-col sm:flex-row items-center gap-3 mt-1">
              <span className="bg-yellow-500 text-black text-[10px] font-black px-2 py-0.5 rounded shadow-sm">LIVE</span>
              <p className="text-xl font-medium opacity-80">Seksi Survei dan Pemetaan - Leaderboard Petugas</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-center text-center sm:text-right">
          <div className="flex flex-col border-r border-white/20 pr-10 text-white">
            <span className="text-[10px] font-bold opacity-80 mb-1">Total Surveyor Aktif</span>
            <span className="text-3xl sm:text-4xl font-black text-blue-400 leading-none">{data.length} <span className="text-sm font-bold opacity-50 text-white">Surveyor</span></span>
          </div>
          <div className="flex flex-col min-w-[150px] sm:min-w-[200px]">
            {mounted ? (
              <>
                {/* Memperbaiki typo mb80er menjadi mb-1 dari image_50413d.jpg */}
                <h2 className="text-xl sm:text-2xl font-black text-yellow-400 leading-none mb-1">{formatDate(currentTime)}</h2>
                <p className="text-xl font-mono opacity-80 text-white">{formatTime(currentTime)}</p>
              </>
            ) : (
              <div className="h-12 w-full bg-white/5 animate-pulse rounded-lg" />
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row p-6 lg:p-10 gap-8 lg:gap-10 min-h-0 overflow-hidden relative z-10">
        <div className="w-full lg:w-[40%] flex flex-col gap-4 items-center overflow-y-auto lg:overflow-hidden scrollbar-hide px-4 lg:px-0">
          {/* podium layout: rank1 on top, rank2 & 3 below; all cards share equal width */}
          <div className="flex flex-col items-center gap-2 lg:gap-4 w-full">
            <div className="flex-none w-[300px] relative z-20">
              <PodiumHorizontalCard user={top3[0]} rank={1} highlight />
            </div>
            <div className="flex justify-between gap-4 mt-[-1rem] lg:mt-0 w-full max-w-[640px]">
              <div className="flex-none w-[300px]"><PodiumHorizontalCard user={top3[1]} rank={2} /></div>
              <div className="flex-none w-[300px]"><PodiumHorizontalCard user={top3[2]} rank={3} /></div>
            </div>
          </div>
          
          <div className="mt-auto bg-black/40 backdrop-blur-md rounded-[30px] p-6 border border-white/10 shadow-xl">
             <div className="flex justify-between items-center text-blue-400 mb-2">
                <span className="font-bold text-lg text-white">Target Bulan Ini</span>
                <ArrowUp size={20} className="animate-bounce" />
             </div>
             <div className="flex justify-between items-end">
                <span className="text-5xl font-black text-white leading-none">89%</span>
                <span className="text-green-400 text-sm font-bold bg-green-400/10 px-3 py-1 rounded-full border border-green-400/20">↑ 12.5%</span>
             </div>
          </div>
        </div>

        <div className="w-full lg:w-[60%] flex flex-col bg-black/30 backdrop-blur-2xl rounded-[45px] border border-white/10 shadow-2xl overflow-hidden min-h-[250px]">
          <div className="bg-black/20 px-10 py-6 border-b border-white/10 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white/90">Peringkat Lanjutan</h2>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-full">
              <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
              {/* Fix typo text-yellow-580 di sini */}
              <span className="text-[10px] font-black text-yellow-500">Live Sync</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-hidden relative p-6">
            <motion.div animate={{ y: ["0%", "-50%"] }} transition={{ duration: (others.length + 1) * 4, repeat: Infinity, ease: "linear" }} className="flex flex-col gap-4">
              {[...others, { type: 'SEP' }, ...others].map((s, i) => {
                if ('type' in s) return <div key={i} className="py-8 flex items-center gap-4 opacity-20"><div className="h-px flex-1 bg-white" /><Timer size={14} /><div className="h-px flex-1 bg-white" /></div>;
                const surveyor = s as typeof initialSurveyors[0];
                return (
                  <div key={i} className="flex items-center justify-between bg-white/[0.04] p-4 rounded-[30px] border border-white/5 hover:bg-white/[0.08] transition-all group">
                    <div className="flex items-center gap-6">
                      <span className="text-3xl font-black text-white/10 w-8 text-center">{(i % (others.length + 1)) + 4}</span>
                      <div className="w-14 h-14 rounded-full border-2 border-white/10 overflow-hidden shrink-0 bg-black/20">
                        <img src={surveyor.foto} className="w-full h-full object-cover" alt={surveyor.nama} />
                      </div>
                      <div>
                        {/* Fix error \r\n di image_4ed8c1.jpg */}
                        <p className="text-xl font-semibold text-white leading-none mb-2">{surveyor.nama.trim()}</p>
                        <StarRating count={calculateStars(surveyor.tunggakanSekarang)} />
                      </div>
                    </div>
                    <div className="bg-black/40 px-8 py-2.5 rounded-2xl border border-white/5 min-w-[140px] text-center">
                      <span className="text-3xl font-black text-blue-400">{surveyor.tunggakanSekarang}</span>
                      <span className="ml-2 text-[10px] font-bold opacity-80 text-white">Tunggakan</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </main>

      <footer className="w-full bg-black/40 backdrop-blur-2xl border-t border-white/10 shrink-0 z-30">
        <div className="flex items-stretch h-16">
          <div className="bg-yellow-500 text-black flex items-center px-8 gap-3 z-10 shadow-[10px_0_20px_rgba(0,0,0,0.3)]">
            <Megaphone size={20} className="fill-black" />
            <span className="font-bold whitespace-nowrap">Informasi Penting</span>
          </div>
          <div className="flex-1 overflow-hidden flex items-center relative bg-black/20">
            <motion.div initial={{ x: "100%" }} animate={{ x: "-100%" }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="whitespace-nowrap flex gap-20 items-center">
              <span className="text-lg font-bold text-white/80 tracking-wide">Selesaikan tunggakan tepat waktu untuk pelayanan terbaik kepada masyarakat!</span>
              <div className="w-2 h-2 rounded-full bg-yellow-500" /><span className="text-lg font-bold text-white/80 tracking-wide">ATR/BPN Maju dan Modern, Melayani Profesional Terpercaya.</span>
              <div className="w-2 h-2 rounded-full bg-yellow-500" /><span className="text-lg font-bold text-white/80 tracking-wide">Jangan lupa update data pengukuran setiap hari di aplikasi resmi.</span>
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
            </motion.div>
          </div>
          <div className="px-10 flex items-center gap-4 border-l border-white/10 opacity-60">
            <Info size={16} />
            <p className="text-[10px] font-bold text-white">Data Terintegrasi <br /> Seksi 2 Kantah</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
