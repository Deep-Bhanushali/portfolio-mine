import React, { useState } from 'react';

const projects = [
  {
    id: 'archaeolearn',
    title: 'ArchaeoLearn',
    category: 'MERN stack and AI/ML model integration',
    description:
      'Immersive archaeology and historical research platform with machine learning artifact recognition, interactive timeline navigation, and real-time knowledge queries.',
    features: [
      'Neural artifact identification model trained for cultural heritage objects',
      'Real-time communication using Socket.IO for interactive research sessions',
      'Geospatial world-map discovery and visual archaeological records'
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'TensorFlow.js', 'Python', 'Tailwind CSS'],
    link: 'https://github.com/Deep-Bhanushali'
  },
  {
    id: 'farmmart',
    title: 'FarmMart',
    category: 'Direct agricultural e-commerce engine',
    description:
      'Peer-to-peer marketplace directly connecting regional agricultural producers with consumer demand, featuring live inventory records and Stripe checkout.',
    features: [
      'Dual role-based dashboards with granular permission boundaries',
      'Order state-machine lifecycle with automated webhook confirmations',
      'Optimized catalog queries and persistent cart management'
    ],
    stack: ['Next.js 14', 'TypeScript', 'MongoDB', 'Stripe', 'Node.js API'],
    link: 'https://github.com/Deep-Bhanushali'
  },
  {
    id: 'rentify',
    title: 'Rentify',
    category: 'Equipment rental and asset lifecycle platform',
    description:
      'Commercial rental engine managing catalog listings, security deposits, structured approval workflows, and automated invoice delivery.',
    features: [
      'Relational schema architecture with Prisma ORM and PostgreSQL',
      'Automated PDF invoice generation and transaction receipts via Nodemailer',
      'Full lifecycle tracking covering dispatch, active lease, and return inspection'
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe', 'Tailwind CSS'],
    link: 'https://github.com/Deep-Bhanushali'
  }
];

export function Projects() {
  const [active, setActive] = useState(0);
  const p = projects[active];

  return (
    <section id="work" className="py-24 border-b border-rule scroll-mt-16">
      <div className="container">
        {/* Section Heading */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>Project Index</span>
          </div>
          <h2 className="text-section font-light text-ink mb-4">
            Engineered software systems and applications.
          </h2>
          <p className="lead text-ink-2">
            Selected full-stack and machine intelligence builds designed for production reliability.
          </p>
        </div>

        {/* Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Navigation Column */}
          <div className="lg:col-span-5 space-y-3">
            {projects.map((proj, i) => {
              const isSelected = active === i;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`w-full text-left p-5 border text-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 ${
                    isSelected
                      ? 'border-accent/80 bg-paper-2'
                      : 'border-rule bg-paper-2/40 hover:border-rule-2 hover:bg-paper-2/70'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-medium text-ink">{proj.title}</span>
                    <span className="num text-xs text-muted">0{i + 1}</span>
                  </div>
                  <div className="text-xs text-muted">
                    {proj.category}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Project Card */}
          <div className="lg:col-span-7">
            <div className="ticks border border-rule bg-paper-2 p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs text-muted mb-6 pb-4 border-b border-rule">
                <span>{p.category}</span>
                <span className="num text-ink-2">Index 0{active + 1} / 0{projects.length}</span>
              </div>

              <h3 className="text-2xl font-light text-ink mb-4">
                {p.title}
              </h3>

              <p className="text-sm text-ink-2 leading-relaxed mb-6">
                {p.description}
              </p>

              <div className="space-y-3 mb-8">
                <div className="text-xs text-muted font-normal">Technical architecture highlights</div>
                <ul className="space-y-2 text-xs text-ink-2">
                  {p.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-accent mt-2 flex-shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-rule flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-card bg-paper-3 text-ink-2 border border-rule/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--line !min-h-[36px] !px-4 text-xs font-normal"
                >
                  View repository
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
