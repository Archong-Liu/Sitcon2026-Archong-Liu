"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import { LogIn, ArrowRight, CheckCircle, Smartphone, Key, Mail } from "lucide-react";

export default function Slide7() {
  const loginSteps = [
    {
      step: 1,
      title: "一鍵登入",
      desc: "點擊 Google/Facebook 按鈕",
      icon: <Smartphone className="w-6 h-6" />,
      color: "bg-blue-500/20 text-blue-400",
    },
    {
      step: 2,
      title: "自動跳轉",
      desc: "無需輸入帳號密碼",
      icon: <ArrowRight className="w-6 h-6" />,
      color: "bg-purple-500/20 text-purple-400",
    },
    {
      step: 3,
      title: "立即使用",
      desc: "登入後直接進入服務",
      icon: <CheckCircle className="w-6 h-6" />,
      color: "bg-green-500/20 text-green-400",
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-500">
              體驗至上
            </span>
            <span className="text-white">：不需要強調 UX</span>
          </h2>
          <p className="text-xl text-slate-400 mb-2">
            但要「好用」——以登入流程為例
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
              title="登入流程示意"
              alt="登入流程圖片"
            />

            <div className="glass-effect rounded-lg p-4 border-l-4 border-blue-500">
              <div className="flex items-center gap-2 mb-2">
                <Key className="w-4 h-4 text-blue-400" />
                <span className="text-blue-400 font-medium">傳統註冊 vs OAuth 登入</span>
              </div>
              <div className="text-slate-300 text-sm space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500">❌ 傳統：</span>
                  <span>填寫表單 → 驗證郵件 → 設定密碼 → 重新登入</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400">✅ OAuth：</span>
                  <span>點擊按鈕 → 授權 → 完成</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="glass-effect rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <LogIn className="w-8 h-8 text-pink-400" />
                <h3 className="text-xl font-semibold text-white">OAuth 登入流程</h3>
              </div>

              <div className="space-y-4">
                {loginSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.15 }}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold text-white">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`p-2 rounded-lg ${step.color}`}>
                          {step.icon}
                        </div>
                        <h4 className="text-lg font-semibold text-white">{step.title}</h4>
                      </div>
                      <p className="text-slate-400 text-sm">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              className="glass-effect rounded-lg p-5 border-l-4 border-pink-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <p className="text-slate-300 text-sm">
                <span className="text-pink-400 font-semibold">好用的體驗本質：</span>
                讓使用者感覺不到你在設計體驗。
                <br />
                <span className="text-cyan-400 font-semibold">當你說「這個登入流程好方便」時，就知道體驗至上已經成功了。</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
