"use client";

import { motion } from "framer-motion";
import Sparkline from "./Sparkline";
import { site } from "@/data/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-16 overflow-hidden">
      {/* ambient sparkline behind the hero */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-30 pointer-events-none">
        <Sparkline className="w-full h-40" />
      </div>

      <div className="relative max-w-content mx-auto w-full">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-6"
        >
          {site.roleLong}
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="font-display font-semibold text-balance text-[13vw] sm:text-[8vw] lg:text-[6.4rem] leading-[0.95] tracking-tight"
        >
          {site.name}
        </motion.h1>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-8 flex flex-wrap gap-x-3 gap-y-2 font-mono text-sm text-muted"
        >
          {site.taglineWords.map((word, i) => (
            <span key={word} className="flex items-center gap-3">
              <span className="text-fg">{word}</span>
              {i < site.taglineWords.length - 1 && (
                <span className="text-accent2">/</span>
              )}
            </span>
          ))}
        </motion.div>

        <motion.a
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          href="#projects"
          className="mt-14 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors group"
        >
          <span className="w-8 h-px bg-current group-hover:w-12 transition-all" />
          Scroll to projects
        </motion.a>
      </div>
    </section>
  );
}
