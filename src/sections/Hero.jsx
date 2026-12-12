import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import LaserBeams from '../components/LaserBeams';
import SystemMonitorHUD from '../components/SystemMonitorHUD';
import { PROFILE } from '../data/profile';

const STACKED_LINES = [
  { text: 'FULL', isLime: false },
  { text: 'STACK', isLime: false },
  { text: 'DEV', isLime: true, hasCursor: true },
];

export default function Hero() {
  const { socials } = PROFILE;

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-3.5rem)] items-center overflow-hidden bg-[#080907]"
    >
      <LaserBeams />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* LEFT COLUMN: Status Pill, Oversized Typography, Intro, Actions */}
          <div className="md:col-span-6">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#C6F36B]/22 bg-[#0D100B]/85 px-3 py-1.5 sm:mb-7 sm:gap-2.5 sm:px-3.5"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6F36B] shadow-[0_0_8px_#C6F36B]" />
              <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#C6F36B] sm:text-[11px] sm:tracking-[0.14em]">
                {PROFILE.statusLabel}
              </span>
            </motion.div>

            {/* Stacked Hero Heading */}
            <h1 className="font-display text-[clamp(3.1rem,11.5vw,6.8rem)] font-bold uppercase leading-[0.87] tracking-[-0.04em] md:text-[clamp(3.5rem,7.2vw,6.8rem)]">
              <span className="sr-only">
                {PROFILE.name} — {PROFILE.title}
              </span>
              {STACKED_LINES.map((line, index) => (
                <span key={line.text} className="block overflow-hidden py-0.5">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + index * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-flex items-baseline ${
                      line.isLime ? 'text-[#C6F36B]' : 'text-[#F5F5F0]'
                    }`}
                  >
                    {line.text}
                    {line.hasCursor && (
                      <span
                        aria-hidden="true"
                        className="animate-cursor-blink ml-0.5 inline-block text-[#F5F5F0]"
                      >
                        _
                      </span>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[470px] text-[15px] leading-[1.68] text-[#93958E] sm:text-base"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* CTA, Minimalist Resume Quick-View & Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-[2px] bg-[#C6F36B] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-[#080907] transition-all duration-200 hover:bg-[#d5f88d] hover:shadow-[0_0_26px_rgba(198,243,107,0.42)]"
              >
                <span>VIEW PROJECTS</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#C6F36B]/30 bg-[#0D100B]/90 px-4 py-3.5 font-mono text-xs tracking-[0.1em] uppercase text-[#F5F5F0] transition-all duration-200 hover:border-[#C6F36B] hover:text-[#C6F36B] hover:shadow-[0_0_18px_rgba(198,243,107,0.18)]"
              >
                <Download className="h-3.5 w-3.5 text-[#C6F36B]" />
                <span>RESUME.PDF</span>
              </a>

              <div className="flex items-center gap-1.5 pl-1">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title={socials.githubHandle}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-[#93958E] transition-colors duration-200 hover:bg-[#C6F36B]/10 hover:text-[#C6F36B]"
                >
                  <Github className="h-[18px] w-[18px]" />
                </a>

                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title={socials.linkedinHandle}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-[#93958E] transition-colors duration-200 hover:bg-[#C6F36B]/10 hover:text-[#C6F36B]"
                >
                  <Linkedin className="h-[18px] w-[18px]" />
                </a>

                <a
                  href={`mailto:${socials.email}`}
                  aria-label="Send email to Mahim Hussain Mir"
                  title={socials.email}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] text-[#93958E] transition-colors duration-200 hover:bg-[#C6F36B]/10 hover:text-[#C6F36B]"
                >
                  <Mail className="h-[18px] w-[18px]" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Technical System Monitor HUD */}
          <div className="md:col-span-6 lg:pl-6">
            <SystemMonitorHUD />
          </div>
        </div>
      </div>
    </section>
  );
}
