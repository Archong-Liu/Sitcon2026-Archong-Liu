"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import { Code, Shield, Cpu, RefreshCw, Globe, Target } from "lucide-react";

export default function Slide12() {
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
          initial={{ opacity: 0, y: 0 }}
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
                initial={{ opacity: 0, x: 0 }}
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
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" />
                價值提升的軌跡
              </h3>
              <div className="relative">
                {/* 座標軸 */}
                <div className="w-full h-48 relative">
                  {/* X 軸 (工程價值) */}
                  <div className="absolute bottom-6 left-8 right-8 h-px bg-slate-600" />
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-slate-400">
                    工程價值 →
                  </div>

                  {/* Y 軸 (市場價值) */}
                  <div className="absolute left-8 top-4 bottom-6 w-px bg-slate-600" />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 text-xs text-slate-400 whitespace-nowrap">
                    市場價值 ↑
                  </div>

                  {/* 起始點 (High Y) */}
                  <div className="absolute left-24 top-12 w-4 h-4 bg-yellow-500 rounded-full shadow-lg">
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-yellow-400 whitespace-nowrap">
                      High Y
                    </span>
                  </div>

                  {/* 終點 (High X + High Y) */}
                  <div className="absolute right-12 top-12 w-4 h-4 bg-emerald-500 rounded-full shadow-lg">
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-emerald-400 whitespace-nowrap">
                      High X + High Y
                    </span>
                  </div>

                  {/* 箭頭 */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7"
                        refX="0" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                      </marker>
                    </defs>
                    <line x1="120" y1="52" x2="400" y2="52" stroke="#10b981" stroke-opacity="0.5" strokeWidth="3" markerEnd="url(#arrowhead)" />
                  </svg>
                </div>
              </div>
              <p className="text-center text-slate-400 text-sm mt-4">
                從市場切入到技術築牆的進程
              </p>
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
