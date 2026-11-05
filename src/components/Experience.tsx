import React from 'react';

const history = [
  {
    role: 'MERN Stack Developer',
    entity: 'EnactOn Technologies Pvt Ltd',
    type: 'Junior Software Engineer',
    period: '06/2025 – Present',
    location: 'Vadodara, Gujarat',
    points: [
      'Engineered full-stack applications with MongoDB, Express.js, React.js, and Node.js.',
      'Implemented secure REST endpoints with JWT and bcrypt authentication plus role-based access control.',
      'Optimized database indexing and queries for candidate tracking systems and transactional workflows.',
      'Collaborated in Agile sprints with continuous integration, code reviews, and production bug triage.'
    ]
  },
  {
    role: 'B.Tech in Computer Science Engineering (AI)',
    entity: 'Parul University',
    type: 'Degree Program',
    period: '06/2022 – Present',
    location: 'Vadodara, Gujarat',
    points: [
      'Specialized in Artificial Intelligence, machine learning architectures, and neural network optimization.',
      'Maintained a cumulative grade point average of 8.63 CGPA across core engineering curricula.',
      'Conducted projects spanning computer vision with OpenCV, TensorFlow models, and cloud-backed services.'
    ]
  },
  {
    role: 'Intermediate (CBSE) and Matriculation (MHSE)',
    entity: 'M.K. Mehta School & St. Xavier\'s High School',
    type: 'Secondary Education',
    period: '04/2019 – 03/2022',
    location: 'Gujarat & Maharashtra',
    points: [
      'Physics, Chemistry, and Mathematics focus in Senior Secondary.',
      'Completed secondary education with 83.0% distinction at St. Xavier\'s High School.'
    ]
  }
];

export function Experience() {
  return (
    <section id="exp" className="py-24 border-b border-rule scroll-mt-16">
      <div className="container">
        {/* Section Heading */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>Career & Education Record</span>
          </div>
          <h2 className="text-section font-light text-ink mb-4">
            Professional trajectory and academic credentials.
          </h2>
          <p className="lead text-ink-2">
            Verified industry experience building commercial web systems alongside academic research in AI.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6">
          {history.map((item, index) => (
            <div
              key={index}
              className="ticks border border-rule bg-paper-2/60 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Meta column */}
                <div className="lg:col-span-4 space-y-1">
                  <div className="text-xs text-muted num">{item.period}</div>
                  <div className="text-sm font-medium text-ink">{item.entity}</div>
                  <div className="text-xs text-muted">{item.location} · {item.type}</div>
                </div>

                {/* Content column */}
                <div className="lg:col-span-8">
                  <h3 className="text-lg font-normal text-ink mb-4">
                    {item.role}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-ink-2">
                    {item.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-rule-2 mt-2 flex-shrink-0" aria-hidden="true" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
