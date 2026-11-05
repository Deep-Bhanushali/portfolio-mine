import React from 'react';

interface MarqueeProps {
  text: string;
  speed?: number;
  variant?: 'primary' | 'secondary';
}

export function Marquee({
  text,
  variant = 'primary'
}: MarqueeProps) {
  const isPrimary = variant === 'primary';

  return (
    <div
      className={`relative w-full overflow-hidden border-y border-rule py-3 ${
        isPrimary ? 'bg-paper-2/50' : 'bg-paper-3/40'
      }`}
      aria-label="Status readout"
    >
      <div className="container flex items-center justify-between text-xs text-muted">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-ink-2 font-normal">{text}</span>
        </div>
        <div className="hidden sm:flex items-center gap-6 text-[11px] text-muted num">
          <span>Lat: 22.3072° N</span>
          <span>Lon: 73.1812° E</span>
          <span className="text-accent">Live telemetry</span>
        </div>
      </div>
    </div>
  );
}
