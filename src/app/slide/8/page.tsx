"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import { LogIn, ArrowRight, CheckCircle, Smartphone, Key, Mail } from "lucide-react";

export default function Slide8() {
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
              觀察實戰三
            </span>
            <span className="text-white">：從產品提取"Better" Practices</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-effect rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <LogIn className="w-5 h-5 text-red-400" />
                傳統註冊：糟糕的用戶體驗
              </h3>

              {/* Username Field */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-1">
                  帳號 (請記住，無法找回)
                </label>
                <input
                  type="text"
                  id="username"
                  className="w-full p-2 bg-slate-700 border border-red-500 rounded-md text-white placeholder-red-300 focus:ring-red-500 focus:border-red-500"
                  placeholder="請輸入一個獨特的帳號名稱"
                />
                <p className="mt-1 text-xs text-red-300">此帳號可能已被使用，請重試。</p>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1">
                  電子郵件 (選填，但強烈建議填寫)
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="不填寫可能會錯過重要通知"
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-1">
                  密碼
                </label>
                <input
                  type="password"
                  id="password"
                  className="w-full p-2 bg-slate-700 border border-red-500 rounded-md text-white placeholder-red-300 focus:ring-red-500 focus:border-red-500"
                  placeholder="請輸入您的密碼"
                />
                <p className="mt-1 text-xs text-red-300">密碼強度不足，必須包含大小寫字母、數字、特殊符號，且長度介於 8 到 12 個字元之間。</p>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300 mb-1">
                  確認密碼
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="請再次輸入您的密碼"
                />
                <p className="mt-1 text-xs text-red-300">密碼不一致。</p>
              </div>

              {/* Captcha Field */}
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <label htmlFor="captcha" className="block text-sm font-medium text-slate-300 mb-1">
                    驗證碼 (區分大小寫)
                  </label>
                  <input
                    type="text"
                    id="captcha"
                    className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md text-white placeholder-slate-400 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="請輸入右側驗證碼"
                  />
                </div>
                <div className="w-24 h-10 bg-slate-600 text-white flex items-center justify-center rounded-md text-sm font-bold tracking-widest">
                  aB1yX
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-2 px-4 bg-slate-600 text-slate-400 font-bold rounded-md cursor-not-allowed opacity-50"
                disabled
              >
                確認註冊 (按鈕尚不可用)
              </button>
              <p className="text-xs text-slate-500 text-center mt-2">
                點擊註冊即表示您同意本網站的<a href="#" className="underline text-red-400">所有條款和條件</a>，且將不會向您發送確認信。
              </p>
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
