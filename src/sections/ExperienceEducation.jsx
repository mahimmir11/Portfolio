import { motion } from 'motion/react';
import { Award, Briefcase, Download, GraduationCap } from 'lucide-react';
import HudFrame from '../components/HudFrame';
import SectionHeader from '../components/SectionHeader';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
} from '../data/education';
import { PROFILE } from '../data/profile';

export default function ExperienceEducation() {
  return (
    <section
      id="journey"
      className="relative overflow-x-clip scroll-mt-14 border-t border-white/[0.06] bg-[#080907] pt-6 pb-16 sm:pt-8 sm:pb-24 md:min-h-[calc(100vh-3.5rem)] md:pb-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            tag="CAREER // EXPERIENCE, EDUCATION & CREDENTIALS"
            title="Experience & Academic Record"
            subtitle="Verified engineering internships in Vadodara, formal computer applications degrees, and technical certifications."
          />
        </div>

        {/* Minimalist Recruiter Resume Quick Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border border-[#C6F36B]/20 bg-[#0D100B] px-5 py-4">
          <div className="flex items-center gap-3 font-mono text-xs text-[#F5F5F0]">
            <span className="h-2 w-2 rounded-full bg-[#C6F36B] shadow-[0_0_8px_#C6F36B]" />
            <span>FAST RECRUITER ACCESS // RESUME.PDF</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 bg-[#C6F36B] px-4 py-2 font-mono text-xs font-semibold tracking-[0.08em] uppercase text-[#080907] transition-colors hover:bg-[#d5f88d]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>DOWNLOAD RESUME.PDF</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT: Professional Experience Vertical Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-[#C6F36B]">
              <Briefcase className="h-4 w-4" />
              <span>PROFESSIONAL_EXPERIENCE</span>
            </div>

            <div className="relative space-y-6 border-l border-[#C6F36B]/22 pl-6 sm:pl-8">
              {EXPERIENCE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[30px] h-2.5 w-2.5 rounded-full border border-[#C6F36B] bg-[#080907] shadow-[0_0_10px_rgba(198,243,107,0.7)] sm:-left-[38px]"
                  />

                  <HudFrame glowOnHover className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                      <span className="text-[#C6F36B]">{item.company}</span>
                      <span className="text-[#93958E]">{item.duration}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#F5F5F0] sm:text-xl">
                      {item.position}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[#93958E]">
                      {item.location}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#93958E]">
                      {item.responsibilities}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/[0.08] bg-[#11140F] px-2 py-0.5 font-mono text-[10px] text-[#F5F5F0]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </HudFrame>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: Education & Certifications */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="mb-6 flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-[#C6F36B]">
                <GraduationCap className="h-4 w-4" />
                <span>EDUCATION_RECORD</span>
              </div>

              <div className="space-y-4">
                {EDUCATION.map((edu) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5 }}
                  >
                    <HudFrame glowOnHover className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase">
                        <span className="text-[#C6F36B]">DEGREE</span>
                        <span className="text-[#93958E]">{edu.graduationYear}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#F5F5F0] sm:text-xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#F5F5F0]/90">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-[#93958E]">
                        {edu.university === edu.institution
                          ? edu.location
                          : `${edu.university} · ${edu.location}`}
                      </p>
                    </HudFrame>
                  </motion.div>
                ))}
              </div>
            </div>

            {CERTIFICATIONS.length > 0 && (
              <div>
                <div className="mb-4 flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-[#C6F36B]">
                  <Award className="h-4 w-4" />
                  <span>CERTIFICATIONS_&_DEVELOPMENT</span>
                </div>
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <HudFrame key={cert.id} glowOnHover className="p-4">
                      <div className="font-display text-sm font-semibold text-[#F5F5F0]">
                        {cert.name}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-[#C6F36B]/85">
                        {cert.issuer}
                      </div>
                    </HudFrame>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
