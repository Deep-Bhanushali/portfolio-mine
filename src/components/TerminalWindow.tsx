import React from 'react';

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  accent?: 'cyber' | 'signal' | 'warn';
}

export function TerminalWindow({
  title,
  children,
  className = ''
}: TerminalWindowProps) {
  return (
    <div className={`relative bg-paper-2 border border-rule ${className}`}>
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-rule bg-paper-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-rule-2" aria-hidden="true" />
          <span className="w-2 h-2 rounded-full bg-rule-2" aria-hidden="true" />
          <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
        </div>
        <span className="text-xs text-muted">
          {title}
        </span>
        <span className="text-xs text-muted num">[01]</span>
      </div>
      {/* Content */}
      <div className="relative">{children}</div>
    </div>
  );
}
