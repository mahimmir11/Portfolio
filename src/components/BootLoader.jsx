import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export default function BootLoader({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [phaseText, setPhaseText] = useState('INITIALIZING DEVELOPER PORTFOLIO...');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(100);
      setPhaseText('SYSTEM ONLINE');
      const timer = setTimeout(() => {
        setDone(true);
        onComplete?.();
      }, 250);
      return () => clearTimeout(timer);
    }

    const t1 = setTimeout(() => setProgress(45), 100);
    const t2 = setTimeout(() => setProgress(82), 420);
    const t3 = setTimeout(() => {
      setProgress(100);
      setPhaseText('SYSTEM ONLINE');
    }, 760);
    const t4 = setTimeout(() => {
      setDone(true);
    }, 1050);
    const t5 = setTimeout(() => {
      onComplete?.();
    }, 1350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="boot-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080907] px-6"
          aria-live="polite"
          aria-label="Loading developer portfolio"
        >
          <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-60" />

          <div className="relative w-full max-w-md border border-[#C6F36B]/20 bg-[#0D100B]/90 p-6 sm:p-8">
            <span className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#C6F36B]" />
            <span className="absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[#C6F36B]" />
            <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#C6F36B]" />
            <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#C6F36B]" />

            <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[#F5F5F0]">
              <span className="font-semibold">MAHIM_MIR</span>
              <span className="text-[#C6F36B]">{progress}%</span>
            </div>

            <div className="mt-4 h-[3px] w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-[#C6F36B] shadow-[0_0_12px_#C6F36B]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
              />
            </div>

            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#93958E]">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  progress === 100
                    ? 'bg-[#C6F36B] shadow-[0_0_8px_#C6F36B]'
                    : 'bg-[#A6D957] animate-pulse'
                }`}
              />
              <span className={progress === 100 ? 'text-[#C6F36B]' : 'text-[#93958E]'}>
                {phaseText}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
