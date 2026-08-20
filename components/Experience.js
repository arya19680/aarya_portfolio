"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/data/site";
import Divider from "./Divider";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const timelineVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default function Experience() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} id="experience" className="relative border-t border-line px-6 py-24 sm:py-36">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div
          className="absolute left-0 top-1/2 w-px h-full bg-gradient-to-b from-accent/30 via-transparent to-accent2/30"
          style={{ transformOrigin: "top center" }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.div
          className="absolute left-0 top-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[200px] -translate-y-1/2"
          animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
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
              Experience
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

        {/* Experience Timeline */}
        <motion.div
          variants={timelineVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="relative"
        >
          {/* Timeline line with progress */}
          <motion.div
            className="absolute left-[20px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-accent2"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top center" }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-accent to-accent2"
              style={{ transformOrigin: "top center" }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: lineProgress }}
              transition={{ duration: 2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>

          {site.experience.map((job, jobIndex) => (
            <motion.article
              key={job.role}
              variants={itemVariants}
              className="relative pl-16 mb-16"
              style={{ "--delay": `${jobIndex * 120}ms` }}
            >
              {/* Timeline dot */}
              <motion.div
                className="absolute left-[12px] top-2 w-10 h-10 rounded-full border-2 border-line bg-surface flex items-center justify-center z-10 group"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: jobIndex * 0.12 + 0.2, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.3, borderColor: "#5EEAD4", boxShadow: "0 0 0 4px rgba(94, 234, 212, 0.2)", transition: { duration: 0.3 } }}
              >
                <motion.div
                  className="w-3 h-3 rounded-full bg-accent"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: jobIndex * 0.12 + 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>

              {/* Connecting line from dot to card */}
              <motion.div
                className="absolute left-[20px] top-[26px] bottom-0 w-0.5 bg-gradient-to-b from-accent/30 to-transparent"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.8, delay: jobIndex * 0.12 + 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "top center" }}
              />

              {/* Experience Card */}
              <motion.div
                className="relative bg-surface/50 border border-line/50 rounded-2xl p-6 hover-lift hover:border-accent/30 hover:bg-surface/80 transition-all duration-400"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: jobIndex * 0.12 + 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 mb-4">
                  <motion.div>
                    <motion.p className="font-display text-lg sm:text-xl text-fg">
                      {job.role}
                      <motion.span className="text-muted font-normal"> — {job.org}</motion.span>
                    </motion.p>
                  </motion.div>
                  <motion.div className="flex items-center gap-4 text-muted">
                    <motion.span className="font-mono text-xs whitespace-nowrap">{job.period}</motion.span>
                    <motion.div className="w-16 h-px bg-gradient-to-r from-accent to-accent2 origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: jobIndex * 0.12 + 0.5, ease: [0.16, 1, 0.3, 1] }} />
                  </motion.div>
                </motion.div>

                <motion.ul className="space-y-3" role="list">
                  {job.points.map((pt, i) => (
                    <motion.li
                      key={i}
                      variants={itemVariants}
                      className="text-sm text-fg/70 leading-relaxed pl-5 relative group"
                    >
                      <motion.span
                        className="absolute left-0 top-[0.7em] w-2 h-2 rounded-full bg-accent/60"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: jobIndex * 0.12 + i * 0.08 + 0.4, ease: [0.16, 1, 0.3, 1] }}
                      />
                      <motion.span
                        className="absolute left-0 top-[0.7em] w-2 h-2 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      {pt}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>

        {/* Certifications */}
        {site.certifications.length > 0 && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mt-20 pt-12 border-t border-line relative"
          >
            <motion.div
              className="absolute left-[20px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/30 via-transparent to-accent2/30"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "top center" }}
            />

            <motion.div className="flex flex-col items-start gap-4 mb-10 pl-16">
              <motion.span
                className="font-mono text-xs uppercase tracking-widest text-accent2"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                Certifications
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

            <motion.ul
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-4 pl-16"
            >
              {site.certifications.map((cert) => (
                <motion.li
                  key={cert.name}
                  variants={itemVariants}
                  whileHover={{ x: 8, transition: { duration: 0.3 } }}
                  className="relative group"
                >
                  <motion.div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <motion.div className="flex items-center gap-3">
                      <motion.div
                        className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                          <line x1="16" y1="17" x2="8" y2="17" />
                          <polyline points="10 9 9 9 8 9" />
                        </svg>
                      </motion.div>
                      <div>
                        <motion.span className="text-fg font-medium">{cert.name}</motion.span>
                        <motion.p className="text-sm text-muted mt-0.5">— {cert.issuer}</motion.p>
                      </div>
                    </motion.div>
                    {cert.link && (
                      <motion.a
                        href={cert.link}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        whileHover={{ x: 4, transition: { duration: 0.2 } }}
                      >
                        View
                        <motion.svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ x: 0 }} whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </motion.svg>
                      </motion.a>
                    )}
                  </motion.div>
                  <motion.div
                    className="absolute left-[12px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </div>
    </section>
  );
}