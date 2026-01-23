"use client";

import { motion } from "framer-motion";
import { Workflow, Zap, CheckCircle2, ArrowRight, Image, Languages, Mic, Plus, Sparkles } from "lucide-react";

export default function Slide7() {
  const workflows = [
    {
      type: "more-convenient",
      typeLabel: "更方便",
      typeIcon: <Sparkles className="w-4 h-4" />,
      typeColor: "text-emerald-400",
      typeBg: "bg-emerald-500/20",
      before: "手動整理大量相片",
      after: "AI 自動分類 (人物/地點/事件)",
      tool: "Google Photos, iCloud Photos",
      icon: <Image className="w-5 h-5" />,
    },
    {
      type: "new-way",
      typeLabel: "新做法",
      typeIcon: <Plus className="w-4 h-4" />,
      typeColor: "text-purple-400",
      typeBg: "bg-purple-500/20",
      before: "查字典翻譯外文",
      after: "即時語音/文字翻譯",
      tool: "Google Translate, DeepL",
      icon: <Languages className="w-5 h-5" />,
    },
    {
      type: "new-way",
      typeLabel: "新做法",
      typeIcon: <Plus className="w-4 h-4" />,
      typeColor: "text-purple-400",
      typeBg: "bg-purple-500/20",
      before: "用鍵盤在寫prompt",
      after: "用語音和AI對話",
      tool: "Wispr Flow",
      icon: <Mic className="w-5 h-5" />,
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              觀察實戰 (二)
            </span>
            <span className="text-white">：工作流的軟體化</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            你的專案是在<span className="text-emerald-400 font-semibold">「把既有的做法變得更方便」</span>，
            還是在<span className="text-purple-400 font-semibold">「創造一個全新的做法」</span>？
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Workflow className="w-6 h-6 text-purple-400" />
                Workflow 轉化案例
              </h3>

              <div className="space-y-4">
                {workflows.map((item, index) => (
                  <motion.div
                    key={index}
                    className="p-5 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.15 }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold ${item.typeBg} ${item.typeColor}`}>
                        {item.typeIcon}
                        {item.typeLabel}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-slate-500 text-sm line-through">
                        {item.before}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-600" />
                      <span className="text-cyan-400 text-sm font-medium">
                        {item.after}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.icon}
                      <span className="text-slate-400 text-xs">{item.tool}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                「這可以用」的特徵
              </h3>

              <ul className="space-y-4">
                {[
                  "減少認知負擔，不用思考「下一步是什麼」",
                  "自動化重複動作，把時間還給創造",
                  "無縫整合現有工具，不強迫改變習慣",
                ].map((text, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <span className="w-2 h-2 mt-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex-shrink-0" />
                    {text}
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div
              className="glass-effect rounded-lg p-5 border-l-4 border-cyan-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="space-y-3">
                <p className="text-slate-300 text-sm">
                  <span className="text-cyan-400 font-semibold">關鍵洞察：</span>
                  好的工具不是「功能多」，而是「把一件事做到極致順暢」
                </p>
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-emerald-400 font-semibold mt-0.5">💡</span>
                  <div>
                    <span className="text-emerald-400 font-semibold">更方便：</span>
                    讓既有的工作流變得更快、更簡單（如照片分類）
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-purple-400 font-semibold mt-0.5">💡</span>
                  <div>
                    <span className="text-purple-400 font-semibold">新做法：</span>
                    創造全新的互動方式或解決方案（如語音控制）
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="glass-effect rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h4 className="text-lg font-semibold text-white">思考練習</h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                想想你的 Side Project：<br />
                它是在<span className="text-emerald-400 font-semibold">優化現有流程</span>，
                還是在<span className="text-purple-400 font-semibold">定義新方式</span>？
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
