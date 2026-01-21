"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ImageCard from "@/components/ImageCard";

export default function Slide4() {
  const [activePoint, setActivePoint] = useState<number | null>(null);

  const matrixPoints = [
    { x: 20, y: 80, label: "語音轉文字", desc: "解決懶得打字的痛點" },
    { x: 40, y: 60, label: "多語言支援", desc: "擴大使用者群" },
    { x: 60, y: 40, label: "上下文理解", desc: "提升轉換準確度" },
    { x: 80, y: 20, label: "camelCase 變數", desc: "開發者專屬痛點" },
  ];

  return (
    <div className="slide-container">
      <div className="w-full max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-white">Case Study: </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Wispr Flow
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div
            className="glass-effect rounded-lg p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-slate-300 mb-4">工程與市場矩陣</h3>
            
            <div className="relative aspect-square bg-slate-900/50 rounded-lg p-4">
              <div className="absolute left-8 top-4 bottom-4 w-px bg-gradient-to-b from-cyan-500 to-transparent" />
              <div className="absolute left-4 bottom-8 right-4 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
              
              <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-xs text-slate-500 whitespace-nowrap">
                市場價值 ↑
              </div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-slate-500">
                工程複雜度 →
              </div>

              {matrixPoints.map((point, index) => (
                <motion.div
                  key={index}
                  className="absolute cursor-pointer"
                  style={{ left: `${point.x}%`, bottom: `${point.y}%` }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  onMouseEnter={() => setActivePoint(index)}
                  onMouseLeave={() => setActivePoint(null)}
                >
                  <div
                    className={`w-4 h-4 rounded-full transition-all duration-300 ${
                      activePoint === index
                        ? "bg-cyan-400 scale-150 shadow-lg shadow-cyan-400/50"
                        : "bg-purple-500"
                    }`}
                  />
                  {activePoint === index && (
                    <motion.div
                      className="absolute left-6 bottom-0 bg-slate-800 rounded px-3 py-2 text-xs whitespace-nowrap z-10"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <div className="font-semibold text-cyan-400">{point.label}</div>
                      <div className="text-slate-400">{point.desc}</div>
                    </motion.div>
                  )}
                </motion.div>
              ))}

              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.path
                  d={`M ${20}% ${100 - 80}% Q ${40}% ${100 - 60}%, ${60}% ${100 - 40}% T ${80}% ${100 - 20}%`}
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 0.8 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ImageCard
              title="Wispr Flow Demo"
              alt="Wispr Flow 產品介面"
            />

            <div className="glass-effect rounded-lg p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white">論點分析</h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <div className="text-cyan-400 font-medium">Y 軸起點</div>
                    <div className="text-slate-400 text-sm">語音轉文字 - 解決懶得打字的痛點</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🔄</span>
                  <div>
                    <div className="text-purple-400 font-medium">X 軸迭代</div>
                    <div className="text-slate-400 text-sm">
                      在解決「camelCase 變數名」等開發者痛點中積累工程價值
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
