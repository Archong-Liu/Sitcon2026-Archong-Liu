"use client";

import { motion } from "framer-motion";
import ImageCard from "@/components/ImageCard";
import wisprFlow1 from "@/assets/wisprFlow1.png";
import { Mic, TrendingUp, Target } from "lucide-react";

export default function Slide10() {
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
            <span className="text-white">Case Study: </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Wispr Flow
            </span>
            <span className="text-white"> (一)</span>
          </h2>
          <p className="text-xl text-slate-400">市場切入</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-effect rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">起點：語音轉文字</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">
                從一個簡單的痛點出發：<br />
                <span className="text-cyan-400 font-semibold">「用語音代替打字」</span>
              </p>
            </div>

            <div className="glass-effect rounded-lg p-6 border-l-4 border-yellow-500">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-yellow-400" />
                <span className="font-semibold text-yellow-400">High Market Value (Y 軸)</span>
              </div>
              <ul className="text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">•</span>
                  <span>解決了「懶得打字」的痛點</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">•</span>
                  <span>人人都有的日常需求</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-1">•</span>
                  <span>用戶願意為節省時間付費</span>
                </li>
              </ul>
            </div>

            <div className="glass-effect rounded-lg p-6">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-purple-400" />
                <span className="font-semibold text-purple-400">市場驗證策略</span>
              </div>
              <p className="text-slate-400 text-sm">
                先從「人人都能理解」的需求切入，<br />
                再逐步深耕特定族群
              </p>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ImageCard
              src={wisprFlow1}
              title="Wispr Flow - 語音輸入"
              alt="Wispr Flow 產品介面"
            />

            <div className="glass-effect rounded-lg p-6 text-center">
              <p className="text-2xl mb-4">🎯</p>
              <p className="text-lg text-white">
                「<span className="text-cyan-400">簡單的起點</span>」
                <br />
                不代表「沒有深度」
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
