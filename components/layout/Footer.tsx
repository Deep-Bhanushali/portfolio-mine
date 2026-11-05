"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useEffect, useState } from "react";
import Link from "next/link";
import { openMailer } from "@/lib/contact";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 dark:border-[#263044] py-12 transition-colors duration-200 bg-white/50 dark:bg-[#0c1018]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-zinc-900 dark:bg-blue-500 text-white font-mono text-xs font-bold flex items-center justify-center">
              DB
            </span>
            <div className="text-xs text-zinc-500 dark:text-slate-400">
              <span className="text-zinc-900 dark:text-white font-medium">Deep Bhanushali</span>
              <span className="mx-2">•</span>
              <span>© {currentYear} All rights reserved.</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Deep-Bhanushali"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/deep-bhanushali-73307a341"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href="https://leetcode.com/u/DeepBhanushali24/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors"
            >
              <SiLeetcode size={16} />
            </a>
            <button
              type="button"
              onClick={() => openMailer()}
              aria-label="Send email"
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              <Mail size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 p-2.5 rounded-full bg-white dark:bg-[#151b28] border border-zinc-200/90 dark:border-[#263044] text-zinc-600 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white shadow-lg transition-colors cursor-pointer"
    >
      <ArrowUp size={16} />
    </motion.button>
  );
}
