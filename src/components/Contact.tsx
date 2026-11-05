import React, { useState } from 'react';

const socials = [
  {
    name: 'LinkedIn',
    handle: 'deep-bhanushali',
    url: 'https://www.linkedin.com/in/deep-bhanushali-73307a341'
  },
  {
    name: 'GitHub',
    handle: 'Deep-Bhanushali',
    url: 'https://github.com/Deep-Bhanushali'
  },
  {
    name: 'LeetCode',
    handle: 'DeepBhanushali24',
    url: 'https://leetcode.com/u/DeepBhanushali24/'
  }
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 border-b border-rule">
      <div className="container">
        {/* Section Heading */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>Direct Communications</span>
          </div>
          <h2 className="text-section font-light text-ink mb-4">
            Initiate dialogue or review technical roles.
          </h2>
          <p className="lead text-ink-2">
            Open to software engineering, robotics, and embedded AI positions. Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="ticks border border-rule bg-paper-2 p-6 sm:p-8">
              <h3 className="text-base font-normal text-ink mb-6">
                Direct coordinates
              </h3>

              <div className="space-y-4 text-sm">
                <div>
                  <div className="text-xs text-muted mb-1">Email address</div>
                  <a
                    href="mailto:bhanushalideep24@gmail.com"
                    className="text-ink hover:text-accent transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
                  >
                    bhanushalideep24@gmail.com
                  </a>
                </div>

                <div>
                  <div className="text-xs text-muted mb-1">Telephone</div>
                  <a
                    href="tel:+919359472291"
                    className="text-ink hover:text-accent transition-colors duration-200 num focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
                  >
                    +91 93594 72291
                  </a>
                </div>

                <div>
                  <div className="text-xs text-muted mb-1">Physical base</div>
                  <div className="text-ink-2">
                    Vadodara, Gujarat, India (22.3072° N, 73.1812° E)
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-rule space-y-3">
                <div className="text-xs text-muted">Verified developer profiles</div>
                <div className="flex flex-col gap-2">
                  {socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-1.5 text-xs text-muted hover:text-ink transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
                    >
                      <span className="text-ink-2">{s.name}</span>
                      <span className="text-muted">{s.handle} ↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact transmission form */}
          <div className="lg:col-span-7">
            <div className="ticks border border-rule bg-paper-2 p-6 sm:p-8">
              <h3 className="text-base font-normal text-ink mb-6">
                Send a direct message
              </h3>

              {submitted ? (
                <div className="p-6 border border-rule bg-paper-3 text-center space-y-2">
                  <div className="w-2 h-2 rounded-full bg-accent mx-auto" aria-hidden="true" />
                  <div className="text-sm font-medium text-ink">Message acknowledged</div>
                  <p className="text-xs text-muted">
                    Your inquiry has been received. You can also write directly to{' '}
                    <a href="mailto:bhanushalideep24@gmail.com" className="text-ink underline">
                      bhanushalideep24@gmail.com
                    </a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-muted mb-1.5">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 rounded-card bg-paper-3 border border-rule text-sm text-ink placeholder:text-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs text-muted mb-1.5">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-3.5 py-2.5 rounded-card bg-paper-3 border border-rule text-sm text-ink placeholder:text-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs text-muted mb-1.5">
                      Message or proposal
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Details regarding your team, role, or collaboration..."
                      className="w-full px-3.5 py-2.5 rounded-card bg-paper-3 border border-rule text-sm text-ink placeholder:text-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 transition-colors duration-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn w-full sm:w-auto"
                  >
                    Transmit message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Mast Footer */}
        <footer className="mt-24 pt-8 border-t border-rule flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-ink">Deep Bhanushali</span>
            <span>·</span>
            <span>Systems & AI Engineer</span>
          </div>
          <div>
            Built with React, Vite & Tailwind CSS · Redesigned with Hallmark
          </div>
        </footer>
      </div>
    </section>
  );
}
