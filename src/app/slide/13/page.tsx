"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import { DollarSign, Cloud, Zap, TrendingDown } from "lucide-react";

export default function Slide13() {
  const strategies = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "冷啟動優化",
      desc: "Provisioned Concurrency vs 接受延遲",
      saving: "成本 +40% vs 延遲 +200ms",
      color: "text-yellow-400",
    },
    {
      icon: <TrendingDown className="w-6 h-6" />,
      title: "Right-sizing",
      desc: "根據實際使用調整記憶體配置",
      saving: "平均節省 30% 成本",
      color: "text-emerald-400",
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "混合架構",
      desc: "高頻固定 + 低頻 Serverless",
      saving: "最佳性價比組合",
      color: "text-cyan-400",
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
              FinOps 實踐
            </span>
            <span className="text-white">：效能與成本的對話</span>
          </h2>
          <p className="text-xl text-slate-400">以 Serverless 為例</p>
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
                <DollarSign className="w-6 h-6 text-emerald-400" />
                <span className="font-semibold text-emerald-400">FinOps 核心思維</span>
              </div>
              <p className="text-white text-lg mb-2">
                不是「省錢」，而是「讓每一分錢都有價值」
              </p>
              <p className="text-slate-400 text-sm">
                在資源有限下，做最聰明的工程取捨
              </p>
            </div>

            {strategies.map((item, index) => (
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
                  <p className="text-xs text-slate-500 font-mono">{item.saving}</p>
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
              title="Cost Explorer Dashboard"
              alt="AWS Cost Explorer 儀表板"
            />

            <div className="glass-effect rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">💡 實戰建議</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mt-2" />
                  <span>先跑起來，再優化。過早優化是萬惡之源</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                  <span>設定成本警報，讓數據說話</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mt-2" />
                  <span>定期 Review，成本優化是持續的過程</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
