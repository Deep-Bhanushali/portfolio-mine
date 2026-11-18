"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import {
  ArrowDown,
  Mail,
  Terminal as TerminalIcon,
  Clock,
  Sparkles,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useState, useEffect } from "react";
import Link from "next/link";
import { openMailer } from "@/lib/contact";

export function Hero() {
  const [activeTab, setActiveTab] = useState<"stack" | "role" | "meta">("stack");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setCurrentTime(new Intl.DateTimeFormat("en-GB", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Subtle Technical Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-40 pointer-events-none" />

      {/* Radiant Ambient Illumination */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-gradient-to-tr from-blue-500/15 via-sky-500/15 to-indigo-500/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-40 -left-20 w-[450px] h-[350px] bg-indigo-600/10 dark:bg-indigo-500/15 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Availability Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-[#151b28] border border-zinc-200/90 dark:border-[#263044] shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-xs text-zinc-700 dark:text-slate-200 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-medium">Available for work</span>
          <span className="text-zinc-300 dark:text-slate-600">•</span>
          <span className="text-zinc-500 dark:text-slate-400 flex items-center gap-1">
            <MapPin size={11} /> Vadodara, India
          </span>
        </motion.div>

        {/* Main Headline */}
        <div className="space-y-4 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.1]"
          >
            Deep Bhanushali
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed"
          >
            Full Stack Engineer building scalable web applications, internal tools, and real-time systems.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed pt-1"
          >
            Working as an Associate Engineer (MERN Stack) at{" "}
            <span className="text-zinc-900 dark:text-zinc-200 font-medium">EnactOn Technologies</span>,
            building operational dashboards, multi-database architectures (PostgreSQL, Drizzle ORM, Redis, MongoDB), and Agentic QA automation workflows. Specializing in AI at Parul University (8.63 CGPA).
          </motion.p>
        </div>

        {/* Action Buttons & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 pt-8 pb-12"
        >
          <Button
            variant="primary"
            size="md"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects <ArrowDown size={14} />
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => openMailer()}
            className="gap-2"
          >
            <Mail size={14} />
            <span>Email Me</span>
          </Button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer select-none bg-transparent text-zinc-900 dark:text-slate-200 border border-zinc-300/80 dark:border-[#263044] hover:border-zinc-400 dark:hover:border-slate-500 hover:bg-zinc-100/50 dark:hover:bg-[#1a2234] active:scale-[0.98] px-4.5 py-2.5 text-sm rounded-xl gap-2"
          >
            <span>Resume</span>
            <ExternalLink size={14} />
          </a>

          <div className="h-5 w-[1px] bg-zinc-200 dark:bg-[#263044] mx-2 hidden sm:block" />

          {/* Social Links */}
          <div className="flex items-center gap-2">
            {[
              {
                icon: FaGithub,
                href: "https://github.com/Deep-Bhanushali",
                label: "GitHub",
              },
              {
                icon: FaLinkedin,
                href: "https://www.linkedin.com/in/deep-bhanushali-73307a341",
                label: "LinkedIn",
              },
              {
                icon: SiLeetcode,
                href: "https://leetcode.com/u/DeepBhanushali24/",
                label: "LeetCode",
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="p-2.5 rounded-xl border border-zinc-200/80 dark:border-[#263044] bg-white/70 dark:bg-[#151b28] text-zinc-600 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-slate-500 transition-colors"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Modern Bento Matrix / Developer Status Console */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Card 1: Live Status & Local Time */}
          <div className="card-modern rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-slate-400 pb-3 border-b border-zinc-100 dark:border-[#263044]">
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-blue-500" />
                <span>LOCAL TIME</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-md border border-emerald-200/60 dark:border-emerald-700/60">
                IST (UTC+5:30)
              </span>
            </div>

            <div className="py-4">
              <div className="text-3xl font-mono font-bold tracking-tight text-zinc-900 dark:text-white">
                {currentTime || "16:00:00"}
              </div>
              <p className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
                Vadodara, Gujarat · Open for worldwide remote
              </p>
            </div>

            <div className="pt-2 text-[11px] text-zinc-500 dark:text-slate-400 flex items-center justify-between">
              <span>Status:</span>
              <span className="font-medium text-zinc-800 dark:text-slate-200">
                Shipping code daily
              </span>
            </div>
          </div>

          {/* Card 2: Current Focus */}
          <div className="card-modern rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-slate-400 pb-3 border-b border-zinc-100 dark:border-[#263044]">
              <span className="flex items-center gap-1.5">
                <Sparkles size={13} className="text-violet-500" />
                <span>CURRENT ROLE</span>
              </span>
              <span className="text-[10px] font-mono text-zinc-400 dark:text-slate-400">
                2025 – PRESENT
              </span>
            </div>

            <div className="py-4">
              <h4 className="text-base font-semibold text-zinc-900 dark:text-white">
                EnactOn Technologies
              </h4>
              <p className="text-xs text-blue-600 dark:text-sky-400 font-mono mt-0.5">
                MERN Stack Developer (Associate Engineer)
              </p>
              <p className="text-xs text-zinc-600 dark:text-slate-300 mt-2 leading-relaxed">
                Building operational dashboards, Drizzle ORM schemas, and automated Agentic QA workflows.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {["React", "Node.js", "PostgreSQL", "Drizzle", "Redis", "MongoDB"].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-[#1a2234] text-zinc-600 dark:text-slate-300 border border-zinc-200/60 dark:border-[#2a364d]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3: Interactive Spec / Terminal Console */}
          <div className="card-modern rounded-2xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-slate-400 pb-3 border-b border-zinc-100 dark:border-[#263044]">
              <span className="flex items-center gap-1.5">
                <TerminalIcon size={13} className="text-zinc-700 dark:text-slate-300" />
                <span>SYSTEM SPEC</span>
              </span>
              <div className="flex gap-1">
                {(["stack", "role", "meta"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-[10px] uppercase font-mono px-1.5 py-0.5 rounded transition-colors ${
                      activeTab === tab
                        ? "bg-zinc-900 text-white dark:bg-blue-600 dark:text-white font-bold"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-3 font-mono text-xs">
              {activeTab === "stack" && (
                <div className="space-y-1 text-zinc-700 dark:text-slate-200">
                  <div><span className="text-blue-600 dark:text-sky-400">$</span> core_stack:</div>
                  <div className="pl-3 text-[11px] text-zinc-500 dark:text-slate-300">
                    &bull; React 19 · Next.js · TypeScript<br />
                    &bull; Node.js · Express · PostgreSQL · Drizzle<br />
                    &bull; Redis · MongoDB · Zod · Docker<br />
                    &bull; Vitest · Playwright · Sentry · Agentic QA
                  </div>
                </div>
              )}

              {activeTab === "role" && (
                <div className="space-y-1 text-zinc-700 dark:text-slate-200">
                  <div><span className="text-emerald-600 dark:text-emerald-400">$</span> education:</div>
                  <div className="pl-3 text-[11px] text-zinc-500 dark:text-slate-300">
                    &bull; Parul University (2022-2026)<br />
                    &bull; B.Tech CSE (AI Specialization)<br />
                    &bull; Current CGPA: 8.63 / 10.0
                  </div>
                </div>
              )}

              {activeTab === "meta" && (
                <div className="space-y-1 text-zinc-700 dark:text-slate-200">
                  <div><span className="text-violet-600 dark:text-indigo-400">$</span> quick_links:</div>
                  <div className="pl-3 text-[11px] text-zinc-500 dark:text-slate-300">
                    &bull; github.com/Deep-Bhanushali<br />
                    &bull; 6+ Shipped Live Demos<br />
                    &bull; Clean, testable code
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 text-[10px] font-mono text-zinc-400 dark:text-slate-400 flex items-center justify-between">
              <span>mode: production</span>
              <span className="text-emerald-500">online</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
