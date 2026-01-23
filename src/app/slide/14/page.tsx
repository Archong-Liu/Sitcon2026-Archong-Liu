"use client";

import { motion } from "framer-motion";
import { Code, Trophy, Users, Lightbulb, Target, BookOpen } from "lucide-react";

export default function Slide14() {
  const goodJourney = [
    {
      icon: <Code className="w-5 h-5" />,
      title: "技術決策的深度",
      desc: "為什麼選這個架構？為什麼用這個演算法？",
      value: "面試時能展現思考深度",
      color: "text-blue-400",
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Trade-off 的藝術",
      desc: "時間 vs 品質，功能 vs 簡潔，每個選擇背後的理由",
      value: "展現工程判斷力",
      color: "text-emerald-400",
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "解決問題的過程",
      desc: "從問題定義到解決方案的完整思考鏈",
      value: "學習到系統性思考",
      color: "text-purple-400",
    },
  ];

  const niceExperience = [
    {
      icon: <Target className="w-5 h-5" />,
      title: "發現真實痛點",
      desc: "從觀察生活中的不便，到設計解決方案的過程",
      value: "培養產品敏感度",
      color: "text-orange-400",
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "用戶回饋的價值",
      desc: "學會聆聽用戶意見，迭代改進產品功能",
      value: "建立用戶中心思維",
      color: "text-purple-400",
    },
    {
      icon: <Trophy className="w-5 h-5" />,
      title: "產品上線的成就",
      desc: "看到別人使用你創造的工具，解決真實問題",
      value: "創造價值的喜悅",
      color: "text-pink-400",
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
              總結
            </span>
            <span className="text-white">：你的 Side Project 價值在哪？</span>
          </h2>
          <p className="text-xl text-slate-400">
            對學生開發者來說，Side Project 的真正價值
          </p>
        </motion.div>

        <motion.div
          className="glass-effect rounded-2xl p-8 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-4xl">🎯</span>
            <span className="text-2xl font-bold text-white">兩個主要目標</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="text-center">
              <div className="text-lg font-semibold text-blue-400 mb-2">面試時能講</div>
              <p className="text-slate-400 text-sm">技術決策的深度與思考</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-purple-400 mb-2">產品思維</div>
              <p className="text-slate-400 text-sm">用戶洞察與價值創造</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-effect rounded-lg p-6 border-l-4 border-blue-500">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🚀</span>
                <span className="font-semibold text-blue-400 text-lg">Good Journey</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">讓你的專案成為值得分享的故事</p>

              {goodJourney.map((item, index) => (
                <motion.div
                  key={index}
                  className="glass-effect rounded-lg p-4 mb-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color.replace("text-", "from-").replace("text-", "to-")} text-white flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-semibold ${item.color} mb-1`}>{item.title}</h4>
                      <p className="text-slate-300 text-sm mb-1">{item.desc}</p>
                      <p className="text-xs text-slate-500 italic">{item.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="glass-effect rounded-lg p-6 border-l-4 border-purple-500">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">✨</span>
                <span className="font-semibold text-purple-400 text-lg">Nice Value</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">開發過程中的收穫與成長</p>

              {niceExperience.map((item, index) => (
                <motion.div
                  key={index}
                  className="glass-effect rounded-lg p-4 mb-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color.replace("text-", "from-").replace("text-", "to-")} text-white flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-semibold ${item.color} mb-1`}>{item.title}</h4>
                      <p className="text-slate-300 text-sm mb-1">{item.desc}</p>
                      <p className="text-xs text-slate-500 italic">{item.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="glass-effect rounded-lg p-6 max-w-3xl mx-auto border-l-4 border-emerald-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <p className="text-slate-300 text-center">
            <span className="text-emerald-400 font-semibold">最終建議：</span>
            做 Side Project 時，多問自己「這個決策值不值得跟別人分享？」<br />
            如果答案是肯定的，你就走在對的路上
          </p>
        </motion.div>
      </div>
    </div>
  );
}