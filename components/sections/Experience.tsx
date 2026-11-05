"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { timelineData } from "@/data/experience";
import { SectionHeader } from "@/components/ui/Badge";
import { Briefcase, GraduationCap, MapPin, Calendar, CheckCircle2 } from "lucide-react";

export function Experience() {
  const [activeTab, setActiveTab] = useState<"all" | "experience" | "education">("all");

  const filteredItems = timelineData.filter(
    (item) => activeTab === "all" || item.type === activeTab
  );

  return (
    <section id="experience" className="py-24 border-t border-zinc-200/80 dark:border-[#263044]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            tag="04 // TIMELINE"
            title="Experience & Education"
            subtitle="Industry internships, technical roles, and university academic progression."
            className="mb-0"
          />

          {/* Segmented Filter */}
          <div className="inline-flex p-1 rounded-full bg-zinc-100 dark:bg-[#151b28] border border-zinc-200/80 dark:border-[#263044] self-start md:self-auto">
            {(["all", "experience", "education"] as const).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer ${
                    active
                      ? "text-zinc-950 dark:text-white font-semibold"
                      : "text-zinc-600 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-filter-pill"
                      className="absolute inset-0 bg-white dark:bg-[#253046] rounded-full shadow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isCurrent = item.duration.toLowerCase().includes("present");
              return (
                <motion.div
                  key={`${item.title}-${item.duration}`}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className="card-modern rounded-2xl p-6 sm:p-7 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md ${
                            item.type === "experience"
                              ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-300 border border-blue-200/60 dark:border-blue-700/60"
                              : "bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200/60 dark:border-violet-700/60"
                          }`}
                        >
                          {item.type === "experience" ? (
                            <Briefcase size={11} />
                          ) : (
                            <GraduationCap size={11} />
                          )}
                          <span>{item.type}</span>
                        </span>

                        {item.grade && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-700/60">
                            {item.grade}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white tracking-tight">
                        {item.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-slate-300 mt-1">
                        <span className="font-medium text-zinc-900 dark:text-white">
                          {item.organization}
                        </span>
                        {item.location && (
                          <>
                            <span className="text-zinc-300 dark:text-slate-600">•</span>
                            <span className="flex items-center gap-1 text-xs text-zinc-500 dark:text-slate-400">
                              <MapPin size={11} /> {item.location}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="self-start sm:self-auto shrink-0 flex items-center gap-2">
                      {isCurrent && (
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                      )}
                      <span className="text-xs font-mono text-zinc-500 dark:text-slate-300 bg-zinc-100 dark:bg-[#1a2234] px-2.5 py-1 rounded-md border border-zinc-200/70 dark:border-[#2a364d]">
                        {item.duration}
                      </span>
                    </div>
                  </div>

                  {/* Bullet Achievements */}
                  <ul className="space-y-2 mt-4 pt-4 border-t border-zinc-100 dark:border-[#263044]">
                    {item.description.map((desc, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-zinc-600 dark:text-slate-300 leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-sky-400 mt-2 shrink-0" />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
