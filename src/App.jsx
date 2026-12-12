import { useEffect, useState } from 'react';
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
import AllProjectsPage from './pages/AllProjectsPage';

const SECTION_IDS = [
  'hero',
  'about',
  'projects',
  'skills',
  'journey',
  'contact',
];

function isProjectsRoute() {
  return window.location.pathname.replace(/\/+$/, '') === '/projects';
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const [view, setView] = useState(() => (isProjectsRoute() ? 'projects' : 'home'));
  const [activeSection, lockActiveSection] = useActiveSection(SECTION_IDS, view);

  useEffect(() => {
    const handlePopState = () => {
      setView(isProjectsRoute() ? 'projects' : 'home');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openAllProjects = () => {
    if (!isProjectsRoute()) {
      window.history.pushState({}, '', '/projects');
    }
    setView('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHomeSection = (sectionId = 'hero') => {
    lockActiveSection(sectionId || 'hero');

    const scrollTarget = () => {
      if (!sectionId || sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (view !== 'home') {
      window.history.pushState({}, '', sectionId === 'hero' ? '/' : `/#${sectionId}`);
      setView('home');
      setTimeout(scrollTarget, 60);
    } else {
      scrollTarget();
    }
  };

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

        <Navbar
          activeSection={view === 'projects' ? 'projects' : activeSection}
          onNavigate={navigateHomeSection}
        />

        <main id="main-content">
          {view === 'projects' ? (
            <AllProjectsPage onBackHome={() => navigateHomeSection('projects')} />
          ) : (
            <>
              <Hero />
              <About />
              <Projects onViewAllProjects={openAllProjects} />
              <Skills />
              <DevLogs />
              <ExperienceEducation />
              <Contact />
            </>
          )}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
