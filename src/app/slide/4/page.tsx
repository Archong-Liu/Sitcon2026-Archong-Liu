"use client";

import { motion } from "framer-motion";
import { Compass, Target, Lightbulb, ArrowRight } from "lucide-react";

export default function Slide4() {
  const points = [
    {
      icon: <Compass className="w-6 h-6" />,
      title: "Founders/開發者發布首站",
      desc: "不從理論出發，直接觀察市場驗證",
      color: "bg-cyan-500/20 text-cyan-400",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "觀察問題與解方",
      desc: "每個產品都是一個「假設 → 驗證」的實驗",
      color: "bg-purple-500/20 text-purple-400",
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "學習對價關係",
      desc: "什麼問題值得被解決？使用者願意付多少？",
      color: "bg-orange-500/20 text-orange-400",
    },
  ];

  return (
    <div className="slide-container">
      <div className="w-full max-w-5xl mx-auto space-y-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              導航術
            </span>
            <span className="text-white">：Product Hunt 作為「想法實驗室」</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            PH 作為「真實體驗」的起點
          </p>
        </motion.div>

        <motion.div
          className="glass-effect rounded-xl p-8 max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500 to-red-500">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">為什麼是 Product Hunt？</h3>
              <p className="text-slate-400">每天都有新產品上線，是觀察市場的最佳窗口</p>
            </div>
          </div>

          <div className="space-y-4">
            {points.map((point, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.15 }}
              >
                <div className={`p-2 rounded-lg ${point.color}`}>
                  {point.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-white mb-1">
                    {point.title}
                  </h4>
                  <p className="text-slate-400 text-sm">{point.desc}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-600 mt-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <div className="glass-effect rounded-lg px-6 py-4 border-l-4 border-cyan-500">
            <p className="text-slate-300">
              <span className="text-cyan-400 font-semibold">核心觀點：</span>
              與其閉門造車，不如先看看別人造了什麼車
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
