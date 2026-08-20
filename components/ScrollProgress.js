"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progressX = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);
  const progressOpacity = useTransform(scrollYProgress, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      style={{ transform: `translateX(${progressX})`, opacity: progressOpacity }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent2 to-accent z-[99] pointer-events-none"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    />
  );
}