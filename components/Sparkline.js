"use client";

import { motion, useReducedMotion } from "framer-motion";

// A hand-drawn-feeling trend line — the site's signature motif.
// Draws itself once on load, then sits as a quiet ambient line.
const PATH =
  "M0,120 C40,118 60,90 90,95 C130,102 150,40 190,50 C230,60 250,130 300,110 C360,86 380,20 430,30 C480,40 500,100 560,80 C620,60 650,10 700,25 C750,40 770,95 820,90 C870,85 900,45 960,55 C1010,64 1030,110 1080,100 C1120,92 1140,60 1180,65";

export default function Sparkline({ className = "" }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 1180 160"
      fill="none"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sparkline-gradient" x1="0" y1="0" x2="1180" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0" />
          <stop offset="15%" stopColor="#5EEAD4" />
          <stop offset="55%" stopColor="#FDBA74" />
          <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.4" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.path
        d={PATH}
        stroke="url(#sparkline-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        filter="url(#glow)"
        initial={reduce ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      />
      <motion.circle
        cx={1180}
        cy={65}
        r={4}
        fill="url(#sparkline-gradient)"
        filter="url(#glow)"
        initial={reduce ? { opacity: 0.9, scale: 1 } : { opacity: 0, scale: 0 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 2.5 }}
      />
    </svg>
  );
}
