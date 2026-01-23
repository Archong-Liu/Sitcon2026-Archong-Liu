"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const TOTAL_SLIDES = 15;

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

    const handleMouseClick = (e: MouseEvent) => {
      const currentSlide = getCurrentSlide();

      if (e.button === 0) { // Left click
        e.preventDefault();
        if (currentSlide < TOTAL_SLIDES) {
          router.push(`/slide/${currentSlide + 1}`);
        }
      } else if (e.button === 2) { // Right click
        e.preventDefault();
        if (currentSlide > 1) {
          router.push(`/slide/${currentSlide - 1}`);
        }
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      // Prevent default context menu for right click navigation
      e.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("click", handleMouseClick);
    window.addEventListener("contextmenu", handleContextMenu);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("click", handleMouseClick);
      window.removeEventListener("contextmenu", handleContextMenu);
    };
  }, [router, pathname]);

  return null;
}
