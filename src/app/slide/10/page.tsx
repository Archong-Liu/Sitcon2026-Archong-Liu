"use client";

import { motion } from "framer-motion";
import { Scale, Scissors, Target } from "lucide-react";

export default function Slide10() {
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
            <span className="text-white">不是，</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">
              不是技術用的夠新就有工程價值
            </span>
          </h2>
        </motion.div>

        <motion.div
          className="glass-effect rounded-2xl p-10 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Scale className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
          <p className="text-2xl md:text-4xl text-white leading-relaxed mb-4">
            工程價值 <span className="text-red-400">≠</span> 工程難度
          </p>
          <p className="text-xl text-slate-400">
            問題的解法是否「<span className="text-cyan-400 font-bold">足夠聰明</span>」
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="glass-effect rounded-lg p-6 border-l-4 border-red-500">
            <h3 className="text-lg font-semibold text-red-400 mb-4 flex items-center gap-2">
              <span className="text-2xl">❌</span>
              不是工程價值
            </h3>
            <ul className="text-slate-400 space-y-2">
              <li>• 用了最新的框架</li>
              <li>• 程式碼行數很多</li>
              <li>• 架構設計很複雜</li>
              <li>• 使用了很多技術</li>
            </ul>
          </div>

          <div className="glass-effect rounded-lg p-6 border-l-4 border-emerald-500">
            <h3 className="text-lg font-semibold text-emerald-400 mb-4 flex items-center gap-2">
              <span className="text-2xl">✅</span>
              真正的工程價值
            </h3>
            <ul className="text-slate-300 space-y-2">
              <li>• 解決了正確的問題</li>
              <li>• 可維護且可擴展</li>
              <li>• 成本效益最佳化</li>
              <li>• 有明確的技術護城河</li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="text-center">
            <Scissors className="w-10 h-10 text-purple-400 mx-auto mb-2" />
            <p className="text-sm text-slate-400">決定不寫什麼</p>
          </div>
          <div className="text-center">
            <Target className="w-10 h-10 text-cyan-400 mx-auto mb-2" />
            <p className="text-sm text-slate-400">專注核心功能</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
