import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, ChevronRight } from 'lucide-react';
import HudFrame from '../components/HudFrame';
import SectionHeader from '../components/SectionHeader';
import { DEV_LOGS, LOG_TYPES } from '../data/logs';

export default function DevLogs() {
  const [selectedType, setSelectedType] = useState('ALL');
  const [expandedId, setExpandedId] = useState(DEV_LOGS[0]?.id || null);

  const visibleLogs =
    selectedType === 'ALL'
      ? DEV_LOGS
      : DEV_LOGS.filter((entry) => entry.type === selectedType);

  return (
    <section
      id="logs"
      className="relative overflow-x-clip scroll-mt-14 border-t border-white/[0.06] bg-[#0D100B]/40 pt-6 pb-16 sm:pt-8 sm:pb-24 md:min-h-[calc(100vh-3.5rem)] md:pb-28"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          tag="DEV_LOGS // DEVELOPMENT JOURNEY"
          title="Engineering Activity Log"
          subtitle="Terminal-indexed log of architecture milestones, technologies explored, and full-stack builds."
        />

        <HudFrame className="overflow-hidden bg-[#080907]/92">
          {/* Terminal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] bg-[#11140F] px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5 font-mono text-xs text-[#F5F5F0]">
              <Terminal className="h-4 w-4 shrink-0 text-[#C6F36B]" />
              <span className="truncate">mahim_mir@dev-console:~/logs</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {LOG_TYPES.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
                      active
                        ? 'bg-[#C6F36B] font-semibold text-[#080907]'
                        : 'border border-white/[0.08] bg-[#080907] text-[#93958E] hover:border-[#C6F36B]/40 hover:text-[#F5F5F0]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Log Stream */}
          <div className="divide-y divide-white/[0.06]">
            {visibleLogs.map((entry, idx) => {
              const isOpen = expandedId === entry.id;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="transition-colors hover:bg-[#11140F]/70"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : entry.id)}
                    aria-expanded={isOpen}
                    className="flex w-full flex-col gap-3 px-4 py-5 text-left sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div className="flex items-start gap-3 sm:items-center">
                      <ChevronRight
                        className={`mt-0.5 h-4 w-4 shrink-0 text-[#C6F36B] transition-transform duration-200 sm:mt-0 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="border border-[#C6F36B]/25 bg-[#C6F36B]/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#C6F36B]">
                            {entry.type}
                          </span>
                          <h3 className="font-display text-base font-semibold text-[#F5F5F0] sm:text-lg">
                            {entry.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <span className="pl-7 font-mono text-[11px] tracking-[0.12em] text-[#93958E] sm:pl-0">
                      {entry.date}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/[0.04] bg-[#0D100B]/60 px-4 pt-3 pb-5 pl-11 sm:px-6 sm:pl-14">
                          <p className="max-w-3xl text-sm leading-relaxed text-[#93958E]">
                            {entry.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {entry.tags.map((tag) => (
                              <span
                                key={tag}
                                className="border border-white/[0.08] bg-[#080907] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[#F5F5F0]/80"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </HudFrame>
      </div>
    </section>
  );
}
