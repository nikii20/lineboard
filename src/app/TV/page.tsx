"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, ArrowUp, Star, Info, Megaphone } from 'lucide-react';
import { initialSurveyors, calculateStars } from '../lib/data';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
});

const StarRating = ({ count }: { count: number }) => (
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
    3: <Award size={16} className="text-white" />,
  };

  return (
    <div
      className={`relative w-full rounded-[35px] border ${
        highlight ? 'p-7' : 'p-5'
      } flex items-center gap-6 shadow-2xl overflow-hidden transition-all duration-500 
      ${
        highlight
          ? 'bg-[#1a5d34] border-yellow-500/40'
          : 'bg-[#144a29] border-white/10'
      }`}
    >
      <div
        className={`absolute top-0 right-0 px-4 py-1 rounded-bl-2xl font-black text-xl ${
          highlight ? 'bg-yellow-500 text-black' : 'bg-white/10 text-white/50'
        }`}
      >
        #{rank}
      </div>

      <div className="relative shrink-0">
        <div
          className={`w-16 h-16 rounded-full border-4 ${
            highlight
              ? 'border-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.4)]'
              : 'border-white/10'
          } overflow-hidden`}
        >
          <img src={user.foto} className="w-full h-full object-cover" />
        </div>
        <div
          className={`absolute -bottom-2 -right-1 rounded-full p-1.5 shadow-lg ${
            highlight ? 'bg-yellow-500' : 'bg-blue-500'
          }`}
        >
          {rankIcons[rank]}
        </div>
      </div>

      <div className="flex flex-col pt-3">
        <h3
          className={`text-xl font-bold mb-3 whitespace-nowrap ${
            highlight ? 'text-yellow-400' : 'text-white'
          }`}
        >
          {user.nama.trim()}
        </h3>
        <StarRating count={stars} />
        <div className="flex items-baseline gap-2 mt-2">
          <span
            className={`text-3xl font-black ${
              highlight ? 'text-yellow-400' : 'text-white'
            }`}
          >
            {user.tunggakanSekarang}
          </span>
          <span className="text-[10px] font-bold text-white">
            Tunggakan
          </span>
        </div>
      </div>
    </div>
  );
}

