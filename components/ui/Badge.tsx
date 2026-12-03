import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import React from "react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "coral" | "ultramarine" | "emerald" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-paper-tint text-ink border border-ink/25",
    coral: "bg-coral/15 text-coral-dark border border-coral/40",
    ultramarine: "bg-ultramarine/10 text-ultramarine border border-ultramarine/30",
    emerald: "bg-emerald-100 text-emerald-800 border border-emerald-300",
    outline: "bg-transparent text-ink border border-ink",
  };

  return (
    <span
      className={cn(
        "px-2.5 py-0.5 rounded-sm text-[11px] font-mono tracking-tight inline-flex items-center gap-1.5 font-bold uppercase",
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
  accent?: "coral" | "ultramarine";
  className?: string;
}

export function SectionHeader({
  tag,
  title,
  subtitle,
  accent = "ultramarine",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-end justify-between pb-8 mb-12 border-b-2 border-ink gap-4",
        className
      )}
    >
      <div>
        {tag && (
          <div
            className={cn(
              "font-mono text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2",
              accent === "coral" ? "text-coral" : "text-ultramarine"
            )}
          >
            <span
              className={cn(
                "w-3 h-3 inline-block",
                accent === "coral" ? "bg-coral" : "bg-ultramarine"
              )}
            />
            <span>{tag}</span>
          </div>
        )}
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tighter text-ink leading-[0.95]">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="font-mono text-xs text-ink-muted max-w-md leading-relaxed md:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}
