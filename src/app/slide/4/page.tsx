"use client";

import { motion } from "framer-motion";
import { Sparkles, Target, Users, Lightbulb } from "lucide-react";

export default function Slide4() {
  const perspectives = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Good Journey？",
      desc: "這個 Side Project 讓我學會了...",
      examples: [
        "新的技術框架",
        "團隊協作的經驗",
        "產品開發的流程"
      ],
      color: "text-purple-400",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Nice Value？",
      desc: "這個產品解決了真實的問題...",
      examples: [
        "提升工作效率",
        "改善用戶體驗",
        "創造商業價值"
      ],
      color: "text-blue-400",
    },
  ];

  return (
    <div className="slide-container">
      <div className="w-full max-w-5xl mx-auto space-y-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
              Side Project 該不該做？
            </span>
            <span className="text-white">：想像你正向別人介紹</span>
          </h2>
          <p className="text-xl text-slate-400">
            你想講出的故事是甚麼？
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {perspectives.map((perspective, index) => (
            <motion.div
              key={index}
              className="glass-effect rounded-xl p-6"
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${perspective.color.replace("text-", "from-").replace("text-", "to-")} text-white`}>
                  {perspective.icon}
                </div>
                <h3 className={`text-xl font-semibold ${perspective.color}`}>
                  {perspective.title}
                </h3>
              </div>

              <p className="text-slate-300 mb-4">{perspective.desc}</p>

              <div className="space-y-2">
                <h4 className="text-sm text-slate-400 mb-2">你可能會說...</h4>
                {perspective.examples.map((example, exampleIndex) => (
                  <div key={exampleIndex} className="flex items-center gap-2 text-slate-300 text-sm">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full flex-shrink-0" />
                    <span>{example}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="glass-effect rounded-lg p-6 max-w-2xl mx-auto border-l-4 border-purple-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-slate-300">
            💡 <span className="text-purple-400 font-semibold">方法論：</span>
            從你想像的介紹語中，就能看出這個 Side Project 的真正目的和價值。
            <br />
            這將幫助你決定要打造<span className="text-cyan-400">學習歷程</span>還是<span className="text-emerald-400">商業產品</span>。
          </p>
        </motion.div>
      </div>
    </div>
  );
}
