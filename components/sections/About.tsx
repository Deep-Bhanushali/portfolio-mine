"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/Badge";

const standards = [
  {
    title: "Type-Safe Full Stack",
    desc: "End-to-end type safety with TypeScript, Next.js, Drizzle ORM, Prisma ORM, and Zod runtime validation.",
  },
  {
    title: "Multi-DB & Caching",
    desc: "Architecting relational and document stores across PostgreSQL, Redis caching, and MongoDB with optimized indexing.",
  },
  {
    title: "Agentic QA & Observability",
    desc: "Automated regression & release workflows with Vitest, Playwright, Cypress, Sentry error tracking, and CI/CD.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-24 border-b-2 border-ink bg-paper-tint grid-lines"
    >
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          tag="SECTION 02 / ABOUT THE DEVELOPER"
          title="About & Philosophy"
          subtitle="Bridging rigorous backend systems with tactile editorial precision."
          accent="coral"
        />

        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left Column: Editorial Statement & Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-12 lg:col-span-7"
          >
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tighter text-ink leading-[1.03]">
              From database schema to client pixels — built for operational clarity.
            </h3>

            <div className="mt-7 space-y-4 text-ink/85 font-sans text-base leading-relaxed">
              <p>
                I&apos;m <strong>Deep Bhanushali</strong>, a Computer Science engineer specializing in Artificial Intelligence at{" "}
                <strong>Parul University (8.63 CGPA)</strong> and working as a MERN Stack Associate Engineer at{" "}
                <strong>EnactOn Technologies Pvt Ltd</strong>.
              </p>
              <p>
                I build internal operational dashboards, administrative panels, secure RESTful APIs (JWT, OAuth2, RBAC), and real-time tracking systems — backed by PostgreSQL, Drizzle ORM, Redis, and MongoDB — while automating release quality through Agentic QA workflows for Proposal.biz.
              </p>
            </div>

            {/* Editorial Manifesto Callout */}
            <div className="mt-8 p-6 bg-paper rounded-2xl border-2 border-ink shadow-[5px_5px_0px_0px_#171719] relative">
              <div className="absolute -top-3 left-6 px-3 py-0.5 bg-ultramarine text-white font-mono text-[10px] font-bold uppercase tracking-wider rounded border border-ink">
                Engineering Manifesto
              </div>
              <p className="font-mono text-sm text-ink italic leading-relaxed pt-1">
                &ldquo;Great software shouldn&apos;t feel like an impersonal template. It should carry the intentionality and clarity of an editorial publication — powered by fault-tolerant, measurable systems.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Right Column: Profile Snapshot & Standards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="col-span-12 lg:col-span-5 space-y-6"
          >
            {/* Card 1: Profile & Soft Skills */}
            <div className="p-6 bg-paper rounded-2xl border-2 border-ink shadow-[5px_5px_0px_0px_#171719]">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-4 flex items-center justify-between">
                <span>Profile Snapshot</span>
                <span className="text-coral">01 // META</span>
              </h4>
              <div className="space-y-2.5 font-mono text-xs">
                <div className="pb-2 border-b border-ink/10 flex justify-between gap-4">
                  <span className="text-ink-muted">Location</span>
                  <span className="font-bold text-ink text-right">Vadodara, Gujarat (IN)</span>
                </div>
                <div className="pb-2 border-b border-ink/10 flex justify-between gap-4">
                  <span className="text-ink-muted">Current Role</span>
                  <span className="font-bold text-ink text-right">Associate Engineer @ EnactOn</span>
                </div>
                <div className="pb-2 border-b border-ink/10 flex justify-between gap-4">
                  <span className="text-ink-muted">Education</span>
                  <span className="font-bold text-ink text-right">B.Tech CSE (AI) · 8.63 CGPA</span>
                </div>
                <div className="pb-2 border-b border-ink/10 flex justify-between gap-4">
                  <span className="text-ink-muted">Soft Skills</span>
                  <span className="font-bold text-ink text-right">Problem Solving · Analytical · Fast Learner</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-ink-muted">Languages</span>
                  <span className="font-bold text-ink text-right">English, Hindi, Gujarati, Marathi</span>
                </div>
              </div>
            </div>

            {/* Card 2: Engineering Standards */}
            <div className="p-6 bg-paper rounded-2xl border-2 border-ink shadow-[5px_5px_0px_0px_#171719]">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-4 flex items-center justify-between">
                <span>Engineering Standards</span>
                <span className="text-ultramarine">02 // STANDARDS</span>
              </h4>
              <ul className="space-y-3 font-sans text-xs text-ink/85">
                {standards.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <span className="text-coral font-bold font-mono mt-0.5">→</span>
                    <span>
                      <strong className="text-ink">{item.title}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
