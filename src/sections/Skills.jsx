import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionHeader from '../components/SectionHeader';
import TechIcon from '../components/TechIcon';
import { SKILL_CATEGORIES, SKILLS } from '../data/skills';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredSkills =
    activeCategory === 'ALL'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] bg-[#0D100B]/40 py-20 sm:py-28"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          tag="TECH_STACK // TECHNOLOGIES"
          title="Technical Capabilities"
          subtitle="Core frontend, backend, database, tooling, and UI engineering stack used across full-stack projects."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="mb-10 flex flex-wrap gap-2 border border-white/[0.08] bg-[#080907]/90 p-2"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors ${
                  isSelected
                    ? 'text-[#080907]'
                    : 'text-[#93958E] hover:text-[#F5F5F0]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skillTabHighlight"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 bg-[#C6F36B]"
                  />
                )}
                <span className="relative z-10 font-semibold">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Technical Skills Grid */}
        <motion.div layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(index * 0.02, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="group relative border border-white/[0.08] bg-[#11140F] p-5 transition-colors duration-200 hover:border-[#C6F36B]/45 hover:shadow-[0_0_24px_rgba(198,243,107,0.08)]"
              >
                {/* Corner accent on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l border-[#C6F36B] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r border-b border-[#C6F36B] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#C6F36B]/20 bg-[#080907] text-[#93958E] transition-all duration-200 group-hover:border-[#C6F36B]/60 group-hover:text-[#C6F36B]">
                    <TechIcon iconKey={skill.iconKey} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#93958E]">
                    {skill.category}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-base font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#C6F36B]">
                    {skill.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#93958E]/80">
                    {skill.tag}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
