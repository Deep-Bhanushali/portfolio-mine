"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      const sections = navLinks.map((link) => link.href.substring(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top < 200) {
          setActiveSection(`#${section}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 mx-auto z-50 w-[calc(100%-2rem)] max-w-3xl pointer-events-none">
      <nav className="pointer-events-auto bg-white/85 dark:bg-[#131926]/90 backdrop-blur-xl border border-zinc-200/90 dark:border-[#263044] rounded-full px-4 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all">
        <div className="flex items-center justify-between">
          {/* Logo / Monogram */}
          <Link
            href="/"
            className="flex items-center gap-2 group py-1 pl-1"
          >
            <span className="w-6 h-6 rounded-md bg-zinc-900 dark:bg-blue-500 text-white font-mono text-xs font-bold flex items-center justify-center transition-transform group-hover:scale-105">
              DB
            </span>
            <span className="font-semibold text-sm tracking-tight text-zinc-900 dark:text-white hidden sm:inline-block">
              Deep Bhanushali
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 bg-zinc-100/80 dark:bg-[#1a2234]/90 p-1 rounded-full border border-zinc-200/60 dark:border-[#2a364d]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-zinc-950 dark:text-white font-semibold"
                      : "text-zinc-600 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 bg-white dark:bg-[#253046] rounded-full shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Actions: Theme Toggle & Resume */}
          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white px-2.5 py-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors"
            >
              Resume <ArrowUpRight size={13} />
            </a>

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
              className="p-1.5 rounded-full text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-auto mt-2 md:hidden bg-white/95 dark:bg-[#131926]/95 backdrop-blur-xl border border-zinc-200/90 dark:border-[#263044] rounded-2xl p-4 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-sm font-medium rounded-lg text-zinc-700 dark:text-slate-200 hover:bg-zinc-100 dark:hover:bg-[#1a2234] hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2 mt-1 border-t border-zinc-100 dark:border-[#263044] flex justify-between items-center px-3">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 flex items-center gap-1 py-1"
                >
                  View Resume <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
