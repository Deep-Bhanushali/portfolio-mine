import React from 'react';
import { NeuralGraph } from './NeuralGraph';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-center pt-24 pb-16 border-b border-rule"
    >
      <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Headline, Copy, Actions */}
        <div className="lg:col-span-6 flex flex-col items-start justify-center">
          {/* Status Label */}
          <div className="inline-flex items-center gap-2 mb-6 px-2.5 py-1 rounded-pill bg-paper-2 border border-rule text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-ink-2">Deep Bhanushali</span>
            <span className="text-rule-2">/</span>
            <span>Available for technical roles</span>
          </div>

          {/* Headline: 6 words, <= 50 chars */}
          <h1 className="text-display font-light text-ink mb-6 text-balance">
            Engineering intelligent systems and embedded AI.
          </h1>

          {/* Sentence: 11 words, <= 12 words */}
          <p className="lead text-ink-2 mb-8">
            Computer Science engineer focused on real-time software, robotics, and machine intelligence.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#work"
              className="btn"
            >
              Explore projects
            </a>
            <a
              href="#contact"
              className="btn btn--line"
            >
              Get in touch
            </a>
          </div>

          {/* Telemetry specs: real credentials */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-rule w-full max-w-lg text-xs">
            <div>
              <div className="text-muted mb-1">Education</div>
              <div className="text-ink font-normal">B.Tech CSE (AI)</div>
              <div className="num text-muted mt-0.5">8.63 <span className="u">CGPA</span></div>
            </div>
            <div>
              <div className="text-muted mb-1">Practice</div>
              <div className="text-ink font-normal">EnactOn Tech</div>
              <div className="text-muted mt-0.5">MERN Intern</div>
            </div>
            <div>
              <div className="text-muted mb-1">Problem solving</div>
              <div className="text-ink font-normal">LeetCode Active</div>
              <div className="num text-muted mt-0.5">Consistent solver</div>
            </div>
          </div>
        </div>

        {/* Right Column: Stage with LiDAR Reality Capture */}
        <div className="lg:col-span-6">
          <NeuralGraph />
        </div>
      </div>
    </section>
  );
}
