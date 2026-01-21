"use client";

import { useEffect, useState, useRef } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const startTimeRef = useRef<number>(Date.now());
  const countRef = useRef(0);

  useEffect(() => {
    // 每 250ms 增加 1（即每秒增加 4）
    const counterInterval = setInterval(() => {
      countRef.current += 1;
      setCount(countRef.current);
    }, 250);

    // 每秒更新時間
    const timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setElapsedSeconds(elapsed);
    }, 1000);

    return () => {
      clearInterval(counterInterval);
      clearInterval(timerInterval);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-1 font-mono text-xs text-slate-400">
      <div className="rounded-lg bg-slate-900/80 px-3 py-2 backdrop-blur-sm border border-slate-700/50">
        <div className="flex items-center gap-2">
          <span className="text-slate-500">議程時間</span>
          <span className="text-emerald-400 font-semibold">{formatTime(elapsedSeconds)}</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-slate-500">全球 Repo 增加</span>
          <span className="text-cyan-400 font-semibold">+{count.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
