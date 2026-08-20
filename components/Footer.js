"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { site } from "@/data/site";
import Link from "next/link";

export default function Footer() {
  const { scrollY } = useScroll();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const progress = useTransform(scrollY, [0, 3000], [0, 1]);

  return (
    <>
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-accent/90 text-ink flex items-center justify-center hover-lift hover:bg-accent transition-all duration-300 shadow-lg"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: showScrollTop ? 1 : 0, scale: showScrollTop ? 1 : 0.8, y: showScrollTop ? 0 : 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.1, boxShadow: "0 8px 30px rgba(94, 234, 212, 0.4)" }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to top"
        style={{ clipPath: `polygon(0% 0%, 100% 0%, 100% ${progress * 100}%, 0% ${progress * 100}%)` }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 15l-6-6-6 6" />
        </svg>
        <motion.div
          className="absolute inset-0 rounded-full bg-accent"
          animate={{ scale: [0, 1], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
      </motion.button>

      <footer className="relative border-t border-line px-6 py-10 sm:py-16">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-accent to-transparent opacity-50"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "top" }}
        />

        <div className="relative max-w-content mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8"
          >
            <motion.div
              className="flex flex-col items-start gap-2 text-center sm:text-left"
            >
              <motion.a
                href="/"
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="font-mono text-sm tracking-tight text-fg hover:text-accent transition-colors relative"
              >
                AC<span className="text-accent">.</span>
                <motion.span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent origin-left transition-all duration-300 group-hover:w-full"
                />
              </motion.a>
              <motion.p className="font-mono text-xs text-muted">
                {site.roleLong}
              </motion.p>
            </motion.div>

            <motion.nav
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-widest text-muted"
            >
              <motion.a
                href="/#projects"
                whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
                className="hover:text-accent transition-colors"
              >
                Projects
              </motion.a>
              <motion.a
                href="/#about"
                whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
                className="hover:text-accent transition-colors"
              >
                About
              </motion.a>
              <motion.a
                href="/#experience"
                whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
                className="hover:text-accent transition-colors"
              >
                Experience
              </motion.a>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="text-fg border border-line px-3 py-1.5 rounded-full hover:border-accent hover:text-accent transition-colors"
              >
                Contact
              </motion.a>
            </motion.nav>

            <motion.div className="flex items-center gap-4">
              <motion.a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2, scale: 1.1, color: "#5EEAD4", transition: { duration: 0.2 } }}
                className="text-muted hover:text-accent transition-colors"
                aria-label="GitHub"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </motion.a>
              <motion.a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2, scale: 1.1, color: "#5EEAD4", transition: { duration: 0.2 } }}
                className="text-muted hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </motion.a>
              <motion.a
                href={`mailto:${site.email}`}
                whileHover={{ y: -2, scale: 1.1, color: "#5EEAD4", transition: { duration: 0.2 } }}
                className="text-muted hover:text-accent transition-colors"
                aria-label="Email"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <motion.p className="font-mono text-xs text-muted">
              © {new Date().getFullYear()} {site.name}.
            </motion.p>
            <motion.a
              href="/contact"
              className="font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors flex items-center gap-1"
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
            >
              Get in touch
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </footer>
    </>
  );
}