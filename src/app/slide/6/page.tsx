"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Globe, Package } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export default function Slide6() {
  const [repoCount, setRepoCount] = useState(0);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsedMs = Date.now() - startTimeRef.current;
      const count = Math.floor(elapsedMs / 250);
      setRepoCount(count);
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    {
      icon: <Github className="w-8 h-8" />,
      label: "GitHub",
      href: "https://github.com/ArchongLiu",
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
      href: "#",
      color: "hover:text-cyan-400 hover:bg-cyan-500/20",
    },
  ];

  return (
    <div className="slide-container">
      <div className="w-full max-w-4xl mx-auto text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              謝謝聆聽
            </span>
          </h2>
          <p className="text-xl text-slate-400">
            讓我們一起打造有料的 Side Project
          </p>
        </motion.div>

        <motion.div
          className="glass-effect rounded-xl p-8 max-w-xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <Package className="w-6 h-6 text-cyan-400" />
            <span className="text-lg text-slate-300">這場演講中，世界上多了</span>
          </div>
          <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-3">
            {repoCount.toLocaleString()}
          </div>
          <div className="text-lg text-slate-400">個新程式庫</div>
        </motion.div>

        <motion.div
          className="flex justify-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {socialLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 transition-all duration-300 ${link.color}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {link.icon}
              <span className="text-xs text-slate-400">{link.label}</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          className="text-slate-600 text-sm font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Made with ❤️ for SITCON 2026
        </motion.div>
      </div>
    </div>
  );
}
