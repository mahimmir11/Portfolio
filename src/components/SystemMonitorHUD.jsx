import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROJECTS } from '../data/projects';

export default function SystemMonitorHUD() {
  const shouldReduceMotion = useReducedMotion();
  const targetProjects = PROJECTS.length;

  const [cpuLoad, setCpuLoad] = useState(75);
  const [memUsage, setMemUsage] = useState(42);
  const [projectCount, setProjectCount] = useState(shouldReduceMotion ? targetProjects : 0);

  // Decorative animated telemetry bars (visual interface element only)
  useEffect(() => {
    if (shouldReduceMotion) return;

    const countTimer = setInterval(() => {
      setProjectCount((prev) => {
        if (prev >= targetProjects) {
          clearInterval(countTimer);
          return targetProjects;
        }
        return prev + 1;
      });
    }, 110);

    const telemetryInterval = setInterval(() => {
      setCpuLoad((prev) => {
        const delta = Math.random() > 0.5 ? 2 : -2;
        const next = prev + delta;
        return Math.min(82, Math.max(68, next));
      });
      setMemUsage((prev) => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = prev + delta;
        return Math.min(48, Math.max(38, next));
      });
    }, 2600);

    return () => {
      clearInterval(countTimer);
      clearInterval(telemetryInterval);
    };
  }, [shouldReduceMotion, targetProjects]);

  const formattedProjects = String(projectCount).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full border border-[#C6F36B]/14 bg-[#080907]/45 p-6 backdrop-blur-[2px] sm:p-8"
      aria-label="Decorative system status monitor"
    >
      {/* Four Neon-Lime Corner Brackets matching reference HUD */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[#C6F36B]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 border-[#C6F36B]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[#C6F36B]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[#C6F36B]"
      />

      {/* Top Metadata Header */}
      <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] uppercase text-[#93958E]">
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C6F36B] shadow-[0_0_8px_#C6F36B]" />
          <span>SYS.STATUS: NORMAL</span>
        </div>
        <span>UPTIME: 99.9%</span>
      </div>

      {/* Intentional open negative space so the diagonal laser intersection shines behind the HUD */}
      <div className="h-24 sm:h-36 lg:h-44" />

      {/* Horizontal Monitoring Bars */}
      <div className="space-y-5">
        {/* CPU_LOAD */}
        <div>
          <div className="h-[3px] w-full overflow-hidden bg-white/[0.08]">
            <motion.div
              className="h-full bg-[#C6F36B] shadow-[0_0_10px_rgba(198,243,107,0.75)]"
              initial={{ width: '0%' }}
              animate={{ width: `${cpuLoad}%` }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[#93958E]">
            <span>CPU_LOAD</span>
            <span className="tabular-nums text-[#F5F5F0]/80">{cpuLoad}%</span>
          </div>
        </div>

        {/* MEM_USAGE */}
        <div>
          <div className="h-[3px] w-full overflow-hidden bg-white/[0.08]">
            <motion.div
              className="h-full bg-[#C6F36B] shadow-[0_0_10px_rgba(198,243,107,0.65)]"
              initial={{ width: '0%' }}
              animate={{ width: `${memUsage}%` }}
              transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[#93958E]">
            <span>MEM_USAGE</span>
            <span className="tabular-nums text-[#F5F5F0]/80">{memUsage}%</span>
          </div>
        </div>
      </div>

      {/* Bottom Counter Row */}
      <div className="mt-10 flex items-end justify-between sm:mt-12">
        <div className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#93958E]/70 sm:flex">
          <span className="inline-block h-1.5 w-1.5 bg-[#C6F36B]/70" />
          <span>HUD // TELEMETRY_NODE</span>
        </div>

        <div className="ml-auto text-right">
          <div className="font-mono text-3xl font-bold leading-none tracking-tight text-[#F5F5F0] tabular-nums sm:text-4xl">
            {formattedProjects}
          </div>
          <div className="mt-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#93958E]">
            ACTIVE_PROJECTS
          </div>
        </div>
      </div>
    </motion.div>
  );
}
