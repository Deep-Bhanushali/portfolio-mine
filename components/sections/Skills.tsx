"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { SectionHeader } from "@/components/ui/Badge";
import { Wrench } from "lucide-react";

export function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-zinc-200/80 dark:border-[#263044] dark:bg-[#0e131f]/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="03 // STACK"
          title="Technical Competencies"
          subtitle="Core programming languages, application frameworks, machine learning tooling, and cloud infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="card-modern card-modern-hover rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-100 dark:border-[#263044]">
                  <h3 className="text-sm font-mono font-bold tracking-tight text-zinc-900 dark:text-white uppercase">
                    {category.category}
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-400 dark:text-slate-400">
                    {category.skills.length} tools
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/skill flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-[#1a2234] border border-zinc-200/50 dark:border-[#2a364d] hover:border-zinc-300 dark:hover:border-slate-500 hover:bg-white dark:hover:bg-[#20293d] transition-all"
                    >
                      <div className="w-7 h-7 rounded-lg bg-white dark:bg-[#151b28] border border-zinc-200/60 dark:border-[#263044] flex items-center justify-center shrink-0 text-zinc-700 dark:text-slate-300 group-hover/skill:text-blue-600 dark:group-hover/skill:text-sky-400 transition-colors">
                        {typeof skill.icon === "string" ? (
                          <i className={`${skill.icon} text-sm`} />
                        ) : (
                          <skill.icon className="text-sm" />
                        )}
                      </div>
                      <span className="text-xs font-medium text-zinc-700 dark:text-slate-200 group-hover/skill:text-zinc-950 dark:group-hover/skill:white truncate">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-[#263044] flex items-center justify-between text-[10px] font-mono text-zinc-400 dark:text-slate-400">
                <span>Production tested</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
