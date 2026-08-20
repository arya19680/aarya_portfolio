"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/data/site";
import ImageReveal from "./ImageReveal";
import Divider from "./Divider";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const photoReveal = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const skillVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, 0.98]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={sectionRef} id="about" className="relative border-t border-line px-6 py-24 sm:py-36">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div
          className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[200px] translate-x-1/2 -translate-y-1/2"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <div className="relative max-w-content mx-auto z-10">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-16"
        >
          <motion.div className="flex flex-col items-start gap-4">
            <motion.span
              className="font-mono text-xs uppercase tracking-widest text-accent2"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              About
            </motion.span>
            <Divider
              lineWidth="100%"
              lineHeight="2px"
              notchWidth="72px"
              notchHeight="8px"
              collapseDelay={1200}
              initiallyCollapsed={true}
              className="w-full"
            />
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-[1.3fr,0.7fr] gap-16 lg:gap-20 items-start">
          {/* Left column - Bio & Education */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance mb-10"
            >
              Hi there
            </motion.h2>

            {/* Bio paragraphs with stagger */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              {site.bioParagraphs.map((p, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  transition={{ delay: i * 0.12 }}
                  className="text-lg text-fg/80 leading-relaxed mb-7 max-w-2xl"
                >
                  {p}
                </motion.p>
              ))}
            </motion.div>

            {/* Education card */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="mt-12 pt-8 border-t border-line"
            >
              <motion.div
                className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
              >
                <motion.div variants={itemVariants} className="flex items-center gap-3">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/30"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                      <path d="M22 10v6M22 4v6M2 18h18M5 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                    </svg>
                  </motion.div>
                  <div>
                    <motion.span className="font-mono text-xs uppercase tracking-widest text-accent2 block mb-1">Education</motion.span>
                    <motion.p className="font-display text-lg text-fg">{site.education.degree}</motion.p>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} transition={{ delay: 0.1 }} className="flex items-center gap-3 text-muted border-l border-line pl-6 sm:border-l-0 sm:border-t sm:pt-6 sm:pl-0">
                  <motion.div className="w-12 h-12 rounded-xl bg-accent2/10 flex items-center justify-center border border-accent2/30">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </motion.div>
                  <div>
                    <motion.span className="font-mono text-xs uppercase tracking-widest text-accent2 block mb-1">Institution</motion.span>
                    <motion.p className="text-fg/80">{site.education.school}</motion.p>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} transition={{ delay: 0.2 }} className="flex items-center gap-3 text-muted border-l border-line pl-6 sm:border-l-0 sm:border-t sm:pt-6 sm:pl-0">
                  <motion.div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/30">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </motion.div>
                  <div>
                    <motion.span className="font-mono text-xs uppercase tracking-widest text-accent2 block mb-1">Period</motion.span>
                    <motion.p className="text-fg/80">{site.education.period}</motion.p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* CTA Button */}
            <motion.a
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              whileHover={{ x: 6, boxShadow: "0 10px 40px rgba(94, 234, 212, 0.4)", transition: { duration: 0.3 } }}
              whileTap={{ scale: 0.97 }}
              href="/contact"
              className="mt-12 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink bg-accent rounded-full px-6 py-4 hover:bg-accent2 transition-all duration-300 shadow-lg"
            >
              <motion.svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ x: 0 }} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </motion.svg>
              Get in touch
            </motion.a>
          </motion.div>

          {/* Right column - Photo & Skills */}
          <div>
            {/* About me tag */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mb-10"
            >
              <motion.div className="flex flex-col items-start gap-4">
                <motion.span
                  className="font-mono text-xs uppercase tracking-widest text-accent2"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  About me
                </motion.span>
                <Divider
                  lineWidth="100%"
                  lineHeight="2px"
                  notchWidth="72px"
                  notchHeight="8px"
                  collapseDelay={1200}
                  initiallyCollapsed={true}
                  className="w-full max-w-[300px]"
                />
              </motion.div>
            </motion.div>

            {/* Photo with parallax */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={photoReveal}
              style={{ y: photoY, scale: photoScale, opacity: photoOpacity }}
              className="relative aspect-[4/5] rounded-2xl border border-line overflow-hidden bg-surface hover-lift group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent2/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              {site.photo ? (
                <ImageReveal
                  src={site.photo}
                  alt={site.photoAlt}
                  placeholder={site.photo}
                  reveal={true}
                  delay={100}
                  raised={false}
                  aspectRatio="4/5"
                  className="w-full h-full"
                />
              ) : (
                <div className="text-center px-6 relative z-10 w-full h-full flex flex-col items-center justify-center">
                  <motion.div
                    className="w-24 h-24 rounded-full bg-gradient-to-br from-accent/20 to-accent2/20 flex items-center justify-center border border-accent/30 mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent/50">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </motion.div>
                  <div className="font-mono text-xs uppercase tracking-widest text-muted">Photo</div>
                  <motion.p className="mt-2 text-sm text-fg/50 max-w-[20ch] mx-auto" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    Add a photo in /public and set site.photo in data/site.js
                  </motion.p>
                </div>
              )}
            </motion.div>

            {/* Skills */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-14"
            >
              <motion.div className="flex flex-col items-start gap-4 mb-10">
                <motion.span
                  className="font-mono text-xs uppercase tracking-widest text-accent2"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  Skills
                </motion.span>
                <Divider
                  lineWidth="100%"
                  lineHeight="2px"
                  notchWidth="72px"
                  notchHeight="8px"
                  collapseDelay={1200}
                  initiallyCollapsed={true}
                  className="w-full max-w-[250px]"
                />
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                {Object.entries(site.skills).map(([category, items], catIndex) => (
                  <motion.div
                    key={category}
                    variants={itemVariants}
                    transition={{ delay: catIndex * 0.08 }}
                    className="mb-8"
                  >
                    <motion.p
                      className="font-mono text-xs text-muted mb-4 relative"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {category}
                      <motion.span
                        className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent/50 origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </motion.p>
                    <motion.div
                      variants={{
                        hidden: {},
                        show: { transition: { staggerChildren: 0.04 } },
                      }}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.3 }}
                      className="flex flex-wrap gap-2"
                    >
                      {items.map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          variants={skillVariants}
                          whileHover={{ scale: 1.08, y: -3, borderColor: "#5EEAD4", boxShadow: "0 6px 20px rgba(94, 234, 212, 0.2)", transition: { duration: 0.25 } }}
                          className="text-xs text-fg/80 border border-line rounded-full px-3 py-1.5 cursor-default hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}