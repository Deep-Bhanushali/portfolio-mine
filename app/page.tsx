import { Navbar } from "@/components/layout/Navbar";
import { Footer, BackToTop } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-paper text-ink selection:bg-coral selection:text-white">
      <Navbar />

      <div className="flex flex-col">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
      </div>

      <Footer />
      <BackToTop />
    </main>
  );
}
