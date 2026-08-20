"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/data/site";
import Divider from "./Divider";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function Experience() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={sectionRef} id="experience" className="relative border-t border-line px-6 py-24 sm:py-32">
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
              Experience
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
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {site.experience.map((job, jobIndex) => (
            <motion.article
              key={job.role}
              variants={itemVariants}
              className="mb-12 hover-lift relative"
            >
              <motion.div
                className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-accent/30 rounded-full"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.8, delay: jobIndex * 0.15 + 0.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: "top" }}
              />

              <div className="pl-8 relative">
                <motion.div
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3"
                  variants={itemVariants}
                >
                  <motion.p className="font-display text-lg text-fg">
                    {job.role} — <span className="text-muted">{job.org}</span>
                  </motion.p>
                  <motion.p className="font-mono text-xs text-muted whitespace-nowrap">
                    {job.period}
                  </motion.p>
                </motion.div>

                <motion.ul className="space-y-2">
                  {job.points.map((pt, i) => (
                    <motion.li
                      key={i}
                      variants={itemVariants}
                      className="text-sm text-fg/70 leading-relaxed pl-4 relative"
                    >
                      <motion.span
                        className="absolute left-0 top-[0.6em] w-1.5 h-1.5 rounded-full bg-accent/70"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.4, delay: jobIndex * 0.15 + i * 0.08 + 0.3, ease: [0.16, 1, 0.3, 1] }}
                      />
                      {pt}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {site.certifications.length > 0 && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mt-16 pt-12 border-t border-line"
          >
            <motion.div className="flex flex-col items-start gap-3 mb-8">
              <motion.span
                className="font-mono text-xs uppercase tracking-widest text-accent2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                Certifications
              </motion.span>
              <Divider
                lineWidth="100%"
                lineHeight="2px"
                notchWidth="64px"
                notchHeight="8px"
                collapseDelay={1000}
                initiallyCollapsed={true}
                className="w-full max-w-[250px]"
              />
            </motion.div>

            <motion.ul
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-3"
            >
              {site.certifications.map((cert) => (
                <motion.li
                  key={cert.name}
                  variants={itemVariants}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="text-sm text-fg/80 flex flex-wrap gap-x-2 hover:text-accent transition-colors cursor-default group"
                >
                  <motion.span className="text-fg">{cert.name}</motion.span>
                  <motion.span className="text-muted">— {cert.issuer}</motion.span>
                  {cert.link && (
                    <motion.a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline text-xs"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      View certificate
                    </motion.a>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </div>
    </section>
  );
}