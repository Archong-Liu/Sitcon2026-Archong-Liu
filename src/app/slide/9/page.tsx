"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Slide9() {
  const [activeQuadrant, setActiveQuadrant] = useState<number | null>(null);

  const quadrants = [
    {
      id: 1,
      name: "獨角獸農場",
      position: "top-right",
      x: "High",
      y: "High",
      desc: "高技術難度且具備產業規模潛力的專案",
      color: "from-emerald-500 to-cyan-500",
      textColor: "text-emerald-400",
      emoji: "🦄",
    },
    {
      id: 2,
      name: "快速變現區",
      position: "top-left",
      x: "Low",
      y: "High",
      desc: "技術簡單但精準打中痛點，具備高對價價值的專案",
      color: "from-yellow-500 to-orange-500",
      textColor: "text-yellow-400",
      emoji: "💰",
    },
    {
      id: 3,
      name: "技術練功房",
      position: "bottom-right",
      x: "High",
      y: "Low",
      desc: "追求極致技術細節，但暫時沒有大眾市場需求的專案",
      color: "from-blue-500 to-purple-500",
      textColor: "text-blue-400",
      emoji: "🔬",
    },
    {
      id: 4,
      name: "程式碼墳場",
      position: "bottom-left",
      x: "Low",
      y: "Low",
      desc: "兩邊都不沾，大家都能 Vibe 出來的重複輪子",
      color: "from-slate-500 to-slate-700",
      textColor: "text-slate-500",
      emoji: "💀",
    },
  ];

  return (
    <div className="slide-container">
      <div className="w-full max-w-6xl mx-auto space-y-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              什麼 Side Project 值得你爆肝？
            </span>
            <span className="text-white"> (價值四象限)</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div
            className="glass-effect rounded-lg p-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-square">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-600" />
              <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-600" />

              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 -rotate-90 text-sm text-slate-400 whitespace-nowrap">
                市場價值 ↑
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 text-sm text-slate-400">
                工程價值 →
              </div>

              {quadrants.map((q, index) => {
                const positions: Record<string, string> = {
                  "top-right": "top-2 right-2",
                  "top-left": "top-2 left-2",
                  "bottom-right": "bottom-8 right-2",
                  "bottom-left": "bottom-8 left-2",
                };
                return (
                  <motion.div
                    key={q.id}
                    className={`absolute ${positions[q.position]} w-[45%] h-[42%] rounded-lg bg-gradient-to-br ${q.color} p-4 cursor-pointer transition-all duration-300 ${
                      activeQuadrant === index ? "scale-105 shadow-xl z-10" : "opacity-80 hover:opacity-100"
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    onMouseEnter={() => setActiveQuadrant(index)}
                    onMouseLeave={() => setActiveQuadrant(null)}
                  >
                    <div className="text-2xl mb-1">{q.emoji}</div>
                    <div className="text-white font-bold text-sm md:text-base">{q.name}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-effect rounded-lg p-4">
              <h3 className="text-sm text-slate-400 mb-2">X 軸：工程價值</h3>
              <p className="text-white">架構穩定、FinOps 成本、技術深度</p>
            </div>
            <div className="glass-effect rounded-lg p-4">
              <h3 className="text-sm text-slate-400 mb-2">Y 軸：市場價值</h3>
              <p className="text-white">解決問題、對價關係、成長潛力</p>
            </div>

            {activeQuadrant !== null && (
              <motion.div
                className={`glass-effect rounded-lg p-5 border-l-4 ${quadrants[activeQuadrant].textColor.replace("text-", "border-")}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{quadrants[activeQuadrant].emoji}</span>
                  <span className={`font-bold ${quadrants[activeQuadrant].textColor}`}>
                    {quadrants[activeQuadrant].name}
                  </span>
                </div>
                <p className="text-slate-300 text-sm">{quadrants[activeQuadrant].desc}</p>
              </motion.div>
            )}

            {activeQuadrant === null && (
              <div className="glass-effect rounded-lg p-5 text-center text-slate-500">
                👆 Hover 象限查看詳情
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
