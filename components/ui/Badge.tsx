import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import React from "react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "blue" | "violet" | "slate" | "emerald" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-zinc-100 dark:bg-[#1a2234] text-zinc-700 dark:text-slate-200 border border-zinc-200/80 dark:border-[#2a364d]",
    blue: "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-sky-300 border border-blue-200/60 dark:border-blue-700/60",
    violet: "bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200/60 dark:border-violet-700/60",
    slate: "bg-zinc-100 dark:bg-[#151b28] text-zinc-600 dark:text-slate-300 border border-zinc-200 dark:border-[#263044]",
    emerald: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-700/60",
    outline: "border border-zinc-300 dark:border-[#263044] text-zinc-700 dark:text-slate-300 bg-transparent",
  };

  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-full text-[11px] font-mono tracking-tight inline-flex items-center gap-1.5 transition-colors",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  tag,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" ? "text-center mx-auto" : "text-left",
        className
      )}
    >
      {tag && (
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-sky-400" />
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-sky-300 font-semibold">
            {tag}
          </span>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base text-zinc-600 dark:text-slate-300 max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
