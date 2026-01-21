"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import observabilityImage from "@/assets/Observability.png";
import { DollarSign, Cloud, Zap, TrendingDown, ScrollText, Gauge, Share2 } from "lucide-react";

export default function Slide13() {
  const observabilityPillars = [
    {
      icon: <ScrollText className="w-6 h-6" />,
      title: "Log (日誌)",
      desc: "記錄系統事件，追蹤用戶行為路徑",
      purpose: "了解「發生了什麼」",
      color: "text-red-400",
    },
    {
      icon: <Gauge className="w-6 h-6" />,
      title: "Metric (指標)",
      desc: "量化系統性能，監控關鍵健康數據",
      purpose: "了解「系統表現如何」",
      color: "text-blue-400",
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: "Trace (追蹤)",
      desc: "跨服務請求追蹤，定位問題根源",
      purpose: "了解「為何發生此問題」",
      color: "text-purple-400",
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
              產品上線之後
            </span>
            <span className="text-white">：你的「營運思維」是？</span>
          </h2>
          <p className="text-xl text-slate-400">從 Observability 建立用戶信任</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-effect rounded-lg p-6 border-l-4 border-emerald-500">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-semibold text-emerald-400">營運思維核心</span>
              </div>
              <p className="text-white text-lg mb-2">
                從「跑起來」到「穩定運行，持續成長」
              </p>
              <p className="text-slate-400 text-sm">
                數據是了解用戶與產品的唯一客觀基礎
              </p>
            </div>

            {observabilityPillars.map((item, index) => (
              <motion.div
                key={index}
                className="glass-effect rounded-lg p-5 flex items-start gap-4"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <div className={`${item.color} mt-1`}>{item.icon}</div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${item.color} mb-1`}>{item.title}</h3>
                  <p className="text-slate-300 text-sm mb-2">{item.desc}</p>
                  <p className="text-xs text-slate-500 font-mono">{item.purpose}</p>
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
              src={observabilityImage}
              title="Observability Dashboard"
              alt="Observability Dashboard 儀表板"
            />

            <div className="glass-effect rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">💡 實戰建議</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mt-2" />
                  <span>埋點與日誌標準化：確保數據有價值，而非雜訊</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                  <span>建立關鍵指標儀表板：一眼洞悉產品健康與用戶體驗</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mt-2" />
                  <span>培養用戶回饋循環：從數據到人，不斷迭代改進</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
