"use client";

import { motion } from "framer-motion";
import { GitBranch, Circle, ArrowRight } from "lucide-react";

export default function Slide12() {
  const decisions = [
    {
      question: "需要即時處理？",
      yes: "考慮 WebSocket / SSE",
      no: "REST API 足矣",
    },
    {
      question: "流量可預測？",
      yes: "Container / VM",
      no: "Serverless 按需計費",
    },
    {
      question: "需要強一致性？",
      yes: "傳統 RDBMS",
      no: "NoSQL / 最終一致",
    },
  ];

  return (
    <div className="slide-container">
      <div className="w-full max-w-5xl mx-auto space-y-8">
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
            <span className="text-white">：為什麼這樣跑？</span>
          </h2>
        </motion.div>

        <motion.div
          className="glass-effect rounded-2xl p-8 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GitBranch className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <p className="text-xl text-white">
            代碼會膨脹，但<br />
            「<span className="text-emerald-400 font-bold">決定不寫什麼</span>」的能力不會
          </p>
        </motion.div>

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold text-slate-300 mb-4">技術選型決策樹</h3>
          
          {decisions.map((item, index) => (
            <motion.div
              key={index}
              className="glass-effect rounded-lg p-5"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.15 }}
            >
              <div className="flex items-center gap-4 mb-3">
                <Circle className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <span className="text-white font-medium">{item.question}</span>
              </div>
              <div className="ml-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 text-sm font-mono">YES →</span>
                  <span className="text-slate-300 text-sm">{item.yes}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-orange-400 text-sm font-mono">NO →</span>
                  <span className="text-slate-300 text-sm">{item.no}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="glass-effect rounded-lg p-6 max-w-2xl mx-auto border-l-4 border-purple-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-slate-300">
            💡 每個「不選擇」都是一個<span className="text-purple-400">有意識的決定</span>，
            <br />
            而不是「還沒做到」
          </p>
        </motion.div>
      </div>
    </div>
  );
}
