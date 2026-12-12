import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import BootLoader from './components/BootLoader';
import Navbar from './components/Navbar';
import { useActiveSection } from './hooks/useActiveSection';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import DevLogs from './sections/DevLogs';
import ExperienceEducation from './sections/ExperienceEducation';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const SECTION_IDS = [
  'hero',
  'about',
  'projects',
  'skills',
  'logs',
  'journey',
  'contact',
];

export default function App() {
  const [booted, setBooted] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080907] text-[#F5F5F0]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-[#C6F36B] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#080907]"
        >
          SKIP TO CONTENT
        </a>

        {!booted && <BootLoader onComplete={() => setBooted(true)} />}

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <DevLogs />
          <ExperienceEducation />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
