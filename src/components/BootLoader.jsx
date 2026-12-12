import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export default function BootLoader({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      const t = setTimeout(() => {
        setDone(true);
        onComplete?.();
      }, 280);
      return () => clearTimeout(t);
    }

    const fadeTimer = setTimeout(() => {
      setDone(true);
    }, 3950);

    const completeTimer = setTimeout(() => {
      onComplete?.();
    }, 4400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="mh-splash-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080907]"
          aria-live="polite"
          aria-label="Loading MAHIM_MIR portfolio"
        >
          <div className="relative flex items-center justify-center">
            {/* Subtle neon-lime ambient glow expanding behind the logo */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.12, scale: 0.85 }}
              animate={{ opacity: 0.6, scale: 1.08 }}
              transition={{ duration: 3.95, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#C6F36B]/18 blur-3xl sm:h-52 sm:w-52"
            />

            {/* Exact MH Logo revealed continuously from bottom-left upward to completion */}
            <svg
              viewBox="0 0 256 256"
              className="relative h-28 w-28 drop-shadow-[0_0_24px_rgba(198,243,107,0.4)] sm:h-36 sm:w-36"
              aria-hidden="true"
            >
              <defs>
                <mask id="mhSplashDrawMask">
                  <rect width="256" height="256" fill="black" />
                  {/* Stroke 1: Bottom-left up to M peak -> valley -> second peak -> right leg */}
                  <motion.path
                    d="M 10 212 L 79 44 L 111 108 L 173 44 L 98 200"
                    fill="none"
                    stroke="white"
                    strokeWidth="44"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 2.15,
                      ease: [0.32, 0, 0.24, 1],
                    }}
                  />
                  {/* Stroke 2: Continues across H crossbar -> top-right peak -> bottom-right stem */}
                  <motion.path
                    d="M 156 129 L 235 129 L 236 42 L 232 212"
                    fill="none"
                    stroke="white"
                    strokeWidth="46"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 2.15,
                      delay: shouldReduceMotion ? 0 : 1.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </mask>
              </defs>

              <image
                href="/images/mh-logo.png"
                width="256"
                height="256"
                mask="url(#mhSplashDrawMask)"
              />
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
