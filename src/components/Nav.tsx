import React, { useEffect, useState } from 'react';

const navItems = ['about', 'work', 'exp', 'contact'];

export function Nav() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString('en-GB', {
          hour12: false,
          timeZone: 'UTC'
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-[200] border-b border-rule bg-paper">
      <div className="container flex items-center justify-between h-16">
        {/* Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 text-sm font-normal text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
        >
          <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-display font-medium text-ink">Deep Bhanushali</span>
          <span className="hidden sm:inline text-xs text-muted">Vadodara, IN</span>
        </a>

        {/* Section Navigation */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-6 text-sm text-muted">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-ink transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
            >
              {item === 'exp' ? 'Experience' : item === 'work' ? 'Projects' : item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </nav>

        {/* Right coordinates and CTA */}
        <div className="flex items-center gap-4 text-xs">
          <span className="hidden lg:inline num text-muted">{time || '00:00:00'} <span className="u">UTC</span></span>
          <a
            href="#contact"
            className="btn btn--line !min-h-[36px] !px-4 text-xs font-normal"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
