import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';
import { PROJECTS } from '../data/projects';

const FILTERS = ['ALL', 'LIVE SITES', 'SYSTEM BUILDS'];

export default function AllProjectsPage({ onBackHome }) {
  const [filter, setFilter] = useState('ALL');

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'LIVE SITES') return Boolean(project.liveUrl);
    if (filter === 'SYSTEM BUILDS') return !project.liveUrl;
    return true;
  });

  return (
    <section className="relative min-h-[calc(100vh-3.5rem)] overflow-x-clip bg-[#080907] pt-6 pb-16 sm:pt-8 sm:pb-24">
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Top Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex items-center"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome?.();
            }}
            className="group inline-flex items-center gap-2 border border-[#C6F36B]/28 bg-[#0D100B] px-4 py-2 font-mono text-xs tracking-[0.12em] uppercase text-[#F5F5F0] transition-all hover:border-[#C6F36B] hover:text-[#C6F36B]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C6F36B] transition-transform group-hover:-translate-x-1" />
            <span>BACK</span>
          </a>
        </motion.div>

        <SectionHeader
          tag="PROJECT ARCHIVE // ENGINEERING CATALOG"
          title="All Projects"
          subtitle="Explore web platforms, management portals, and mobile applications built across full-stack and cloud technologies."
        />

        {/* Quick Filter Bar */}
        <div className="mb-10 flex flex-wrap gap-2 border border-white/[0.08] bg-[#0D100B]/90 p-2">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? 'bg-[#C6F36B] font-semibold text-[#080907]'
                    : 'text-[#93958E] hover:text-[#F5F5F0]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* All Projects List */}
        <div className="space-y-8 lg:space-y-10">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
