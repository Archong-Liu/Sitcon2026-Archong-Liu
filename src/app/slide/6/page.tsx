"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import PHscreenshot1 from "@/assets/PHscreenshot1.png";
import { Eye, MessageSquare, ThumbsUp, AlertCircle } from "lucide-react";

export default function Slide6() {
  const observations = [
    {
      icon: <Eye className="w-5 h-5" />,
      text: "產品的 One-liner 如何吸引注意",
      highlight: "第一印象",
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      text: "評論區的真實回饋與抱怨",
      highlight: "痛點挖掘",
    },
    {
      icon: <ThumbsUp className="w-5 h-5" />,
      text: "Upvote 數量反映市場共鳴",
      highlight: "驗證信號",
    },
    {
      icon: <AlertCircle className="w-5 h-5" />,
      text: "使用者提出的改進建議",
      highlight: "迭代方向",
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              觀察實戰 (一)
            </span>
            <span className="text-white">：價值是怎麼被描述的？</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Founders, Project Owners 怎麼證明價值？
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ImageCard
              src={PHscreenshot1}
              title="Product Hunt 產品頁面"
              alt="Product Hunt 產品介紹截圖"
            />
            <p className="text-sm text-slate-500 text-center font-mono">
              產品介紹頁：標題、描述、功能截圖
            </p>
          </motion.div>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Eye className="w-6 h-6 text-cyan-400" />
                觀察重點
              </h3>

              <div className="space-y-3">
                {observations.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-300 text-sm">{item.text}</p>
                    </div>
                    <span className="px-2 py-1 rounded text-xs font-medium bg-slate-700 text-slate-300">
                      {item.highlight}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              className="glass-effect rounded-lg p-4 border-l-4 border-purple-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <p className="text-slate-300 text-sm">
                <span className="text-purple-400 font-semibold">Pro Tip：</span>
                評論區比產品介紹更有價值——那裡藏著未被滿足的需求
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
