"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useEffect } from "react";
import Sparkline from "./Sparkline";
import DecoderText from "./DecoderText";
import Divider from "./Divider";
import { site } from "@/data/site";

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const sparklineOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const sparklineY = useTransform(scrollYProgress, [0, 0.4], [0, 80]);
  const sparklineScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const roleWords = site.roleLong.split(" ");
  const taglineItems = site.taglineWords;

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: "100%" },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 overflow-hidden">
      {/* Ambient animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Floating gradient orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: "blur(100px)" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-accent2/10 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: "blur(100px)" }}
        />

        {/* Grid pattern */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(94,234,212,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(94,234,212,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 1, delay: 1 }}
        />

        {/* Sparkline with parallax */}
        <motion.div
          style={{
            opacity: sparklineOpacity,
            y: sparklineY,
            scale: sparklineScale,
          }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <Sparkline className="w-full h-48" />
        </motion.div>
      </div>

      <div className="relative max-w-content mx-auto w-full z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Role/Title - word by word reveal */}
          <motion.p
            variants={itemVariants}
            custom={0}
            className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-8"
          >
            <span className="flex flex-wrap gap-1 items-baseline">
              {roleWords.map((word, i) => (
                <motion.span
                  key={word}
                  variants={wordVariants}
                  custom={i}
                  className="inline-block"
                >
                  {word}
                  {i < roleWords.length - 1 && <span className="inline-block w-1" />}
                </motion.span>
              ))}
            </span>
          </motion.p>

          {/* Name - Decoder text animation */}
          <motion.h1
            variants={itemVariants}
            custom={1}
            className="font-display font-semibold text-balance text-[14vw] sm:text-[9vw] lg:text-[7rem] xl:text-[8rem] leading-[0.9] tracking-tight overflow-hidden"
            style={{ lineHeight: 1 }}
          >
            <DecoderText
              text={site.name}
              start={true}
              delay={300}
              as="span"
              style={{ display: "block" }}
              className="decoder-text--hero"
            />
          </motion.h1>

          {/* Divider under name */}
          <motion.div
            variants={itemVariants}
            custom={2}
            className="mt-6 flex items-center gap-4"
          >
            <Divider
              lineWidth="100%"
              lineHeight="1px"
              notchWidth="48px"
              notchHeight="6px"
              collapseDelay={800}
              initiallyCollapsed={true}
              className="flex-1 max-w-[300px]"
            />
          </motion.div>

          {/* Tagline words - staggered with dividers */}
          <motion.div
            variants={itemVariants}
            custom={3}
            className="mt-10 flex flex-wrap gap-x-4 gap-y-3 font-mono text-sm"
          >
            {taglineItems.map((word, i) => (
              <motion.span
                key={word}
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.95 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.6,
                      delay: i * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-surface/50 hover:border-accent/50 hover:bg-accent/10 transition-all duration-300"
              >
                <span className="text-fg/90">{word}</span>
                {i < taglineItems.length - 1 && (
                  <motion.span
                    className="text-accent/60"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    /
                  </motion.span>
                )}
              </motion.span>
            ))}
          </motion.div>

          {/* Scroll indicator with magnetic effect */}
          <motion.a
            variants={itemVariants}
            custom={4}
            href="#projects"
            className="mt-16 inline-flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors group relative"
          >
            <motion.span
              className="relative overflow-hidden"
            >
              <motion.span
                className="w-10 h-px bg-current origin-left transition-transform duration-500 ease-[0.16,1,0.3,1]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
              />
            </motion.span>
            <span>Scroll to explore</span>
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: [0, 8, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </motion.svg>
          </motion.a>
        </motion.div>

        {/* Floating decorative elements */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.3, y: 0 }}
          transition={{ duration: 1, delay: 2, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <span className="font-mono text-xs text-accent">01</span>
          <motion.div className="w-20 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
          <span className="font-mono text-xs text-accent2">02</span>
          <motion.div className="w-20 h-px bg-gradient-to-r from-transparent via-accent2 to-transparent" />
          <span className="font-mono text-xs text-accent">03</span>
        </motion.div>
      </div>
    </section>
  );
}