"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface ImageCardProps {
  src?: string;
  alt?: string;
  title?: string;
  className?: string;
}

export default function ImageCard({ src, alt = "Screenshot", title, className = "" }: ImageCardProps) {
  const [imageExists, setImageExists] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (src) {
      const img = new window.Image();
      img.onload = () => {
        setImageExists(true);
        setIsLoading(false);
      };
      img.onerror = () => {
        setImageExists(false);
        setIsLoading(false);
      };
      img.src = src;
    } else {
      setIsLoading(false);
    }
  }, [src]);

  return (
    <div className={`rounded-lg overflow-hidden shadow-2xl glass-effect ${className}`}>
      <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/90 border-b border-slate-700/50">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors" />
        </div>
        {title && (
          <span className="ml-4 text-xs text-slate-400 font-mono truncate">{title}</span>
        )}
      </div>

      <div className="relative aspect-video bg-slate-800">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-pulse text-slate-500">Loading...</div>
          </div>
        ) : imageExists && src ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 text-slate-500">
            <svg
              className="w-16 h-16 mb-4 text-slate-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm font-mono">Screenshot Placeholder</span>
          </div>
        )}
      </div>
    </div>
  );
}
