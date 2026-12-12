import { motion } from 'motion/react';
import { MapPin, GraduationCap, Terminal, Compass } from 'lucide-react';
import HudFrame from '../components/HudFrame';
import SectionHeader from '../components/SectionHeader';
import { PROFILE } from '../data/profile';

const INFO_CELLS = [
  { label: 'LOCATION', value: PROFILE.shortLocation, icon: MapPin },
  { label: 'ROLE', value: 'FULL STACK DEVELOPER', icon: Terminal },
  { label: 'EDUCATION', value: PROFILE.educationShort, icon: GraduationCap },
  { label: 'FOCUS', value: PROFILE.focusShort, icon: Compass },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-x-clip scroll-mt-14 border-t border-white/[0.06] bg-[#080907] pt-6 pb-16 sm:pt-8 sm:pb-24 md:min-h-[calc(100vh-3.5rem)] md:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          tag="ABOUT_ME // DEVELOPER PROFILE"
          title="Engineering Modern Web Systems"
          subtitle="Full Stack Developer focused on scalable architecture, responsive interfaces, and practical software engineering."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm md:col-span-5 md:max-w-none lg:col-span-4"
          >
            <HudFrame glowOnHover className="overflow-hidden p-3">
              <div className="relative aspect-[6/7] w-full overflow-hidden bg-[#0D100B]">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="hud-scanlines pointer-events-none absolute inset-0 opacity-15" />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#C6F36B]/12 pt-3 font-mono text-[11px] tracking-[0.12em] text-[#93958E]">
                <span>ID // MAHIM_HUSSAIN_MIR</span>
                <span className="text-[#C6F36B]">READY</span>
              </div>
            </HudFrame>
          </motion.div>

          {/* Introduction, Details & Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 md:col-span-7 lg:col-span-8"
          >
            <HudFrame className="p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-4 font-mono text-xs tracking-[0.14em] uppercase">
                <span className="text-[#C6F36B]">OPERATOR // {PROFILE.name}</span>
                <span className="text-[#93958E]">{PROFILE.educationFull}</span>
              </div>

              <p className="text-base leading-[1.75] text-[#F5F5F0]/92 sm:text-lg">
                {PROFILE.aboutIntro}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {PROFILE.aboutHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="border border-white/[0.07] bg-[#11140F]/80 p-4 transition-colors hover:border-[#C6F36B]/30"
                  >
                    <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#C6F36B]">
                      {item.label}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#93958E] sm:text-sm">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </HudFrame>

            {/* Technical Information Panel */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {INFO_CELLS.map((cell) => {
                const Icon = cell.icon;
                return (
                  <div
                    key={cell.label}
                    className="group border border-[#C6F36B]/16 bg-[#0D100B] p-4 transition-all duration-200 hover:border-[#C6F36B]/45"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#93958E]">
                      <span>{cell.label}</span>
                      <Icon className="h-3.5 w-3.5 text-[#C6F36B]/75 transition-colors group-hover:text-[#C6F36B]" />
                    </div>
                    <div className="mt-2 font-mono text-xs font-semibold tracking-[0.06em] text-[#F5F5F0]">
                      {cell.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
