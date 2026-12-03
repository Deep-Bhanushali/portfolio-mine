"use client";

import { motion } from "framer-motion";
import { timelineData } from "@/data/experience";
import { SectionHeader } from "@/components/ui/Badge";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";

export function Experience() {
  const workItems = timelineData.filter((item) => item.type === "experience");
  const eduItems = timelineData.filter((item) => item.type === "education");

  return (
    <section
      id="experience"
      className="py-20 lg:py-24 border-b-2 border-ink bg-paper-tint grid-lines"
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          tag="SECTION 04 / TRAJECTORY"
          title="Experience & Education"
          subtitle="Production engineering at EnactOn Technologies alongside my AI-focused Computer Science degree."
          accent="coral"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-ink flex items-center gap-2">
              <Briefcase size={14} className="text-coral" />
              <span>01 // Industry Experience</span>
            </div>

            {workItems.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="editorial-card rounded-3xl overflow-hidden"
              >
                <div className="bg-coral px-6 py-3 border-b-2 border-ink flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink font-bold">
                  <span className="uppercase tracking-wider">{item.organization}</span>
                  <span className="px-2.5 py-0.5 bg-paper border border-ink rounded text-[11px]">
                    {item.duration}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-ink">
                      {item.title}
                    </h3>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                        <MapPin size={12} />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-3 text-sm text-ink/85 leading-relaxed">
                    {item.description.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono font-bold text-coral mt-0.5">→</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-ink flex items-center gap-2">
              <GraduationCap size={15} className="text-ultramarine" />
              <span>02 // Academic Pedigree</span>
            </div>

            <div className="space-y-5">
              {eduItems.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="editorial-card rounded-2xl p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-[11px]">
                    <span className="font-bold text-ultramarine uppercase tracking-wider">
                      {item.duration}
                    </span>
                    {item.grade && (
                      <span className="px-2 py-0.5 bg-paper-tint border border-ink rounded font-bold text-ink">
                        {item.grade}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl uppercase tracking-tight text-ink">
                    {item.title}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                    <span className="font-semibold text-ink">{item.organization}</span>
                    {item.location && (
                      <>
                        <span>•</span>
                        <span>{item.location}</span>
                      </>
                    )}
                  </div>

                  {item.description[0] && (
                    <p className="mt-3 text-xs text-ink/80 leading-relaxed">
                      {item.description[0]}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
