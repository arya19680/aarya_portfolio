"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const progressOpacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      style={{ width: progressWidth, opacity: progressOpacity }}
      className="fixed top-0 left-0 h-[3px] bg-accent z-[100] origin-left transition-opacity duration-300"
      aria-hidden="true"
    />
  );
}