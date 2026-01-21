"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";

export default function Slide3() {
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              導航術
            </span>
            <span className="text-white">：Product Hunt 作為「想法實驗室」</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            為什麼開發者該刷 PH？觀測「問題與對價關係」
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="space-y-3">
            <ImageCard
              title="Product Hunt 產品首頁"
              alt="Product Hunt 產品首頁截圖"
            />
            <p className="text-sm text-slate-500 text-center font-mono">
              產品標題與 One-liner 展示
            </p>
          </div>

          <div className="space-y-3">
            <ImageCard
              title="評論區討論"
              alt="Product Hunt 評論區截圖"
            />
            <p className="text-sm text-slate-500 text-center font-mono">
              使用者抱怨與需求標記
            </p>
          </div>
        </motion.div>

        <motion.div
          className="glass-effect rounded-lg p-6 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">💡</div>
            <div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-2">關鍵觀察點</h3>
              <ul className="text-slate-300 space-y-1">
                <li>• 使用者願意為什麼問題付費？</li>
                <li>• 競品的優劣勢在評論中暴露</li>
                <li>• 市場驗證的第一手資料</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
