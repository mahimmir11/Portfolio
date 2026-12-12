import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HudFrame from '../components/HudFrame';
import SectionHeader from '../components/SectionHeader';
import TechIcon from '../components/TechIcon';
import { SKILL_CATEGORIES, SKILLS } from '../data/skills';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(SKILL_CATEGORIES[0]);

  const categorySkills = useMemo(
    () => SKILLS.filter((skill) => skill.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="skills"
      className="relative overflow-x-clip scroll-mt-14 border-t border-white/[0.06] bg-[#0D100B]/40 pt-6 pb-16 sm:pt-8 sm:pb-24 md:min-h-[calc(100vh-3.5rem)] md:pb-28"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          tag="TECH_STACK // TECHNOLOGIES"
          title="Technical Capabilities"
          subtitle="Select a stack category to explore the technologies and tools I build with."
        />

        <HudFrame className="bg-[#080907]/90 p-3 sm:p-6 lg:p-8">
          {/* Always side-by-side: Categories on Left, Technologies on Right */}
          <div className="grid grid-cols-12 gap-3 sm:gap-5 lg:gap-8">
            {/* LEFT COLUMN: Categories */}
            <div className="col-span-5 border-r border-white/[0.08] pr-2.5 sm:col-span-4 sm:pr-4 lg:pr-6 xl:col-span-3">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[9px] tracking-[0.12em] uppercase text-[#93958E] sm:mb-3 sm:text-[10px] sm:tracking-[0.16em]">
                <span>CATEGORIES</span>
                <span className="hidden text-[#C6F36B] sm:inline">SELECT</span>
              </div>

              <div
                role="tablist"
                aria-label="Skill categories"
                className="grid grid-cols-1 gap-2 sm:gap-2.5"
              >
                {SKILL_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <motion.button
                      key={category}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.99 }}
                      className={`group relative flex items-center border px-2.5 py-2.5 text-left font-mono text-[10px] tracking-[0.08em] uppercase transition-colors sm:px-4 sm:py-3.5 sm:text-xs sm:tracking-[0.14em] ${
                        isActive
                          ? 'border-[#C6F36B] bg-[#C6F36B]/10 text-[#C6F36B] shadow-[0_0_20px_rgba(198,243,107,0.08)]'
                          : 'border-white/[0.08] bg-[#0D100B] text-[#93958E] hover:border-[#C6F36B]/35 hover:text-[#F5F5F0]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skillsCategoryIndicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#C6F36B] shadow-[0_0_10px_#C6F36B]"
                        />
                      )}
                      <span className="truncate pl-1 font-semibold">{category}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Animated Technologies Grid */}
            <div className="col-span-7 sm:col-span-8 xl:col-span-9">
              <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.12em] uppercase text-[#93958E] sm:mb-3 sm:text-[10px] sm:tracking-[0.16em]">
                <span className="truncate">{activeCategory} // STACK</span>
                <span className="hidden text-[#C6F36B] sm:inline">TECHNOLOGIES</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3.5 xl:grid-cols-3"
                >
                  {categorySkills.map((skill, idx) => (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0, y: 16, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.32,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -4 }}
                      className="group relative border border-white/[0.08] bg-[#11140F] p-3 transition-colors duration-200 hover:border-[#C6F36B]/50 hover:shadow-[0_0_26px_rgba(198,243,107,0.1)] sm:p-5"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-[#C6F36B] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-[#C6F36B] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />

                      <div className="flex items-start justify-between gap-2">
                        <motion.div
                          whileHover={{ rotate: 6, scale: 1.08 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                          className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#C6F36B]/20 bg-[#080907] text-[#93958E] transition-colors duration-200 group-hover:border-[#C6F36B]/65 group-hover:text-[#C6F36B] sm:h-11 sm:w-11"
                        >
                          <TechIcon iconKey={skill.iconKey} className="h-4 w-4 sm:h-5 sm:w-5" />
                        </motion.div>
                        <span className="truncate font-mono text-[9px] tracking-[0.1em] uppercase text-[#93958E] sm:text-[10px] sm:tracking-[0.14em]">
                          {skill.tag}
                        </span>
                      </div>

                      <div className="mt-2.5 sm:mt-4">
                        <h3 className="font-display text-xs font-semibold text-[#F5F5F0] transition-colors group-hover:text-[#C6F36B] sm:text-base">
                          {skill.name}
                        </h3>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </HudFrame>
      </div>
    </section>
  );
}
