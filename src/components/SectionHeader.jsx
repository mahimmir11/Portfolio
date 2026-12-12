import { motion } from 'motion/react';

export default function SectionHeader({ tag, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 md:mb-14"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase text-[#C6F36B]">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C6F36B] shadow-[0_0_8px_#C6F36B]" />
        <span>{tag}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F0] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#93958E] sm:text-base">
          {subtitle}
        </p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 h-px w-full origin-left bg-gradient-to-r from-[#C6F36B]/55 via-[#C6F36B]/15 to-transparent"
      />
    </motion.div>
  );
}
