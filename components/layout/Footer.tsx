"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { openMailer } from "@/lib/contact";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper border-t-2 border-ink py-10">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-paper/15">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-md bg-coral text-white font-display text-sm flex items-center justify-center border border-paper/30">
              DB
            </span>
            <div className="font-mono text-xs text-paper/80">
              <span className="text-paper font-bold uppercase tracking-wider">
                Deep Bhanushali
              </span>
              <span className="mx-2 text-paper/40">•</span>
              <span className="text-paper/60">
                Full-Stack &amp; AI Systems Engineer
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Deep-Bhanushali"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-md bg-paper/5 hover:bg-coral text-paper border border-paper/15 transition-colors"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/deep-bhanushali-73307a341"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-md bg-paper/5 hover:bg-ultramarine text-paper border border-paper/15 transition-colors"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href="https://leetcode.com/u/DeepBhanushali24/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="p-2.5 rounded-md bg-paper/5 hover:bg-coral text-paper border border-paper/15 transition-colors"
            >
              <SiLeetcode size={16} />
            </a>
            <button
              type="button"
              onClick={() => openMailer()}
              aria-label="Send email"
              className="p-2.5 rounded-md bg-paper/5 hover:bg-ultramarine text-paper border border-paper/15 transition-colors cursor-pointer"
            >
              <Mail size={16} />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-paper/50 gap-3">
          <div>
            &copy; {currentYear} Deep Bhanushali. All systems operational.
          </div>
          <div className="flex items-center gap-4">
            <span>COLOPHON: ARCHIVO BLACK &bull; PLUS JAKARTA SANS &bull; SPACE MONO</span>
            <span className="text-coral font-bold">{currentYear} ED.</span>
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

  if (!isVisible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-coral text-white border-2 border-ink shadow-[3px_3px_0px_0px_#171719] hover:bg-ink hover:text-paper transition-colors cursor-pointer"
    >
      <ArrowUp size={16} />
    </motion.button>
  );
}
