"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Badge";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";

const certifications = [
  {
    title: "Python Full Stack Development",
    issuer: "GeeksforGeeks",
    credential: "Full Stack Specialization",
    date: "2024",
    link: "https://www.geeksforgeeks.org/",
  },
  {
    title: "Python Basic Development",
    issuer: "HackerRank",
    credential: "Verified Skill Certificate",
    date: "2023",
    link: "https://www.hackerrank.com/",
  },
  {
    title: "Computer Networks",
    issuer: "NPTEL",
    credential: "Elite Academic Certification",
    date: "2023",
    link: "https://nptel.ac.in/",
  },
  {
    title: "Cyber Physics System",
    issuer: "NPTEL",
    credential: "IoT & Systems Coursework",
    date: "2023",
    link: "https://nptel.ac.in/",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 border-t border-zinc-200/80 dark:border-[#263044] dark:bg-[#0e131f]/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="05 // CREDENTIALS"
          title="Certifications & Validations"
          subtitle="Continuous learning, professional accreditations, and core engineering coursework."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card-modern card-modern-hover rounded-2xl p-6 flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-700/60 flex items-center justify-center text-blue-600 dark:text-sky-300">
                    <Award size={20} />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-[#1a2234] text-zinc-600 dark:text-slate-300 border border-zinc-200/60 dark:border-[#2a364d]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-base font-bold text-zinc-950 dark:text-white mb-1.5 leading-snug">
                  {cert.title}
                </h3>

                <div className="text-xs font-medium text-blue-600 dark:text-sky-400 font-mono mb-1">
                  {cert.issuer}
                </div>

                <p className="text-xs text-zinc-500 dark:text-slate-400">
                  {cert.credential}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-zinc-100 dark:border-[#263044] flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck size={13} /> Verified
                </span>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  <span>Link</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
