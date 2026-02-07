"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Next.js + TypeScript Grand Romantic Surprise Page
export default function Home(){
  const [accepted, setAccepted] = useState<boolean>(false);
  const [noPosition, setNoPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const moveNoButton = (): void => {
    // Move the NO button randomly so it cannot be clicked easily (works on mobile too)
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;
    setNoPosition({ x, y });
  };

  // Celebration Page
  if (accepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center overflow-hidden relative bg-gradient-to-b from-pink-200 via-rose-300 to-red-400">
        {/* Floating hearts background */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 1, 0] }}
            transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5 }}
            className="absolute text-2xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            ❤️
          </motion.div>
        ))}

        {/* Firework sparkles */}
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={`spark-${i}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.8, 0],
              x: Math.random() * 800 - 400,
              y: Math.random() * 500 - 250,
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: Math.random() * 2 }}
            className="absolute w-3 h-3 rounded-full bg-white"
            style={{ top: "50%", left: "50%" }}
          />
        ))}

        <motion.h1
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold text-gray-800 drop-shadow-lg"
          style={{fontFamily:"emoji"}}
        >
          Happy Rose Day 🌹
        </motion.h1>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, type: "spring" }}
          className="text-[140px] md:text-[200px] mt-6"
        >
          🌹
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-6 text-xl md:text-3xl text-white max-w-2xl leading-relaxed font-medium drop-shadow"
        >
          Happy rose day thangooo!🌹💖
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-6 text-xl md:text-3xl text-white max-w-2xl leading-relaxed font-medium drop-shadow"
        >
          Mama Oorla illadhadhaala nerla kudukka mudila🫂 . but kaadhal manasula irundha podhadhaa?💑 i love you dear 🫂
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-6 bg-gray-200 rounded-full px-4 text-xl md:text-3xl text-white max-w-2xl leading-relaxed font-medium drop-shadow"
        >
        💋💋💋💋💋
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-6 text-xl md:text-3xl text-white max-w-2xl leading-relaxed font-medium drop-shadow"
        >
        nandriiiii
        </motion.p>
      </div>
    );
  }

  // Proposal Page
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-rose-100 via-pink-200 to-rose-300 text-center p-6 relative overflow-hidden">
      {/* Soft floating hearts */}
      {[...Array(20)].map((_, i) => (
        <>
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 1, 0] }}
          transition={{ duration: 7 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }}
          className="absolute text-xl "
          style={{ left: `${Math.random() * 100}%` ,color:"#ff009d"}}
        >
          Amulu🫂
        </motion.div>
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 1, 0] }}
          transition={{ duration: 7 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }}
          className="absolute text-xl "
          style={{ left: `${Math.random() * 100}%` ,color:"#ff00d4",fontFamily:"emoji"}}
        >
          Odukki💖
        </motion.div>
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 1, 0] }}
          transition={{ duration: 7 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }}
          className="absolute text-xl "
          style={{ left: `${Math.random() * 100}%` ,color:"#ff0400",fontFamily:"ui-monospace"}}
        >
          wife💑
        </motion.div>
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 1, 0] }}
          transition={{ duration: 7 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }}
          className="absolute text-xl text-red-500"
          style={{ left: `${Math.random() * 100}%` }}
        >
          Yawsira💋
        </motion.div>
        </>
        
        
      ))}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-4xl font-extrabold mb-12 text-rose-700 drop-shadow"
      >
        Oiii Isu Maharaani👸
      </motion.h1>

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-6xl font-extrabold mb-12 text-rose-700 drop-shadow"
      >
        Will you marry me? 💍
      </motion.h1>

      <div className="flex gap-8 items-center relative z-10">
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setAccepted(true)}
          className="px-10 py-4 bg-rose-600 text-white rounded-2xl shadow-2xl text-xl font-bold"
        >
          Yes ❤️
        </motion.button>

        <motion.button
          animate={{ x: noPosition.x, y: noPosition.y }}
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          onClick={moveNoButton}
          className="px-10 py-4 bg-gray-700 text-white rounded-2xl shadow-lg text-xl font-bold cursor-not-allowed"
        >
          No 😄
        </motion.button>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 text-lg font-bold text-gray-800"
      >
        [Un manasula irukuradha mattum thaan unnala touch panna mudiyum 😌]
      </motion.p>
    </div>
  );
}
