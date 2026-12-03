"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { SectionHeader } from "@/components/ui/Badge";

export function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-24 border-b-2 border-ink bg-paper">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          tag="SECTION 03 / CAPABILITY LEDGER"
          title="Technical Stack"
          subtitle="Languages, frontend frameworks, backend runtimes, databases, security, QA automation, and cloud tooling."
          accent="ultramarine"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b-2 border-ink">
                  <h3 className="text-xs font-mono font-bold tracking-wider text-ink uppercase">
                    {category.category}
                  </h3>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-paper-tint border border-ink/20 text-ink">
                    {category.skills.length} tools
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/skill flex items-center gap-2.5 p-2.5 rounded-xl bg-paper-tint border border-ink/20 hover:border-ink hover:bg-white transition-all"
                    >
                      <div className="w-7 h-7 rounded-lg bg-paper border border-ink/25 flex items-center justify-center shrink-0 text-ink group-hover/skill:text-ultramarine transition-colors">
                        {typeof skill.icon === "string" ? (
                          <i className={`${skill.icon} text-sm`} />
                        ) : (
                          <skill.icon className="text-sm" />
                        )}
                      </div>
                      <span className="text-xs font-semibold text-ink truncate">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-ink/15 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                <span>Production Tested</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 border border-ink" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
