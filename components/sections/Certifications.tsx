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
    <section id="certifications" className="py-20 lg:py-24 border-b-2 border-ink bg-paper">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          tag="SECTION 05 / VERIFICATIONS"
          title="Certifications"
          subtitle="Verified technical accreditations and core computer science coursework."
          accent="ultramarine"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-ultramarine text-white border-2 border-ink flex items-center justify-center shadow-[2px_2px_0px_0px_#171719]">
                    <Award size={19} />
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-paper-tint border border-ink/30 text-ink">
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display text-lg uppercase tracking-tight text-ink mb-1.5 leading-snug">
                  {cert.title}
                </h3>

                <div className="text-xs font-bold text-coral font-mono uppercase mb-1">
                  {cert.issuer}
                </div>

                <p className="text-xs text-ink-muted">{cert.credential}</p>
              </div>

              <div className="pt-4 mt-6 border-t border-ink/15 flex items-center justify-between text-xs font-mono">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                  <ShieldCheck size={14} /> Verified
                </span>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-ink hover:text-ultramarine transition-colors"
                >
                  <span>Verify</span>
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
