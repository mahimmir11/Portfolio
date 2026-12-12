import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Github, Lock } from 'lucide-react';
import HudFrame from '../components/HudFrame';
import SectionHeader from '../components/SectionHeader';
import { PROJECTS } from '../data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] bg-[#080907] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          tag="PROJECTS // SELECTED ENGINEERING WORK"
          title="Featured Systems & Builds"
          subtitle="Full-stack web applications and digital platforms built across React, Node.js, relational SQL, MongoDB, and Firebase."
        />

        <div className="space-y-8 lg:space-y-10">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <HudFrame
                  glowOnHover
                  className="group overflow-hidden bg-[#0D100B]/70 p-5 sm:p-7 lg:p-8"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    {/* Project Visual Preview */}
                    <div
                      className={`lg:col-span-6 ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="relative overflow-hidden border border-[#C6F36B]/18 bg-[#080907]">
                        <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#11140F] px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] text-[#93958E]">
                          <span className="text-[#C6F36B]">{project.code}</span>
                          <span>{project.name} // PREVIEW</span>
                        </div>
                        <div className="aspect-[16/9] overflow-hidden">
                          <img
                            src={project.image}
                            alt={`${project.name} — ${project.subtitle}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div
                      className={`lg:col-span-6 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#C6F36B]">
                        <span>{project.code}</span>
                        <span className="h-px w-8 bg-[#C6F36B]/40" />
                        <span className="text-[#93958E]">{project.subtitle}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F5F0] transition-colors group-hover:text-[#C6F36B] sm:text-3xl">
                        {project.name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#93958E] sm:text-base">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <div className="mt-5">
                        <div className="mb-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#93958E]">
                          KEY_MODULES
                        </div>
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-2 text-xs text-[#F5F5F0]/88 sm:text-sm"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C6F36B]" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack Tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#C6F36B]/20 bg-[#11140F] px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] text-[#C6F36B]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons (Only active links when verified URLs are provided) */}
                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-5">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-[2px] bg-[#C6F36B] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.1em] uppercase text-[#080907] transition-all hover:bg-[#d5f88d] hover:shadow-[0_0_20px_rgba(198,243,107,0.35)]"
                          >
                            <span>LIVE DEMO</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span
                            title="Add liveUrl in src/data/projects.js when deployed"
                            className="inline-flex items-center gap-2 rounded-[2px] border border-white/[0.1] bg-[#11140F] px-4 py-2.5 font-mono text-[11px] tracking-[0.1em] uppercase text-[#93958E]"
                          >
                            <Lock className="h-3 w-3 text-[#C6F36B]/70" />
                            <span>LIVE DEMO // URL PENDING</span>
                          </span>
                        )}

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-[2px] border border-[#C6F36B]/30 bg-[#080907] px-4 py-2.5 font-mono text-xs tracking-[0.1em] uppercase text-[#F5F5F0] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GITHUB</span>
                          </a>
                        ) : (
                          <span
                            title="Add repoUrl in src/data/projects.js when public"
                            className="inline-flex items-center gap-2 rounded-[2px] border border-white/[0.1] bg-[#11140F] px-4 py-2.5 font-mono text-[11px] tracking-[0.1em] uppercase text-[#93958E]"
                          >
                            <Github className="h-3 w-3 text-[#93958E]" />
                            <span>REPO // LINK PENDING</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </HudFrame>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
