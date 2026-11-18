import { Navbar } from "@/components/layout/Navbar";
import { Footer, BackToTop } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-zinc-900 selection:text-white dark:selection:bg-blue-500 dark:selection:text-white">
      <Navbar />

      <div className="flex flex-col">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Certifications />
        <Contact />
      </div>

      <Footer />
      <BackToTop />

      {/* Subtle Micro-Spotlight */}
      <SpotlightGlow />
    </main>
  );
}

function SpotlightGlow() {
  return (
    <div
      aria-hidden="true"
      className="hidden md:block fixed inset-0 pointer-events-none z-30 opacity-50 dark:opacity-30 transition-opacity"
      style={{
        background: `radial-gradient(550px at var(--mouse-x, -500px) var(--mouse-y, -500px), rgba(56, 189, 248, 0.12), transparent 75%)`,
      }}
    />
  );
}
