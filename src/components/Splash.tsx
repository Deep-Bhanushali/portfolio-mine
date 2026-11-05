import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Splash() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // If user prefers reduced motion, dismiss immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsLoaded(true);
      return;
    }

    const startTime = performance.now();
    const duration = 750; // smooth 750ms calibration sequence

    let animId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 2);
      const currentPercent = Math.round(eased * 100);
      setProgress(currentPercent);

      if (ratio < 1) {
        animId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setIsLoaded(true), 150);
      }
    };

    animId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="system-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-[500] bg-paper flex items-center justify-center p-6"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="w-full max-w-sm ticks border border-rule bg-paper-2 p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                <span className="text-ink font-normal">Deep Bhanushali</span>
              </span>
              <span className="num text-ink-2">{progress}<span className="u">%</span></span>
            </div>

            {/* Hairline Progress Track */}
            <div className="h-[2px] w-full bg-rule/60 overflow-hidden relative" aria-hidden="true">
              <div
                className="h-full bg-accent transition-transform duration-75 ease-out"
                style={{
                  width: '100%',
                  transform: `translateX(${progress - 100}%)`
                }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-muted">
              <span>Initializing spatial telemetry</span>
              <span className="num">UTM-43N</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
