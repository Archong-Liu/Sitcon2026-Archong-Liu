import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Counter from "@/components/Counter";
import NavigationHint from "@/components/NavigationHint";
import KeyboardNavigation from "@/components/KeyboardNavigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SITCON 2026 - 從 Product Hunt 看什麼 Side Project 算有料",
  description: "從 Product Hunt 看連簡報都能 Vibe Code 的現在，什麼 Side Project 算有料？",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-white min-h-screen`}
      >
        {children}
        <Counter />
        <NavigationHint />
        <KeyboardNavigation />
      </body>
    </html>
  );
}
