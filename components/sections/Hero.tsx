"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b-2 border-ink grid-lines flex flex-col justify-between"
    >
      {/* Top Editorial Metadata Row */}
      <div className="max-w-[1340px] mx-auto w-full px-5 sm:px-8 lg:px-14 pt-5 pb-2 flex flex-wrap justify-between items-center gap-3 font-mono text-xs text-ink/75 border-b border-ink/10">
        <div className="flex items-center gap-3">
          <span className="inline-block px-2.5 py-0.5 bg-ink text-paper font-bold text-[10px] tracking-wider uppercase rounded-sm">
            ISSUE NO. 24
          </span>
          <span className="tracking-wide uppercase">
            Full-Stack &amp; Applied AI Engineering
          </span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4 text-[11px] sm:text-xs">
          <span>PARUL UNIV · 8.63 CGPA</span>
          <span className="text-ink/30">•</span>
          <span className="font-bold tracking-widest text-ink">
            ENACTON TECHNOLOGIES
          </span>
        </div>
      </div>

      {/* Main Hero Stage */}
      <div className="max-w-[1340px] mx-auto w-full px-5 sm:px-8 lg:px-14 py-6 lg:py-8 relative flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative w-full rounded-[2rem] lg:rounded-[2.5rem] bg-coral border-2 border-ink overflow-hidden shadow-[8px_8px_0px_0px_#171719]"
        >
          {/* Halftone Texture Overlay */}
          <div className="absolute inset-0 halftone-overlay opacity-30 pointer-events-none" />

          {/* Ultramarine Circular Stamp Accent */}
          <div className="hidden sm:flex absolute top-6 right-6 lg:right-8 w-24 h-24 lg:w-28 lg:h-28 bg-ultramarine rounded-full border-2 border-ink items-center justify-center shadow-[4px_4px_0px_0px_#171719] z-20 stamp-rotate hover:rotate-0 transition-transform duration-300">
            <div className="text-center font-mono text-[10px] font-bold text-white uppercase leading-tight tracking-wider">
              100%
              <br />
              VERIFIED
              <br />
              CODE
            </div>
          </div>

          {/* Subtle Graphic Watermark */}
          <svg
            className="absolute -bottom-10 -left-10 w-44 h-44 opacity-20 text-paper pointer-events-none"
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="#171719"
              strokeWidth="4"
              fill="none"
              strokeDasharray="6,4"
            />
            <path d="M50 5 L50 95 M5 50 L95 50" stroke="#171719" strokeWidth="3" />
          </svg>

          <div className="relative z-10 px-6 sm:px-8 lg:px-14 pt-8 pb-8 lg:pt-10 lg:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Giant Name & Resume Pitch */}
            <div className="lg:col-span-7 min-w-0 z-20 flex flex-col justify-between py-2">
              <div className="inline-flex flex-wrap items-center gap-2.5 mb-4">
                <span className="px-3.5 py-1 bg-paper text-ink font-mono text-xs font-bold uppercase tracking-wider rounded-full border border-ink shadow-[2px_2px_0px_0px_#171719]">
                  Cover Feature
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-ink font-bold">
                  Associate Engineer (MERN Stack)
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,5.2vw,5.5rem)] leading-[0.9] tracking-tighter uppercase text-ink select-none break-words">
                DEEP
                <br />
                BHANUSHALI
              </h1>

              {/* Readable Subhead & Summary from Resume */}
              <div className="mt-6 max-w-xl bg-paper/95 backdrop-blur-sm p-5 rounded-2xl border-2 border-ink shadow-[4px_4px_0px_0px_#171719]">
                <p className="font-mono text-xs font-bold text-coral uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm bg-coral inline-block" />
                  1+ Years Experience • Multi-DB • Agentic QA
                </p>
                <p className="text-ink font-sans text-sm sm:text-base leading-relaxed font-semibold">
                  Full Stack Engineer building scalable web applications, operational dashboards, REST APIs, and real-time tracking systems using Node.js, TypeScript, Next.js, PostgreSQL (Drizzle &amp; Prisma), Redis, and MongoDB.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 bg-ink text-paper font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl border-2 border-ink hover:bg-paper hover:text-ink transition-all shadow-[4px_4px_0px_0px_#ffffff]"
                >
                  <span>View Selected Work</span>
                  <span className="w-6 h-6 rounded-full bg-coral flex items-center justify-center text-white">
                    <ArrowDown size={13} />
                  </span>
                </a>

                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-paper/90 text-ink font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl border-2 border-ink hover:bg-paper transition-all"
                >
                  <span>Read Story</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Right Column: Stylized 3D Developer Portrait */}
            <div className="lg:col-span-5 min-w-0 relative flex justify-center items-end self-end pt-2 lg:pt-4">
              <div className="hidden sm:block absolute -top-3 right-2 lg:right-4 bg-paper/95 text-ink border-2 border-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider rounded-md shadow-[3px_3px_0px_0px_#171719] z-20">
                FIG. 01 — ARCHITECT IN SITU
              </div>

              <div className="relative z-10 w-full max-w-[360px] lg:max-w-[390px] group">
                <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-paper-tint shadow-[6px_6px_0px_0px_#171719]">
                  <img
                    src="/images/hero-portrait.jpg"
                    alt="Deep Bhanushali — Full-Stack Engineer stylized 3D portrait"
                    className="w-full h-auto object-cover object-top scale-[1.02] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-ink/90 backdrop-blur-sm text-paper px-4 py-2 border-t-2 border-ink flex justify-between items-center font-mono text-[11px]">
                    <span className="font-bold tracking-wider">PORTRAIT: DEEP B.</span>
                    <span className="text-coral font-bold uppercase">VADODARA · IN</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Editorial Hero Bottom Marquee */}
      <div className="border-t-2 border-ink bg-paper py-3 overflow-hidden">
        <div className="animate-marquee font-mono text-xs uppercase tracking-wider text-ink/80 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6 shrink-0" aria-hidden={dup === 1}>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-coral rounded-full shrink-0" />
                Operational Dashboards
              </span>
              <span className="text-ink/30">•</span>
              <span>PostgreSQL &amp; Drizzle ORM</span>
              <span className="text-ink/30">•</span>
              <span className="text-ink font-bold">Agentic QA (Proposal.biz)</span>
              <span className="text-ink/30">•</span>
              <span>Next.js &amp; TypeScript</span>
              <span className="text-ink/30">•</span>
              <span className="text-ultramarine font-bold">Redis &amp; MongoDB</span>
              <span className="text-ink/30">•</span>
              <span>Vitest · Playwright · Sentry</span>
              <span className="text-ink/30">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
