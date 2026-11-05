"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={hover ? { y: -3, transition: { duration: 0.2 } } : {}}
      className={cn(
        "group/card relative bg-white dark:bg-zinc-900/50 backdrop-blur-sm border border-zinc-200/90 dark:border-zinc-800/80 rounded-2xl p-6 transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
