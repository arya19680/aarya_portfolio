"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Divider({
  lineWidth = "100%",
  lineHeight = "2px",
  notchWidth = "64px",
  notchHeight = "8px",
  collapseDelay = 1000,
  className = "",
  initiallyCollapsed = true,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  const lineStyle = {
    width: initiallyCollapsed && !isInView ? "0%" : lineWidth,
    height: lineHeight,
    background: "currentColor",
    transition: `width ${collapseDelay}ms cubic-bezier(0.16, 1, 0.3, 1)`,
  };

  const notchStyle = {
    width: initiallyCollapsed && !isInView ? "0px" : notchWidth,
    height: notchHeight,
    background: "currentColor",
    borderRadius: "4px",
    transition: `width ${collapseDelay}ms cubic-bezier(0.16, 1, 0.3, 1)`,
    transitionDelay: `${collapseDelay + 160}ms`,
  };

  return (
    <motion.div
      ref={ref}
      className={`divider ${className}`}
      style={{ 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "flex-start",
        gap: "8px",
        color: "var(--accent, #5EEAD4)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="divider__line"
        style={lineStyle}
        initial={false}
        animate={isInView ? { width: lineWidth } : { width: initiallyCollapsed ? "0%" : lineWidth }}
        transition={{ 
          duration: collapseDelay / 1000, 
          ease: [0.16, 1, 0.3, 1] 
        }}
      />
      <motion.div
        className="divider__notch"
        style={notchStyle}
        initial={false}
        animate={isInView ? { width: notchWidth } : { width: initiallyCollapsed ? "0px" : notchWidth }}
        transition={{ 
          duration: collapseDelay / 1000, 
          ease: [0.16, 1, 0.3, 1],
          delay: (collapseDelay + 160) / 1000
        }}
      />
    </motion.div>
  );
}

export function DividerHorizontal({
  className = "",
  delay = 0,
  ...props
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      className={`divider-horizontal ${className}`}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.16, 1, 0.3, 1],
        scaleX: { duration: 1, delay }
      }}
      style={{ 
        transformOrigin: "left center",
        height: "2px",
        background: "currentColor",
        width: "100%",
        color: "var(--accent, #5EEAD4)",
      }}
    />
  );
}