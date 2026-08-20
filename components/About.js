"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/data/site";
import ImageReveal from "./ImageReveal";
import Divider from "./Divider";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const photoReveal = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={sectionRef} id="about" className="relative border-t border-line px-6 py-24 sm:py-32">
      <div className="max-w-content mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12"
        >
          <motion.div className="flex flex-col items-start gap-3">
            <motion.span
              className="font-mono text-xs uppercase tracking-widest text-accent2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              About
            </motion.span>
            <Divider
              lineWidth="100%"
              lineHeight="2px"
              notchWidth="64px"
              notchHeight="8px"
              collapseDelay={1000}
              initiallyCollapsed={true}
              className="w-full"
            />
          </motion.div>
        </motion.div>

        <div className="grid lg:grid-cols-[1.2fr,0.8fr] gap-16 items-start">
          <div>
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="font-display font-semibold text-3xl sm:text-4xl leading-tight text-balance mb-8"
            >
              Hi there
            </motion.h2>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {site.bioParagraphs.map((p, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  transition={{ delay: i * 0.1 }}
                  className="text-fg/80 leading-relaxed mb-6 max-w-xl"
                >
                  {p}
                </motion.p>
              ))}
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-8 pt-8 border-t border-line"
            >
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-baseline gap-x-6 gap-y-3"
              >
                <motion.div
                  variants={itemVariants}
                  className="flex items-center gap-2"
                >
                  <motion.span className="font-mono text-xs uppercase tracking-widest text-accent2">
                    Education
                  </motion.span>
                  <motion.span className="text-fg/80">
                    {site.education.degree}
                  </motion.span>
                </motion.div>
                <motion.div
                  variants={itemVariants}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-2 text-muted"
                >
                  <motion.span className="font-mono text-xs uppercase tracking-widest text-accent2">
                    School
                  </motion.span>
                  <motion.span>{site.education.school}</motion.span>
                </motion.div>
                <motion.div
                  variants={itemVariants}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-2 text-muted"
                >
                  <motion.span className="font-mono text-xs uppercase tracking-widest text-accent2">
                    Period
                  </motion.span>
                  <motion.span>{site.education.period}</motion.span>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.a
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink bg-accent rounded-full px-5 py-3 hover:bg-accent2 transition-colors"
            >
              Send me a message
            </motion.a>
          </div>

          <div>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="mb-8"
            >
              <motion.div className="flex flex-col items-start gap-3">
                <motion.span
                  className="font-mono text-xs uppercase tracking-widest text-accent2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  About me
                </motion.span>
                <Divider
                  lineWidth="100%"
                  lineHeight="2px"
                  notchWidth="64px"
                  notchHeight="8px"
                  collapseDelay={1000}
                  initiallyCollapsed={true}
                  className="w-full"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={photoReveal}
              style={{ y: photoY, opacity: photoOpacity }}
              className="relative aspect-[4/5] rounded-2xl border border-line overflow-hidden bg-surface flex items-center justify-center hover-lift"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent2/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
                <div className="text-center px-6 relative z-10 w-full h-full">
                  <div className="font-mono text-xs uppercase tracking-widest text-muted">
                    Photo
                  </div>
                  <p className="mt-2 text-sm text-fg/50 max-w-[20ch] mx-auto">
                    Drop a photo in /public and set site.photo in data/site.js
                  </p>
                </div>
              )}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mt-10"
            >
              <motion.div className="flex flex-col items-start gap-3 mb-8">
                <motion.span
                  className="font-mono text-xs uppercase tracking-widest text-accent2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  Skills
                </motion.span>
                <Divider
                  lineWidth="100%"
                  lineHeight="2px"
                  notchWidth="64px"
                  notchHeight="8px"
                  collapseDelay={1000}
                  initiallyCollapsed={true}
                  className="w-full max-w-[200px]"
                />
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
              >
                {Object.entries(site.skills).map(([category, items], catIndex) => (
                  <motion.div
                    key={category}
                    variants={itemVariants}
                    transition={{ delay: catIndex * 0.1 }}
                  >
                    <motion.p
                      className="font-mono text-xs text-muted mb-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {category}
                    </motion.p>
                    <motion.div
                      variants={{
                        hidden: {},
                        show: { transition: { staggerChildren: 0.05 } },
                      }}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.3 }}
                      className="flex flex-wrap gap-2"
                    >
                      {items.map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.3, delay: skillIndex * 0.03, ease: [0.16, 1, 0.3, 1] }}
                          whileHover={{ scale: 1.05, y: -2, borderColor: "#5EEAD4", transition: { duration: 0.2 } }}
                          className="text-xs text-fg/80 border border-line rounded-full px-3 py-1 cursor-default hover:border-accent hover:text-accent transition-colors"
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