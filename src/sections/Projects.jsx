import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';
import { PROJECTS } from '../data/projects';

const FEATURED_COUNT = 3;

export default function Projects({ onViewAllProjects }) {
  const featuredProjects = PROJECTS.slice(0, FEATURED_COUNT);
  const hasMoreProjects = PROJECTS.length > FEATURED_COUNT;

  return (
    <section
      id="projects"
      className="relative overflow-x-clip scroll-mt-14 border-t border-white/[0.06] bg-[#080907] pt-6 pb-16 sm:pt-8 sm:pb-24 md:min-h-[calc(100vh-3.5rem)] md:pb-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          tag="PROJECTS // SELECTED ENGINEERING WORK"
          title="Featured Systems & Builds"
          subtitle="Highlighted production websites and full-stack platforms. Explore more projects to view additional builds."
        />

        <div className="space-y-8 lg:space-y-10">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Clean Show More Projects Button Only */}
        {hasMoreProjects && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex justify-center"
          >
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onViewAllProjects?.();
              }}
              className="group inline-flex items-center gap-2.5 rounded-[2px] bg-[#C6F36B] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#080907] transition-all duration-200 hover:bg-[#d5f88d] hover:shadow-[0_0_26px_rgba(198,243,107,0.4)]"
            >
              <span>SHOW MORE PROJECTS</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
