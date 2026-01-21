"use client";

import { motion } from "framer-motion";
import MatrixBackground from "@/components/MatrixBackground";

export default function Slide1() {
  return (
    <div className="slide-container relative overflow-hidden">
      <MatrixBackground />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
              從 Product Hunt 看
            </span>
            <br />
            <span className="text-white">
              連簡報都能 Vibe Code 的現在
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              什麼 Side Project 算有料？
            </span>
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12"
        >
          <span className="text-slate-500 text-lg font-mono">
            SITCON 2026 Speaker @Archong-Liu
          </span>
        </motion.div>
      </div>
    </div>
  );
}
