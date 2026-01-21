"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const TOTAL_SLIDES = 14;

export default function KeyboardNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const getCurrentSlide = () => {
      const match = pathname.match(/\/slide\/(\d+)/);
      if (match) {
        return parseInt(match[1], 10);
      }
      return 1;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const currentSlide = getCurrentSlide();

      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        if (currentSlide < TOTAL_SLIDES) {
          router.push(`/slide/${currentSlide + 1}`);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (currentSlide > 1) {
          router.push(`/slide/${currentSlide - 1}`);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router, pathname]);

  return null;
}