export default function TVLineboard() {
 const [data, setData] = useState(initialSurveyors);
  const [time, setTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(new Date());

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 🔥 LIVE SYNC DARI ADMIN
useEffect(() => {
  const loadData = () => {
    const saved = localStorage.getItem("leaderboard_data");
    if (saved) {
      setData(JSON.parse(saved));
    } else {
      setData(initialSurveyors);
    }
  };

  loadData();

  // listen perubahan dari Admin (tab lain)
  window.addEventListener("storage", loadData);

  // auto refresh tiap 2 detik (untuk jaga-jaga)
  const interval = setInterval(loadData, 2000);

  return () => {
    window.removeEventListener("storage", loadData);
    clearInterval(interval);
  };
}, []);

  const sortedData = [...data].sort(
    (a, b) => a.tunggakanSekarang - b.tunggakanSekarang
  );
  const top3 = sortedData.slice(0, 3);
  const others = sortedData.slice(3);
  const loopList = [...others, ...others];

  const formatDate = (date: Date) =>
    date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

  const formatTime = (date: Date) =>
    date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }) + " WITA";

  return (
   <div
  className={`${poppins.className} 
              min-h-screen lg:h-screen 
              w-full 
              overflow-y-auto lg:overflow-hidden 
              flex flex-col text-white`}
      style={{
        background:
          'radial-gradient(circle at center, #008f44 0%, #004d26 60%, #002b16 100%)',
      }}
    >
      {/* HEADER */}
      <header className="w-full px-4 lg:px-10 py-4 lg:py-6 flex flex-col lg:flex-row gap-4 lg:gap-0 justify-between items-start lg:items-center bg-black/30 backdrop-blur-xl border-b border-white/10 shrink-0">
        <div className="flex items-center gap-6">
          <img src="/logo-kantah.png" className="w-16 h-16 object-contain" />
          <div>
            <h1 className="text-3xl font-bold leading-none">
              KEMENTERIAN ATR/BPN
            </h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="bg-yellow-500 text-black text-xs font-black px-3 py-1 rounded">
                LIVE
              </span>
              <p className="text-lg opacity-80">
                Seksi Survei dan Pemetaan - Leaderboard Petugas
              </p>
            </div>
          </div>
        </div>
<div className="flex justify-between items-center w-full max-w-md mx-auto lg:max-w-none lg:mx-0 lg:w-auto gap-6">
          <div className="lg:border-r border-white/20 lg:pr-10 text-center">
            <span className="text-xs opacity-70">
              Total Surveyor Aktif
            </span>
            <div className="text-4xl font-black text-blue-400">
              {data.length}
              <span className="text-sm text-white opacity-60 ml-2">
                Surveyor
              </span>
            </div>
          </div>

          <div className="text-center lg:text-right">
            {mounted && time ? (
              <>
                <h2 className="text-2xl font-black text-yellow-400">
                  {formatDate(time)}
                </h2>
                <p className="text-xl font-mono opacity-80">
                  {formatTime(time)}
                </p>
              </>
            ) : (
              <div className="h-12 w-40 bg-white/10 rounded animate-pulse" />
            )}
          </div>
        </div>
      </header>

      {/* MAIN */}
     <main className="flex-1 flex flex-col lg:flex-row p-4 lg:p-8 gap-5 min-h-0 overflow-hidden items-stretch">
        {/* LEFT */}
        <div className="w-full lg:w-[45%] h-full flex flex-col">
          <div className="flex flex-col gap-6 h-full justify-between overflow-x-auto">

            <div className="flex flex-col gap-3">
  {/* wrap first place so it’s same width as each grid item and centered */}
  <div className="mx-auto">
    <PodiumHorizontalCard user={top3[0]} rank={1} highlight />
  </div>
  
  <div className="grid grid-cols-2 gap-3">
    <PodiumHorizontalCard user={top3[1]} rank={2} />
    <PodiumHorizontalCard user={top3[2]} rank={3} />
  </div>
</div>

            <div className="bg-black/40 backdrop-blur-md rounded-[35px] p-6 border border-white/10 shadow-xl flex-1 flex items-center">
              <div className="flex justify-between  items-center w-full">
                {/* left: label + big number */}
                <div className="flex flex-col ">
                  <span className="font-bold text-lg mb-3">
                    Target Bulan Ini
                  </span>
                  <span className="text-5xl font-black">
                    89%
                  </span>
                </div>

                {/* right: arrow + delta */}
                <div className="flex flex-col items-center">
                  <ArrowUp size={20} className="text-blue-400 mb-3 animate-bounce" />
                  <span className="text-green-400 text-sm font-bold bg-green-400/10 px-4 py-1 rounded-full border border-green-400/20 mt-2">
                    12.5%
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT */}
       <div className="w-full lg:w-[60%]  flex flex-col bg-black/30 backdrop-blur-2xl rounded-3xl lg:rounded-[45px] border border-white/10 shadow-2xl overflow-hidden min-h-0">

          <div className="bg-black/20 px-10 py-6 border-b border-white/10 flex justify-between items-center shrink-0">
            <h2 className="text-xl font-bold text-white/90">
              Peringkat Lanjutan
            </h2>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-full">
              <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
              <span className="text-[10px] font-black text-yellow-500">
                Live Sync
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-hidden relative p-6 pb-24 h-full lg:h-auto">    
            {/* MOBILE: Animated loop - show multiple items */}
            <motion.div
              className="lg:hidden flex flex-col gap-4 h-80"
              animate={{ y: ['0%', '-50%'] }}
              transition={{
                duration: others.length * 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
  {loopList.map((surveyor, i) => {

    const index = i % others.length

    return (
      <React.Fragment key={i}>
        
        {/* ITEM */}
        <div className="flex items-center justify-between bg-white/[0.04] p-1.5 lg:p-4 rounded-lg lg:rounded-[30px] gap-2 lg:gap-0 border border-white/5">
          
          <div className="flex items-center gap-2 lg:gap-6">
            
            <span className="text-sm lg:text-3xl font-black text-white/10 w-6 lg:w-8 text-center">
              {index + 4}
            </span>

            <div className="w-8 h-8 lg:w-14 lg:h-14 rounded-full border-2 border-white/10 overflow-hidden">
              <img src={surveyor.foto} className="w-full h-full object-cover" />
            </div>

            <div>
              <p className="text-xs lg:text-xl font-semibold text-white mb-0.5 lg:mb-2">
                {surveyor.nama.trim()}
              </p>
              <StarRating count={calculateStars(surveyor.tunggakanSekarang)} />
            </div>

          </div>

          <div className="bg-black/40 px-2 lg:px-8 py-1.5 lg:py-2.5 rounded-lg lg:rounded-2xl border border-white/5 min-w-fit lg:min-w-[140px] text-center">
            <span className="text-sm lg:text-3xl font-black text-blue-400">
              {surveyor.tunggakanSekarang}
            </span>
            <span className="ml-1 lg:ml-2 text-[8px] lg:text-[10px] font-bold text-white">
              Tunggakan
            </span>
          </div>

        </div>

      </React.Fragment>
    )

  })}
</motion.div>

            {/* DESKTOP (TV): Show animated loop */}
            <motion.div
              className="hidden lg:flex flex-col gap-4"
              animate={{ y: ['0%', '-50%'] }}
              transition={{
                duration: others.length * 5,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
  {loopList.map((surveyor, i) => {

    const index = i % others.length

    return (
      <React.Fragment key={i}>
        
        {/* ITEM */}
        <div className="flex items-center justify-between bg-white/[0.04] p-1.5 lg:p-4 rounded-lg lg:rounded-[30px] gap-2 lg:gap-0 border border-white/5">
          
          <div className="flex items-center gap-2 lg:gap-6">
            
            <span className="text-sm lg:text-3xl font-black text-white/10 w-6 lg:w-8 text-center">
              {index + 4}
            </span>

            <div className="w-8 h-8 lg:w-14 lg:h-14 rounded-full border-2 border-white/10 overflow-hidden">
              <img src={surveyor.foto} className="w-full h-full object-cover" />
            </div>

            <div>
              <p className="text-xs lg:text-xl font-semibold text-white mb-0.5 lg:mb-2">
                {surveyor.nama.trim()}
              </p>
              <StarRating count={calculateStars(surveyor.tunggakanSekarang)} />
            </div>

          </div>

          <div className="bg-black/40 px-2 lg:px-8 py-1.5 lg:py-2.5 rounded-lg lg:rounded-2xl border border-white/5 min-w-fit lg:min-w-[140px] text-center">
            <span className="text-sm lg:text-3xl font-black text-blue-400">
              {surveyor.tunggakanSekarang}
            </span>
            <span className="ml-1 lg:ml-2 text-[8px] lg:text-[10px] font-bold text-white">
              Tunggakan
            </span>
          </div>

        </div>

        {/* DIVIDER SAAT LOOP SELESAI */}
        {index === others.length - 1 && (
          <div className="relative flex items-center my-6">
            <div className="flex-1 h-px bg-white/20" />
            <div className="w-3 h-3 rounded-full border border-white/30 mx-4 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
            </div>
            <div className="flex-1 h-px bg-white/20" />
          </div>
        )}

      </React.Fragment>
    )

  })}
</motion.div>

          </div>
        </div>
      </main>

      {/* ================= FOOTER ================= */}
<footer className="w-full bg-black/40 backdrop-blur-2xl border-t border-white/10 shrink-0">
  <div className="flex items-stretch h-16">

    {/* KIRI */}
    <div className="bg-yellow-500 text-black flex items-center px-8 gap-3 shadow-lg">
      <Megaphone size={20} />
      <span className="font-bold whitespace-nowrap">
        Informasi Penting
      </span>
    </div>

    {/* RUNNING TEXT */}
    <div className="flex-1 overflow-hidden flex items-center bg-black/20">
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: "-100%" }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="whitespace-nowrap flex gap-20 items-center"
      >
        <span className="text-lg font-bold opacity-80 text-center">
          Selesaikan tunggakan tepat waktu untuk pelayanan terbaik kepada masyarakat!
        </span>

        <div className="w-2 h-2 rounded-full bg-yellow-500" />

        <span className="text-lg font-bold opacity-80">
          ATR/BPN Maju dan Modern, Melayani Profesional Terpercaya.
        </span>
      </motion.div>
    </div>

    {/* KANAN */}
    <div className="px-10 flex items-center border-l border-white/10 opacity-60">
      <Info size={16} />
      <p className="text-xs font-bold ml-2">
        Data Terintegrasi <br /> Seksi 2 Kantah
      </p>
    </div>

  </div>
</footer>

    </div>
  );
}