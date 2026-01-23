"use client";

import { motion } from "framer-motion";
import { Compass, Target, Lightbulb, ArrowRight, MessageSquare, TrendingUp, Users } from "lucide-react";

export default function Slide5() {
  const learningPoints = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Storytelling 技巧",
      desc: "觀察創辦人如何用簡潔有力的語言，講出產品背後的故事",
      value: "學會用故事說服別人",
      color: "bg-cyan-500/20 text-cyan-400",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "技術推廣的方法",
      desc: "學習如何把複雜的技術概念，轉化為大眾能理解的價值",
      value: "提升溝通與表達能力",
      color: "bg-purple-500/20 text-purple-400",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "市場定位的藝術",
      desc: "理解產品如何找到目標用戶，並創造差異化價值",
      value: "培養商業思維",
      color: "bg-orange-500/20 text-orange-400",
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              如果沒想法，
            </span>
            <span className="text-white">就上Product Hunt</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Story tellers 都在這裡
          </p>
        </motion.div>

        <motion.div
          className="glass-effect rounded-xl p-8 max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500 to-red-500">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Product Hunt 的真正價值</h3>
              <p className="text-slate-400">不只是看產品，更是學習如何講好技術故事</p>
            </div>
          </div>

          <div className="space-y-4">
            {learningPoints.map((point, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.15 }}
              >
                <div className={`p-2 rounded-lg ${point.color}`}>
                  {point.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-white mb-1">
                    {point.title}
                  </h4>
                  <p className="text-slate-400 text-sm mb-2">{point.desc}</p>
                  <p className="text-xs text-slate-500 italic">{point.value}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-600 mt-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <div className="glass-effect rounded-lg px-6 py-4 border-l-4 border-cyan-500">
            <p className="text-slate-300">
              <span className="text-cyan-400 font-semibold">學習心態：</span>
              每個成功的產品背後，都有一個會說故事的創辦人。
              <br />
              學習他們的技巧，用同樣的方法推廣你的 Side Project。
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}