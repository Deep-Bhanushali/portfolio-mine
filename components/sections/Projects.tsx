"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, Project } from "@/data/projects";
import { SectionHeader } from "@/components/ui/Badge";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const CATEGORIES = ["All", "MERN Stack", "Next.js", "AI/ML"];

export function Projects() {
  const [selectedTag, setSelectedTag] = useState("All");

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(selectedTag));

  return (
    <section id="projects" className="py-20 lg:py-24 border-b-2 border-ink bg-paper">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionHeader
          tag="SECTION 01 / FOLIO REPERTOIRE"
          title="Selected Work"
          subtitle="Production full-stack platforms, real-time operational dashboards, and applied ML deployments built for speed, precision, and scale."
          accent="ultramarine"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {CATEGORIES.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase tracking-wider border-2 border-ink transition-all cursor-pointer ${
                  active
                    ? "bg-ink text-paper shadow-[3px_3px_0px_0px_#FF6157]"
                    : "bg-paper text-ink hover:bg-paper-tint"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Alternating 70/30 Editorial Grid:
            Row 1: [70% Wide, 30% Small]
            Row 2: [30% Small, 70% Wide]
            Row 3: [70% Wide, 30% Small] */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 items-stretch">
          {filteredProjects.map((project, index) => {
            const row = Math.floor(index / 2);
            const posInRow = index % 2;
            const isLoneLast =
              index === filteredProjects.length - 1 &&
              filteredProjects.length % 2 === 1;
            const isWide =
              isLoneLast || (row % 2 === 0 ? posInRow === 0 : posInRow === 1);

            return isWide ? (
              <EditorialWideCard
                key={project.id}
                project={project}
                index={index}
                fullWidth={isLoneLast}
              />
            ) : (
              <EditorialTallCard
                key={project.id}
                project={project}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectPreview({
  project,
  aspectClass,
  showSysId = false,
}: {
  project: Project;
  aspectClass: string;
  showSysId?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${aspectClass} bg-ink/5 border-b-2 border-ink`}>
      {project.image && (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
        />
      )}
      {showSysId && (
        <div className="absolute top-4 left-4 font-mono text-[10px] font-bold bg-ink/90 text-paper px-2.5 py-1 rounded border border-paper/20 uppercase z-10">
          SYS·ID: {project.id}
        </div>
      )}
      <a
        href={project.liveDemo}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 bg-ink/75 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center z-20"
      >
        <span className="w-11 h-11 rounded-full bg-coral text-white flex items-center justify-center mb-3 shadow-[2px_2px_0px_0px_#ffffff]">
          <ArrowUpRight size={18} />
        </span>
        <span className="px-4 py-2 bg-paper text-ink font-mono text-xs font-bold uppercase tracking-widest rounded-md border border-ink shadow-[2px_2px_0px_0px_#FF6157]">
          Open Live Demo
        </span>
      </a>
    </div>
  );
}

function EditorialWideCard({
  project,
  index,
  fullWidth = false,
}: {
  project: Project;
  index: number;
  fullWidth?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 2) * 0.06 }}
      className={`col-span-1 ${
        fullWidth ? "lg:col-span-10" : "lg:col-span-7"
      } group relative bg-paper-tint rounded-3xl border-2 border-ink overflow-hidden shadow-[6px_6px_0px_0px_#171719] hover:shadow-[10px_10px_0px_0px_#171719] transition-all duration-300 flex flex-col justify-between`}
    >
      <div>
        <div className="px-6 py-3 bg-paper border-b-2 border-ink flex flex-wrap justify-between items-center gap-2 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-ultramarine rounded-full" />
            <span className="font-bold text-ink uppercase tracking-wider">
              PROJECT NO. {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-ink/40">/ {project.tags.join(" · ")}</span>
          </div>
          <span className="px-2 py-0.5 bg-ultramarine/10 text-ultramarine font-bold rounded border border-ultramarine/30 text-[10px] uppercase">
            {index === 0 ? "Featured Build" : project.tags[0]}
          </span>
        </div>

        <ProjectPreview
          project={project}
          aspectClass="aspect-[16/9]"
          showSysId
        />
      </div>

      <div className="p-6 sm:p-8 bg-paper flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-ink group-hover:text-ultramarine transition-colors">
                {project.title}
              </h3>
              {project.highlight && (
                <p className="font-mono text-xs text-ink-muted uppercase tracking-wider mt-1">
                  {project.highlight}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                className="p-2.5 border-2 border-ink rounded-lg bg-paper hover:bg-paper-tint text-ink transition-colors"
              >
                <FaGithub size={16} />
              </a>
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink text-paper font-mono text-xs font-bold uppercase rounded-lg hover:bg-ultramarine transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <p className="text-ink/80 text-sm mt-4 leading-relaxed max-w-2xl">
            {project.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-ink/15 flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="text-ink-muted">Stack:</span>
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 bg-paper-tint border border-ink/20 rounded text-[11px] font-semibold text-ink"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function EditorialTallCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 2) * 0.08 }}
      className="col-span-1 lg:col-span-3 group relative bg-paper-tint rounded-3xl border-2 border-ink overflow-hidden shadow-[6px_6px_0px_0px_#171719] hover:shadow-[10px_10px_0px_0px_#171719] transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="px-6 py-3 bg-paper border-b-2 border-ink flex justify-between items-center font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-coral rounded-full" />
            <span className="font-bold text-ink uppercase tracking-wider">
              PROJECT NO. {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded border border-emerald-300 text-[10px] uppercase">
            {project.tags[0]}
          </span>
        </div>

        <ProjectPreview
          project={project}
          aspectClass="aspect-[4/3]"
        />
      </div>

      <div className="p-6 bg-paper flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-2xl uppercase tracking-tight text-ink group-hover:text-coral transition-colors">
            {project.title}
          </h3>
          {project.highlight && (
            <p className="font-mono text-[11px] text-ink-muted uppercase tracking-wider mt-1">
              {project.highlight}
            </p>
          )}
          <p className="text-ink/80 text-sm mt-3 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-ink/15 space-y-4">
          <div className="font-mono text-xs text-ink font-semibold">
            {project.tech.slice(0, 5).join(" • ")}
          </div>
          <div className="flex items-center justify-between gap-2">
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-ink text-paper font-mono text-xs font-bold uppercase rounded-lg hover:bg-coral transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 border-2 border-ink rounded-lg font-mono text-xs font-bold text-ink hover:bg-paper-tint transition-colors"
            >
              <FaGithub size={14} />
              <span>Code</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
