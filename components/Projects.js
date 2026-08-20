"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ImageReveal from "./ImageReveal";
import Divider from "./Divider";
import { projects } from "@/data/projects";

const projectImages = {
  "employee-attrition-analysis": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "hospital-patient-flow-analytics": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
  "digital-hemoglobin-meter": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Projects() {
  const realProjects = projects.filter((p) => !p.placeholder);

  return (
    <section id="projects" className="relative">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="border-t border-line px-6 py-24 sm:py-32"
      >
        <motion.div className="flex flex-col items-start gap-3 mb-16 max-w-content mx-auto">
          <motion.span
            className="font-mono text-xs uppercase tracking-widest text-accent2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            Projects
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

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="max-w-content mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {realProjects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block"
            >
              <motion.article
                variants={itemVariants}
                className="relative border border-line rounded-2xl overflow-hidden bg-surface hover-lift transition-all duration-300 hover:border-accent/50 hover:bg-surface/80"
              >
                <motion.div
                  className="aspect-video relative overflow-hidden"
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ImageReveal
                    src={projectImages[project.slug] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"}
                    alt={project.title}
                    placeholder={projectImages[project.slug] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"}
                    reveal={true}
                    delay={index * 100}
                    aspectRatio="16/9"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <motion.div
                    className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0"
                  >
                    <motion.span
                      className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-accent bg-black/80 backdrop-blur px-3 py-1.5 rounded-full"
                    >
                      View Project
                      <motion.span
                        initial={{ x: 0 }}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        &rarr;
                      </motion.span>
                    </motion.span>
                  </motion.div>
                </motion.div>

                <div className="p-6">
                  <motion.div
                    className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <motion.span className="font-mono text-sm text-accent2 tracking-widest">
                      Fig. {project.index}
                    </motion.span>
                    <motion.div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 2).map((tag) => (
                        <motion.span
                          key={tag}
                          className="font-mono text-[10px] uppercase tracking-widest text-muted border border-line rounded-full px-2 py-0.5"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>
                  </motion.div>

                  <motion.h3
                    className="font-display font-semibold text-xl sm:text-2xl leading-tight group-hover:text-accent transition-colors duration-300 mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {project.title}
                  </motion.h3>

                  <motion.p
                    className="text-sm text-muted line-clamp-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {project.summary}
                  </motion.p>

                  <motion.div
                    className="mt-4 flex flex-wrap gap-1"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {project.stack.slice(0, 4).map((tech) => (
                      <motion.span
                        key={tech}
                        className="font-mono text-[10px] text-fg/70 bg-fg/5 rounded px-2 py-0.5 group-hover:text-accent group-hover:border-accent transition-colors"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </motion.article>
            </Link>
          ))}
        </motion.div>

        {projects.some((p) => p.placeholder) && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={itemVariants}
            className="mt-12"
          >
            <Link
              href="#"
              className="group block max-w-content mx-auto"
            >
              <motion.article className="border border-line/50 rounded-2xl overflow-hidden bg-surface/50 hover-lift">
                <motion.div className="aspect-video relative overflow-hidden bg-gradient-to-br from-accent/10 via-transparent to-accent2/10">
                  <motion.div className="absolute inset-0 flex items-center justify-center">
                    <motion.div className="text-center p-8">
                      <motion.span className="font-display text-4xl text-accent/50">+</motion.span>
                      <motion.p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted">
                        Add Project
                      </motion.p>
                    </motion.div>
                  </motion.div>
                </motion.div>
                <div className="p-6 text-center">
                  <motion.p className="font-mono text-xs uppercase tracking-widest text-muted">
                    Edit data/projects.js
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