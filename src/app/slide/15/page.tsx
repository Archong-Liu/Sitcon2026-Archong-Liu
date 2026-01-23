"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Globe, Package } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import QRCode from "react-qr-code";

export default function Slide15() {
  const [repoCount, setRepoCount] = useState(0);

  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  // 根據議程時間估算 (假設 29 分鐘議程，每秒 +4)
  const targetRepoCount = 29 * 60 * 4; // 29 mins * 60s * 4 repos/second

  useEffect(() => {
    const duration = 2000; // 2秒快速結算動畫
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quartic for faster acceleration then slow deceleration
      const easeOut = 1 - Math.pow(1 - progress, 4);

      setRepoCount(Math.floor(targetRepoCount * easeOut));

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

  const socialLinks = [
    {
      icon: <Github className="w-8 h-8" />,
      label: "GitHub",
      href: "https://github.com/Archong-Liu",
      color: "hover:text-white hover:bg-slate-700",
    },
    {
      icon: <Linkedin className="w-8 h-8" />,
      label: "LinkedIn",
      href: "https://linkedin.com/in/archongliu",
      color: "hover:text-blue-400 hover:bg-blue-500/20",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      label: "Blog",
      href: "https://blog.archongliu.com",
      color: "hover:text-cyan-400 hover:bg-cyan-500/20",
    },
  ];

  return (
    <div className="slide-container">
      <div className="w-full max-w-4xl mx-auto text-center space-y-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              感謝聆聽
            </span>
          </h2>
        </motion.div>

        <motion.div
          className="glass-effect rounded-xl p-8 max-w-xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Package className="w-6 h-6 text-cyan-400" />
            <span className="text-lg text-slate-300">在這場議程後，世界上多了</span>
          </div>
          <div className="text-5xl md:text-6xl font-bold mb-3 transition-all duration-300 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            {repoCount.toLocaleString()}
          </div>
          <div className="text-lg text-slate-400">個 repository</div>

        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {socialLinks.map((link, index) => (
            <motion.div
              key={index}
              className="glass-effect rounded-lg p-6 flex flex-col items-center gap-4"
              whileHover={{ scale: 1.05 }}
            >
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 transition-all duration-300 ${link.color}`}
              >
                {link.icon}
              </a>
              <div className="w-24 h-24 bg-white rounded-lg p-2 flex items-center justify-center">
                <QRCode
                  value={link.href}
                  size={88}
                  style={{ width: "88px", height: "88px" }}
                />
              </div>
              <span className="text-sm text-slate-400">{link.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-xl text-slate-300">
            讓我們一起打造<span className="text-cyan-400 font-bold">有料</span>的 Side Project
          </p>
          <p className="text-slate-600 text-sm font-mono">
            Made with ❤️ for SITCON 2026
          </p>
        </motion.div>
      </div>
    </div>
  );
}
