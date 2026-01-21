"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Slide2() {
  return (
    <div className="slide-container">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full blur-md opacity-75 animate-pulse" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-slate-800">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                <svg
                  className="w-24 h-24 text-slate-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
              劉國強
            </h2>
            <p className="text-xl text-cyan-400 font-mono">@ArchongLiu</p>
          </div>

          <div className="space-y-4">
            <div className="glass-effect rounded-lg p-4">
              <h3 className="text-sm text-slate-400 mb-1">背景</h3>
              <p className="text-white">
                國立台灣科技大學 資訊工程系
                <span className="text-slate-500 text-sm block">(原應用外語系)</span>
              </p>
            </div>

            <div className="glass-effect rounded-lg p-4">
              <h3 className="text-sm text-slate-400 mb-1">經歷</h3>
              <ul className="text-white space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                  AWS Community Day Workshop Leader
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                  IThome 鐵人賽
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {["#FinOps", "#CloudNative", "#鬼轉"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm font-mono rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
