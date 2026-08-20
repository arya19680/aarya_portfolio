"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Sparkline from "./Sparkline";
import DecoderText from "./DecoderText";
import { site } from "@/data/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] },
  }),
};

const textReveal = {
  hidden: { opacity: 0, y: "100%" },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.2 + 0.1 * i, ease: [0.16, 1, 0.3, 1] },
  }),
};

const wordReveal = {
  hidden: { opacity: 0, y: "100%" },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + 0.08 * i, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const sparklineOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const sparklineY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const roleWords = site.roleLong.split(" ");
  const nameParts = site.name.split(" ");

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-16 overflow-hidden">
      {/* ambient sparkline behind the hero */}
      <motion.div
        style={{ opacity: sparklineOpacity, y: sparklineY }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none"
      >
        <Sparkline className="w-full h-40" />
      </motion.div>

      <div className="relative max-w-content mx-auto w-full">
        {/* Role/Title - word by word reveal like hamishw.com */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-6"
        >
          <span className="flex flex-wrap gap-1 items-baseline">
            {roleWords.map((word, i) => (
              <motion.span
                key={word}
                variants={wordReveal}
                initial="hidden"
                animate="show"
                custom={i}
                className="inline-block"
              >
                {word}
                {i < roleWords.length - 1 && <span className="inline-block w-1" />}
              </motion.span>
            ))}
          </span>
        </motion.p>

        {/* Name - Decoder text animation like hamishw.com */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="font-display font-semibold text-balance text-[13vw] sm:text-[8vw] lg:text-[6.4rem] leading-[0.95] tracking-tight overflow-hidden"
        >
          <DecoderText
            text={site.name}
            start={true}
            delay={400}
            as="span"
            style={{ display: "block" }}
            className="decoder-text--hero"
          />
        </motion.h1>

        {/* Tagline words - staggered fade up */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-8 flex flex-wrap gap-x-3 gap-y-2 font-mono text-sm text-muted"
        >
          {site.taglineWords.map((word, i) => (
            <motion.span
              key={word}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              custom={i}
              className="flex items-center gap-3"
            >
              <span className="text-fg">{word}</span>
              {i < site.taglineWords.length - 1 && (
                <span className="text-accent2">/</span>
              )}
            </motion.span>
          ))}
        </motion.div>

        {/* Scroll indicator with animated line */}
        <motion.a
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          href="#projects"
          className="mt-14 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors group"
        >
          <motion.span
            className="w-8 h-px bg-current group-hover:w-12 transition-all duration-300"
            initial={{ width: "2rem" }}
            whileHover={{ width: "3rem" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
          Scroll to projects
        </motion.a>
      </div>
    </section>
  );
}