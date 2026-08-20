"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import ImageReveal from "./ImageReveal";
import Divider from "./Divider";
import { projects } from "@/data/projects";

const projectImages = {
  "employee-attrition-analysis": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
  "hospital-patient-flow-analytics": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&q=80",
  "digital-hemoglobin-meter": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1000&q=80",
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
  hover: {
    y: -8,
    scale: 1.01,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.1 + i * 0.05, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Projects() {
  const { scrollYProgress } = useScroll();
  const realProjects = projects.filter((p) => !p.placeholder);

  const bgOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 0.05, 0.05, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section id="projects" className="relative">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
        style={{ opacity: bgOpacity, scale: bgScale }}
      >
        <motion.div
          className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[200px] -translate-y-1/4"
          animate={{ x: [-50, 50, -50], y: [-30, 30, -30] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent2/5 rounded-full blur-[200px] translate-y-1/4"
          animate={{ x: [50, -50, 50], y: [30, -30, 30] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 5 }}
        />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="border-t border-line px-6 py-20 sm:py-28 relative z-10"
      >
        {/* Section header with animated divider */}
        <motion.div
          className="max-w-content mx-auto mb-16"
          variants={{
            hidden: { opacity: 0, y: 30 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
            },
          }}
          initial="hidden"
          animate="show"
        >
          <motion.div className="flex flex-col items-start gap-4">
            <motion.span
              className="font-mono text-xs uppercase tracking-widest text-accent2"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              Selected Work
            </motion.span>
            <Divider
              lineWidth="100%"
              lineHeight="2px"
              notchWidth="72px"
              notchHeight="8px"
              collapseDelay={1200}
              initiallyCollapsed={true}
              className="w-full max-w-[400px]"
            />
          </motion.div>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-content mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          role="list"
          aria-label="Projects"
        >
          {realProjects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block"
            >
              <motion.article
                variants={cardVariants}
                whileHover="hover"
                className="relative border border-line rounded-2xl overflow-hidden bg-surface hover-lift transition-all duration-400 hover:border-accent/50 hover:bg-surface/80"
                role="listitem"
              >
                {/* Image with reveal animation */}
                <motion.div
                  className="aspect-[4/3] relative overflow-hidden"
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ImageReveal
                    src={projectImages[project.slug] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80"}
                    alt={project.title}
                    placeholder={projectImages[project.slug] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80"}
                    reveal={true}
                    delay={index * 80}
                    aspectRatio="4/3"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.16,1,0.3,1]"
                  />

                  {/* Gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[0.16,1,0.3,1]"
                  />

                  {/* Hover action bar */}
                  <motion.div
                    className="absolute bottom-5 left-5 right-5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-400 translate-y-4 group-hover:translate-y-0"
                  >
                    <motion.div className="flex items-center gap-2">
                      <motion.span
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-accent bg-black/80 backdrop-blur px-4 py-2 rounded-full border border-accent/30"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                      >
                        View Case Study
                        <motion.svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ x: 0 }}
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </motion.svg>
                      </motion.span>
                    </motion.div>

                    <motion.div
                      className="flex items-center gap-1"
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                    >
                      {project.tags.slice(0, 2).map((tag) => (
                        <motion.span
                          key={tag}
                          className="font-mono text-[10px] uppercase tracking-widest text-muted bg-black/60 backdrop-blur px-2.5 py-1 rounded-full border border-line/50"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Card content */}
                <div className="p-6 pb-8">
                  <motion.div
                    variants={contentVariants}
                    custom={0}
                    className="flex flex-wrap items-baseline gap-x-3 gap-y-2 mb-4"
                  >
                    <motion.span className="font-mono text-sm text-accent2 tracking-widest">
                      Fig. {project.index}
                    </motion.span>
                    <motion.div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <motion.span
                          key={tag}
                          className="font-mono text-[10px] uppercase tracking-widest text-muted border border-line rounded-full px-2.5 py-1 group-hover:text-accent group-hover:border-accent transition-colors duration-300"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>
                  </motion.div>

                  <motion.h3
                    variants={contentVariants}
                    custom={1}
                    className="font-display font-semibold text-xl sm:text-2xl leading-tight group-hover:text-accent transition-colors duration-300 mb-3"
                  >
                    {project.title}
                  </motion.h3>

                  <motion.p
                    variants={contentVariants}
                    custom={2}
                    className="text-sm text-muted leading-relaxed line-clamp-3"
                  >
                    {project.summary}
                  </motion.p>

                  <motion.div
                    variants={contentVariants}
                    custom={3}
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {project.stack.slice(0, 5).map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.3, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ scale: 1.08, y: -2, borderColor: "#5EEAD4", boxShadow: "0 4px 15px rgba(94, 234, 212, 0.2)", transition: { duration: 0.2 } }}
                        className="font-mono text-[10px] text-fg/70 bg-fg/5 border border-line/50 rounded px-2.5 py-1 group-hover:text-accent group-hover:border-accent transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* KPI badge */}
                  <motion.div
                    variants={contentVariants}
                    custom={4}
                    className="mt-6 pt-4 border-t border-line flex items-center justify-between"
                  >
                    <motion.div className="flex items-center gap-2">
                      <motion.span className="font-display text-2xl text-fg">{project.kpi.value}</motion.span>
                      <motion.span className="font-mono text-xs text-muted max-w-[16ch]">{project.kpi.label}</motion.span>
                    </motion.div>
                    <motion.div
                      className="w-8 h-px bg-gradient-to-r from-accent to-accent2 origin-left"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </motion.div>
                </div>
              </motion.article>
            </Link>
          ))}
        </motion.div>

        {/* Placeholder for future projects */}
        {projects.some((p) => p.placeholder) && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            className="mt-12"
          >
            <Link href="#" className="group block max-w-content mx-auto">
              <motion.article className="border border-line/30 rounded-2xl overflow-hidden bg-surface/30 hover-lift hover:border-accent/30 transition-all duration-400">
                <motion.div className="aspect-[4/3] relative overflow-hidden bg-gradient-to-br from-accent/10 via-transparent to-accent2/10">
                  <motion.div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="text-center p-10"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <motion.span className="font-display text-6xl text-accent/30">+</motion.span>
                      <motion.p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted">
                        Add New Project
                      </motion.p>
                    </motion.div>
                  </motion.div>
                </motion.div>
                <div className="p-6 text-center">
                  <motion.p className="font-mono text-xs uppercase tracking-widest text-muted">
                    Edit data/projects.js to add your next case study
                  </motion.p>
                </div>
              </motion.article>
            </Link>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}