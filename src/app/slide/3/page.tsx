"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { TrendingUp, GitBranch, Code2, Users } from "lucide-react";

export default function Slide3() {
  const [repoCount, setRepoCount] = useState(0);
  const [devCount, setDevCount] = useState(0);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  // 目標數字 (GitHub Octoverse 2025 風格數據)
  const targetReposPerMinute = 230; // 約 230 個 / 分鐘
  const targetDevsPerSecond = 1; // 約 1 個 / 秒

  useEffect(() => {
    const duration = 2500; // 動畫時長
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setRepoCount(Math.floor(targetReposPerMinute * easeOut));
      setDevCount(Math.floor(targetDevsPerSecond * easeOut));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const stats = [
    {
      icon: <GitBranch className="w-8 h-8" />,
      value: repoCount,
      label: "每分鐘新增 Repositories",
      suffix: "個",
      color: "from-cyan-400 to-blue-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: devCount,
      label: "每秒新增開發者",
      suffix: "個",
      color: "from-purple-400 to-pink-500",
    },
  ];

  return (
    <div className="slide-container">
      <div className="w-full max-w-5xl mx-auto space-y-12">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              老登，時代變了
            </span>
            <span className="text-white">：AI帶來技術平權</span>
          </h2>
          <p className="text-xl text-slate-400">
            GitHub Octoverse 2025 增長報告
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="glass-effect rounded-xl p-8 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
            >
              <div
                className={`inline-flex p-4 rounded-full bg-gradient-to-br ${stat.color} mb-4`}
              >
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value.toLocaleString()}
                <span className="text-2xl text-slate-400">{stat.suffix}</span>
              </div>
              <div className="text-lg text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass-effect rounded-xl p-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-gradient-to-br from-red-500 to-orange-500">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">
                這意味著什麼？
              </h3>
              <p className="text-slate-400">
                當 AI 讓每個人都能寫程式，<span className="text-cyan-400 font-semibold">「寫得出來」不再稀奇</span>，
                真正的價值在於<span className="text-purple-400 font-semibold">「用什麼方式解決什麼問題」</span>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center gap-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="flex items-center gap-2 text-slate-500">
            <Code2 className="w-5 h-5" />
            <span className="text-sm font-mono">代碼增長持續加速</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
