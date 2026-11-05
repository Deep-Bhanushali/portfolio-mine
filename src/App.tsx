import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Splash } from './components/Splash';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Bento } from './components/Bento';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Marquee } from './components/Marquee';
import { ParticleField } from './components/ParticleField';

export function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative bg-paper text-ink min-h-screen">
      {/* Background layers */}
      <ParticleField />
      <Splash />

      {/* Reading Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-[300]"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* Primary Navigation */}
      <Nav />

      {/* Main Content Flow */}
      <main className="relative z-10">
        <Hero />
        <Marquee
          text="Artificial Intelligence · Embedded Systems · Real-Time Architectures"
          variant="primary"
        />
        <Bento />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
