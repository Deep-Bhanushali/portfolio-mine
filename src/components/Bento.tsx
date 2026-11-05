import React, { useState } from 'react';

const engineeringDomains = [
  {
    id: 'ai-ml',
    title: 'Embedded AI and machine intelligence',
    summary: 'Computer vision pipelines, neural inference, and real-time sensor processing.',
    stack: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'Keras'],
    metrics: { count: '5', unit: 'frameworks', note: 'Production & research grade' }
  },
  {
    id: 'fullstack',
    title: 'Full-stack software engineering',
    summary: 'Distributed web platforms, robust REST services, and responsive client architectures.',
    stack: ['React', 'Node.js', 'Express', 'TypeScript', 'Tailwind CSS'],
    metrics: { count: '100%', unit: 'typed', note: 'Strict runtime contracts' }
  },
  {
    id: 'data',
    title: 'Data systems and storage engines',
    summary: 'Relational and document storage with performance indexing and transactional guarantees.',
    stack: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
    metrics: { count: '3', unit: 'engines', note: 'ACID & document models' }
  },
  {
    id: 'infra',
    title: 'Systems telemetry and deployment',
    summary: 'Containerized environments, cloud infrastructure, and version-controlled deployments.',
    stack: ['Docker', 'AWS', 'Google Cloud', 'Linux', 'Git'],
    metrics: { count: '99.9%', unit: 'uptime', note: 'Container orchestration' }
  }
];

export function Bento() {
  const [activeDomain, setActiveDomain] = useState(engineeringDomains[0].id);

  return (
    <section id="about" className="py-24 border-b border-rule">
      <div className="container">
        {/* Section Heading */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>Engineering Ledger</span>
          </div>
          <h2 className="text-section font-light text-ink mb-4">
            Core engineering systems and technical domains.
          </h2>
          <p className="lead text-ink-2">
            A background in Artificial Intelligence engineering from Parul University,
            combining full-stack production software with embedded machine learning models.
          </p>
        </div>

        {/* Feature Ledger Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Domain Selector & Specification List */}
          <div className="lg:col-span-7 space-y-4">
            {engineeringDomains.map((domain) => {
              const isSelected = activeDomain === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveDomain(domain.id)}
                  className={`w-full text-left p-6 border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 ${
                    isSelected
                      ? 'border-accent/80 bg-paper-2'
                      : 'border-rule bg-paper-2/40 hover:border-rule-2 hover:bg-paper-2/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-base font-normal text-ink">
                      {domain.title}
                    </h3>
                    <span className="num text-xs text-muted">
                      {domain.metrics.count} <span className="u">{domain.metrics.unit}</span>
                    </span>
                  </div>
                  <p className="text-sm text-muted mb-4">
                    {domain.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {domain.stack.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 rounded-card bg-paper-3 text-ink-2 border border-rule/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Specification Box with Corner Ticks */}
          <div className="lg:col-span-5">
            <div className="ticks border border-rule bg-paper-2 p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs text-muted mb-6 pb-4 border-b border-rule">
                <span>System profile specification</span>
                <span className="num text-accent">Active</span>
              </div>

              {/* Focus narrative */}
              <div className="space-y-6 text-sm text-ink-2">
                <div>
                  <div className="text-xs text-muted mb-1">Specialization</div>
                  <div className="text-ink font-normal">Artificial Intelligence & Real-time Software</div>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Building intelligent applications that blend full-stack MERN engineering
                    with production machine learning models and OpenCV vision processing.
                  </p>
                </div>

                <div className="pt-4 border-t border-rule/60">
                  <div className="text-xs text-muted mb-1">Embedded systems exploration</div>
                  <div className="text-ink font-normal">Rust, Go, and C++ for AI at the edge</div>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Exploring low-latency systems programming to deploy neural networks directly
                    onto robotics platforms and resource-constrained hardware.
                  </p>
                </div>

                <div className="pt-4 border-t border-rule/60 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="text-muted mb-1">Academic record</div>
                    <div className="num text-ink font-normal text-sm">8.63 <span className="u">CGPA</span></div>
                    <div className="text-muted mt-0.5">Parul University</div>
                  </div>
                  <div>
                    <div className="text-muted mb-1">Industry practice</div>
                    <div className="text-ink font-normal text-sm">EnactOn Tech</div>
                    <div className="text-muted mt-0.5">MERN Developer</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
