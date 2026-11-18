"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Badge";
import {
  Code,
  GraduationCap,
  Layers,
  Globe2,
  Cpu,
  Database,
  ShieldCheck,
  Zap,
} from "lucide-react";

export function About() {
  const pillars = [
    {
      title: "Type-Safe Full Stack",
      desc: "End-to-end type safety using TypeScript, Next.js App Router, Prisma ORM, and Zod validation.",
      icon: Layers,
    },
    {
      title: "Real-Time & Events",
      desc: "Bidirectional architectures with WebSockets, Socket.IO, and real-time state synchronization.",
      icon: Zap,
    },
    {
      title: "Applied Machine Learning",
      desc: "Integrating client-side inference via TensorFlow.js and embedding AI pipelines into web apps.",
      icon: Cpu,
    },
    {
      title: "Production Infrastructure",
      desc: "Docker containerization, AWS cloud deployments, and resilient relational & document databases.",
      icon: Database,
    },
  ];

  return (
    <section id="about" className="py-24 border-t border-zinc-200/80 dark:border-[#263044] dark:bg-[#0e131f]/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="01 // BACKGROUND"
          title="Engineering Foundations & Philosophy"
          subtitle="Building resilient full-stack architectures and pairing them with applied intelligence."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Tile 1: Core Narrative (Span 2) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 card-modern rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-slate-400 mb-4">
                <Code size={14} className="text-blue-500 dark:text-sky-400" />
                <span>NARRATIVE</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white mb-4 tracking-tight">
                From Database Schema to Client Pixels
              </h3>
              <div className="space-y-4 text-sm sm:text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
                <p>
                  I am a computer science engineer specializing in Artificial Intelligence at{" "}
                  <span className="text-zinc-900 dark:text-white font-medium">
                    Parul University (CGPA 8.63)
                  </span>
                  . My engineering focus centers on architecting scalable full-stack applications with clean separation of concerns, robust database schemas, and intuitive interfaces.
                </p>
                <p>
                  Currently working as an Associate Engineer (MERN Stack) at{" "}
                  <span className="text-zinc-900 dark:text-white font-medium">
                    EnactOn Technologies
                  </span>
                  , I architect real-time operational dashboards, multi-database workflows (PostgreSQL, Drizzle ORM, Redis, MongoDB), and Agentic QA pipelines for enterprise products like Proposal.biz.
                </p>
                <p>
                  Beyond web platforms, I actively experiment with real-time systems, embedded AI, and client-side computer vision models that bring machine learning directly to browser runtimes.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-100 dark:border-[#263044] flex flex-wrap gap-4 text-xs font-mono text-zinc-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Performance First
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Clean Code Architecture
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                Continuous Learning
              </span>
            </div>
          </motion.div>

          {/* Tile 2: Education & Academic Milestone */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="card-modern rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-slate-400 mb-4">
                <GraduationCap size={14} className="text-violet-500 dark:text-violet-400" />
                <span>EDUCATION</span>
              </div>
              <h4 className="text-base font-semibold text-zinc-900 dark:text-white">
                B.Tech in Computer Science
              </h4>
              <p className="text-xs font-mono text-blue-600 dark:text-sky-400 mt-1">
                AI Specialization
              </p>
              <p className="text-sm text-zinc-600 dark:text-slate-300 mt-2">
                Parul University, Vadodara
              </p>
              <div className="mt-4 p-3 rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/60 dark:border-[#2a364d]">
                <div className="text-2xl font-mono font-bold text-zinc-900 dark:text-white">
                  8.63 <span className="text-xs font-normal text-zinc-400 dark:text-slate-400">/ 10.0</span>
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-slate-400 mt-0.5">
                  Cumulative Grade Point Average
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-100 dark:border-[#263044]">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-slate-400 font-mono">
                <span>Duration</span>
                <span>2022 — 2026</span>
              </div>
            </div>
          </motion.div>

          {/* Tile 3: Core Pillars (Span 3) */}
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-1">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * idx }}
                className="card-modern rounded-2xl p-5 hover:border-zinc-300 dark:hover:border-[#384661] transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-[#1a2234] border border-zinc-200/80 dark:border-[#2a364d] flex items-center justify-center text-zinc-800 dark:text-sky-400 mb-3">
                  <pillar.icon size={16} />
                </div>
                <h5 className="text-sm font-semibold text-zinc-900 dark:text-white mb-1.5">
                  {pillar.title}
                </h5>
                <p className="text-xs text-zinc-500 dark:text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Tile 4: Numbers & Snapshot (Span 3) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-3 card-modern rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center divide-x divide-zinc-100 dark:divide-[#263044]"
          >
            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-zinc-950 dark:text-white">
                6+
              </div>
              <div className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
                Shipped Platforms
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-zinc-950 dark:text-white">
                1
              </div>
              <div className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
                Industry Experience
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-zinc-950 dark:text-white">
                8.63
              </div>
              <div className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
                Academic CGPA
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-mono font-bold text-zinc-950 dark:text-white">
                4
              </div>
              <div className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
                Languages Spoken
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
