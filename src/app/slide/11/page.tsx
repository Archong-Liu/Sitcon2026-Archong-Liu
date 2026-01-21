"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import { Code, Shield, Cpu, RefreshCw, Globe } from "lucide-react";

export default function Slide11() {
  const techDetails = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "精準標點符號辨識",
      desc: "自動加入逗號、句號，提升文本可讀性",
      color: "text-cyan-400",
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "高可靠 Retry 機制",
      desc: "確保每次語音指令都能被正確接收與處理",
      color: "text-purple-400",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "即時線上處理",
      desc: "低延遲語音轉文字，無縫串接工作流",
      color: "text-emerald-400",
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
            <span className="text-white">Case Study: </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Wispr Flow
            </span>
            <span className="text-white"> (二)</span>
          </h2>
          <p className="text-xl text-slate-400">工程築牆</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-effect rounded-lg p-6 border-l-4 border-blue-500">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-semibold text-blue-400">High Engineering Value (X 軸)</span>
              </div>
              <p className="text-slate-300">
                透過處理開發者專屬的細節需求，<br />
                累積競爭對手難以複製的工程價值
              </p>
            </div>

            {techDetails.map((item, index) => (
              <motion.div
                key={index}
                className="glass-effect rounded-lg p-5 flex items-start gap-4"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <div className={`${item.color} mt-1`}>{item.icon}</div>
                <div>
                  <h3 className={`font-semibold ${item.color} mb-1`}>{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ImageCard
              title="Wispr Flow - Developer Mode"
              alt="Wispr Flow 開發者模式"
            />

            <div className="glass-effect rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">🏰 工程護城河</h3>
              <div className="space-y-3">

                <div className="flex items-center gap-3">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-2 rounded-full" style={{ width: "75%" }} />
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">技術深度</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-emerald-400 to-cyan-500 h-2 rounded-full" style={{ width: "85%" }} />
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">複製難度</span>
                </div>
              </div>
            </div>

            <div className="text-center text-slate-500">
              <p>從 High Y → High X + High Y</p>
              <p className="text-emerald-400 font-semibold mt-1">🦄 進入獨角獸農場</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
