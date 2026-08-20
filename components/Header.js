"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { site } from "@/data/site";

export default function Header() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0.3, 0.9]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0.2, 0.6]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <motion.div
        style={{ backgroundOpacity: bgOpacity, borderOpacity }}
        className="absolute inset-0 border-b border-line bg-ink backdrop-blur-md transition-all duration-300"
      />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="relative max-w-content mx-auto flex items-center justify-between px-6 py-4">
        <motion.a
          href="/"
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
          whileTap={{ scale: 0.95 }}
          className="font-mono text-sm tracking-tight text-fg hover:text-accent transition-colors relative"
        >
          AC<span className="text-accent">.</span>
          <motion.span
            className="absolute -bottom-2 left-0 w-0 h-0.5 bg-accent origin-left transition-all duration-500 group-hover:w-full"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
          />
        </motion.a>

        <nav className="hidden sm:flex items-center gap-10 font-mono text-xs uppercase tracking-widest text-muted">
          <motion.a
            href="/#projects"
            whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
            className="hover:text-fg transition-colors relative group"
          >
            Projects
            <motion.span
              className="absolute bottom-[-4px] left-0 h-0.5 bg-accent w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[0.16,1,0.3,1]"
            />
          </motion.a>
          <motion.a
            href="/#about"
            whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
            className="hover:text-fg transition-colors relative group"
          >
            About
            <motion.span
              className="absolute bottom-[-4px] left-0 h-0.5 bg-accent w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[0.16,1,0.3,1]"
            />
          </motion.a>
          <motion.a
            href="/#experience"
            whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
            className="hover:text-fg transition-colors relative group"
          >
            Experience
            <motion.span
              className="absolute bottom-[-4px] left-0 h-0.5 bg-accent w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[0.16,1,0.3,1]"
            />
          </motion.a>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.02, boxShadow: "0 4px 20px rgba(94, 234, 212, 0.3)", transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
            className="text-fg border border-line px-4 py-2 rounded-full hover:border-accent hover:text-accent transition-colors"
          >
            Contact
          </motion.a>
        </nav>

        <motion.a
          href="/contact"
          whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          whileTap={{ scale: 0.98 }}
          className="sm:hidden font-mono text-xs uppercase tracking-widest text-fg border border-line px-3 py-1.5 rounded-full"
        >
          Contact
        </motion.a>
      </div>
    </header>
  );
}