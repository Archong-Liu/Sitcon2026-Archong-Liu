"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import workflowImage from "@/assets/workflow.png";
import { Workflow, Zap, CheckCircle2, ArrowRight, Image, Languages, Home } from "lucide-react";

export default function Slide6() {
  const workflows = [
    {
      before: "手動整理大量相片",
      after: "AI 自動分類 (人物/地點/事件)",
      tool: "Google Photos, iCloud Photos",
      icon: <Image className="w-5 h-5" />,
    },
    {
      before: "查字典翻譯外文",
      after: "即時語音/文字翻譯",
      tool: "Google Translate, DeepL",
      icon: <Languages className="w-5 h-5" />,
    },
    {
      before: "逐一控制家電開關",
      after: "語音/自動化情境控制",
      tool: "Google Home, Apple HomeKit",
      icon: <Home className="w-5 h-5" />,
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              觀察實戰 (二)
            </span>
            <span className="text-white">：工作流的軟體化</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            觀察那些讓人覺得「這可以用」的軟體
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Workflow className="w-6 h-6 text-purple-400" />
                Workflow 轉化案例
              </h3>

              <div className="space-y-4">
                {workflows.map((item, index) => (
                  <motion.div
                    key={index}
                    className="p-4 rounded-lg bg-slate-800/50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.15 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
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

            <motion.div
              className="glass-effect rounded-lg p-4 border-l-4 border-cyan-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <p className="text-slate-300 text-sm">
                <span className="text-cyan-400 font-semibold">關鍵洞察：</span>
                好的工具不是「功能多」，而是「把一件事做到極致順暢」
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <ImageCard
              src={workflowImage}
              title="Workflow 自動化示意"
              alt="工作流軟體化截圖"
            />

            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                「這可以用」的特徵
              </h3>

              <ul className="space-y-3">
                {[
                  "減少認知負擔，不用思考「下一步是什麼」",
                  "自動化重複動作，把時間還給創造",
                  "無縫整合現有工具，不強迫改變習慣",
                ].map((text, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3 text-slate-300 text-sm"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <span className="w-2 h-2 mt-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex-shrink-0" />
                    {text}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
