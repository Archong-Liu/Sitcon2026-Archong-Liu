"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import { Scale, Cloud, Server, DollarSign, Zap } from "lucide-react";

export default function Slide5() {
  const tradeoffs = [
    {
      icon: <Scale className="w-8 h-8" />,
      title: "規模 vs 成本",
      desc: "擴展能力與營運成本的永恆拉扯",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "雲端 vs 自建",
      desc: "便利性與控制權的取捨",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "效能 vs 開發速度",
      desc: "最佳化投入與上市時機",
      color: "from-orange-500 to-red-500",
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Trade-off 思維
            </span>
            <span className="text-white">：當代碼通膨後</span>
          </h2>
          <p className="text-xl text-slate-400">FinOps 的權衡、架構的選擇</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {tradeoffs.map((item, index) => (
              <motion.div
                key={index}
                className="glass-effect rounded-lg p-5 flex items-start gap-4 hover:border-slate-600 transition-colors"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className={`p-3 rounded-lg bg-gradient-to-br ${item.color} text-white`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}

            <motion.div
              className="glass-effect rounded-lg p-5 border-l-4 border-emerald-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold text-emerald-400">FinOps 核心</span>
              </div>
              <p className="text-slate-300 text-sm">
                不是「省錢」，而是「讓每一分錢都有價值」
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ImageCard
              title="Architecture Diagram"
              alt="系統架構圖"
            />

            <div className="glass-effect rounded-lg p-5">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Server className="w-5 h-5 text-cyan-400" />
                架構選擇考量
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                  Serverless vs Container：冷啟動容忍度
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-purple-400 rounded-full" />
                  Monolith vs Microservices：團隊規模與複雜度
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-pink-400 rounded-full" />
                  Multi-cloud vs Single-cloud：風險與成本
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
