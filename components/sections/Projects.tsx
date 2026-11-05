"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/ui/Badge";
import { ArrowUpRight, ExternalLink, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

const categories = ["All", "MERN Stack", "AI/ML", "Next.js"];

export function Projects() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter(
    (project) => filter === "All" || project.tags.includes(filter)
  );

  return (
    <section id="projects" className="py-24 border-t border-zinc-200/80 dark:border-[#263044]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            tag="02 // WORK"
            title="Featured Projects"
            subtitle="Selected production-ready applications, marketplaces, and machine learning platforms."
            className="mb-0"
          />

          {/* Segmented Filter Pill Bar */}
          <div className="inline-flex p-1 rounded-full bg-zinc-100 dark:bg-[#151b28] border border-zinc-200/80 dark:border-[#263044] self-start md:self-auto">
            {categories.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-zinc-950 dark:text-white font-semibold"
                      : "text-zinc-600 dark:text-slate-300 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-bubble"
                      className="absolute inset-0 bg-white dark:bg-[#253046] rounded-full shadow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group/item card-modern card-modern-hover rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Window Chrome Header */}
                  <div className="px-4 py-3 border-b border-zinc-100 dark:border-[#263044] flex items-center justify-between text-xs text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-200 dark:bg-slate-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-200 dark:bg-slate-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-200 dark:bg-slate-700" />
                    </div>
                    <div className="font-mono text-[11px] text-zinc-400 dark:text-slate-400 truncate max-w-[200px]">
                      {project.liveDemo.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </div>
                    <div className="flex items-center gap-1">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-[#1a2234] text-zinc-600 dark:text-slate-300 border border-transparent dark:border-[#2a364d]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Screenshot / Visual */}
                  <div className="relative h-52 sm:h-56 w-full bg-zinc-100 dark:bg-[#151b28] overflow-hidden">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top group-hover/item:scale-[1.03] transition-transform duration-500 ease-out"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-zinc-400">
                        {project.title}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight group-hover/item:text-blue-600 dark:group-hover/item:text-sky-400 transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm text-zinc-600 dark:text-slate-300 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {project.highlight && (
                      <div className="mb-5 p-2.5 rounded-lg bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/60 dark:border-[#2a364d] text-xs font-mono text-zinc-600 dark:text-slate-200">
                        <span className="text-blue-600 dark:text-sky-400 font-semibold">&bull; </span>
                        {project.highlight}
                      </div>
                    )}

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-[#1a2234] text-zinc-600 dark:text-slate-300 border border-zinc-200/60 dark:border-[#2a364d]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="px-6 py-4 bg-zinc-50/70 dark:bg-[#121722]/90 border-t border-zinc-100 dark:border-[#263044] flex items-center justify-between text-xs font-medium">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-semibold"
                  >
                    <Globe size={13} />
                    <span>Live Preview</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    <FaGithub size={13} />
                    <span>Source Code</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
