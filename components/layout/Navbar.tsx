"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

const navItems = [
  { num: "01.", label: "Work", href: "#projects", accent: "text-coral" },
  { num: "02.", label: "About", href: "#about", accent: "text-ultramarine" },
  { num: "03.", label: "Experience", href: "#experience", accent: "text-coral" },
  { num: "04.", label: "Stack", href: "#skills", accent: "text-ultramarine" },
  { num: "05.", label: "Certifications", href: "#certifications", accent: "text-coral" },
  { num: "06.", label: "Contact", href: "#contact", accent: "text-ultramarine" },
];

export function Navbar() {
  const [currentTime, setCurrentTime] = useState("IST");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now)
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Top Announcement / Folio Header Grid */}
      <div className="hidden md:flex border-b border-ink/20 px-6 sm:px-8 lg:px-14 py-2 bg-paper text-ink font-mono text-[11px] uppercase tracking-wider justify-between items-center">
        <div className="flex items-center gap-4 lg:gap-6">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for full-stack roles &amp; select contracts
          </span>
          <span className="text-ink/40">|</span>
          <span className="text-ink/60">Software Engineering Portfolio</span>
        </div>
        <div className="flex items-center gap-4 lg:gap-6">
          <span className="text-ink/70">Vadodara, IN (IST · {currentTime})</span>
          <span className="text-ink/40 hidden xl:inline">|</span>
          <span className="font-bold text-coral hidden xl:inline">
            Core Stack: TypeScript / React / Next.js / Node.js
          </span>
        </div>
      </div>

      {/* Primary Sticky Navigation */}
      <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-md border-b-2 border-ink">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14 h-20 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <Link href="#hero" className="group flex items-baseline gap-2.5 shrink-0">
            <span className="font-display text-xl sm:text-2xl tracking-tighter text-ink uppercase group-hover:text-coral transition-colors">
              Deep Bhanushali
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase tracking-widest hidden sm:inline-block">
              / 01·Eng
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 font-mono text-xs xl:text-sm tracking-tight font-semibold">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 hover:bg-ink hover:text-paper rounded-full transition-all flex items-center gap-1.5 group"
              >
                <span className={`${item.accent} group-hover:text-coral`}>{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden xl:flex items-center gap-2 font-mono text-xs font-bold text-ink uppercase tracking-wider px-3.5 py-2 border border-ink/25 rounded-md hover:border-ink transition-colors"
            >
              <span className="w-1.5 h-1.5 bg-ultramarine rounded-full" />
              Let&apos;s Talk
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center font-mono text-xs uppercase tracking-wider font-bold px-4 sm:px-5 py-2.5 bg-ink text-paper rounded-md transition-all hover:bg-coral shadow-[3px_3px_0px_0px_#171719]"
            >
              <span className="flex items-center gap-2">
                Resume
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 border-2 border-ink rounded-md bg-paper text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (overlay, does not push page content down) */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full z-50 border-t-2 border-b-2 border-ink bg-paper px-6 py-5 space-y-2 shadow-md">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 font-mono text-sm font-bold border-b border-ink/10 last:border-b-0 hover:bg-paper-tint rounded-md"
              >
                <span className="flex items-center gap-2">
                  <span className={item.accent}>{item.num}</span>
                  <span>{item.label}</span>
                </span>
                <ArrowRight size={14} className="text-ink-muted" />
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
