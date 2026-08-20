"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import DecoderText from "@/components/DecoderText";
import Divider from "@/components/Divider";
import ImageReveal from "@/components/ImageReveal";
import Sparkline from "@/components/Sparkline";

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return null;

  const { scrollYProgress } = useScroll();
  const sparklineOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const sparklineY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const projectImages = {
    "employee-attrition-analysis": [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&q=80",
    ],
    "hospital-patient-flow-analytics": [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1200&q=80",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80",
    ],
    "digital-hemoglobin-meter": [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80",
    ],
  };

  const images = projectImages[slug] || [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  const textReveal = {
    hidden: { opacity: 0, y: "100%" },
    show: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, delay: 0.15 + 0.08 * i, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <>
      <motion.section
        className="relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-16 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          style={{ opacity: sparklineOpacity, y: sparklineY }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <Sparkline className="w-full h-40" />
        </motion.div>

        <div className="relative max-w-content mx-auto w-full">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="flex items-center gap-3 mb-6"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors group"
            >
              <motion.span
                className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300"
                initial={{ width: "1.5rem" }}
                whileHover={{ width: "2.5rem" }}
              />
              Back to work
            </Link>
            <Divider
              lineWidth="100%"
              lineHeight="1px"
              notchWidth="48px"
              notchHeight="6px"
              collapseDelay={800}
              initiallyCollapsed={true}
              className="flex-1 max-w-[200px]"
            />
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4"
          >
            Fig. {project.index}
          </motion.p>

          <motion.h1
            variants={textReveal}
            initial="hidden"
            animate="show"
            custom={2}
            className="font-display font-semibold text-balance text-[12vw] sm:text-[7vw] lg:text-[5.5rem] leading-[0.95] tracking-tight overflow-hidden"
          >
            <DecoderText
              text={project.title}
              start={true}
              delay={300}
              as="span"
              style={{ display: "block" }}
              className="decoder-text--hero"
            />
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 flex flex-wrap gap-2 font-mono text-sm text-muted"
          >
            {project.tags.map((tag, i) => (
              <motion.span
                key={tag}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                custom={i}
                className="flex items-center gap-2 px-3 py-1 border border-line rounded-full"
              >
                <span className="text-fg">{tag}</span>
              </motion.span>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="border-t border-line px-6 py-24 sm:py-32"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-content mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            <ImageReveal
              src={images[0]}
              alt={`${project.title} - Main view`}
              placeholder={images[0]}
              reveal={true}
              delay={0}
              aspectRatio="16/9"
              className="rounded-2xl border border-line overflow-hidden hover-lift mb-12"
            />

            <motion.div
              variants={itemVariants}
              className="grid lg:grid-cols-[1fr,1fr] gap-12"
            >
              <div>
                <motion.h2
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={0}
                  className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-balance mb-6"
                >
                  Overview
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={1}
                  className="text-lg text-muted text-balance mb-6"
                >
                  {project.summary}
                </motion.p>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={2}
                  className="text-base leading-relaxed text-fg/80"
                >
                  {project.description}
                </motion.p>
              </div>

              <div>
                <motion.h2
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={0}
                  className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-balance mb-6"
                >
                  Key Metric
                </motion.h2>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={1}
                  className="p-8 border border-line rounded-2xl bg-surface hover-lift"
                >
                  <motion.div
                    className="font-display text-5xl sm:text-6xl text-fg mb-2"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {project.kpi.value}
                  </motion.div>
                  <motion.p
                    className="font-mono text-xs text-muted max-w-[18ch]"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {project.kpi.label}
                  </motion.p>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={2}
                  className="mt-10"
                >
                  <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-accent2 mb-4">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.3, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ scale: 1.05, y: -2, borderColor: "#5EEAD4", transition: { duration: 0.2 } }}
                        className="text-xs text-fg/80 border border-line rounded-full px-3 py-1.5 cursor-default hover:border-accent hover:text-accent transition-colors"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {project.link && (
                  <motion.a
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    custom={3}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className="mt-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fg border border-line rounded-full px-4 py-2 hover:border-accent hover:text-accent transition-colors"
                  >
                    {project.linkLabel} <span aria-hidden="true">&rarr;</span>
                  </motion.a>
                )}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-24"
          >
            <motion.div
              className="flex flex-col items-start gap-3 mb-10"
              variants={itemVariants}
            >
              <motion.span
                className="font-mono text-xs uppercase tracking-widest text-accent2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                Project Views
              </motion.span>
              <Divider
                lineWidth="100%"
                lineHeight="2px"
                notchWidth="64px"
                notchHeight="8px"
                collapseDelay={1000}
                initiallyCollapsed={true}
                className="w-full max-w-[300px]"
              />
            </motion.div>

            <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.slice(1).map((img, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group relative"
                >
                  <ImageReveal
                    src={img}
                    alt={`${project.title} - View ${i + 2}`}
                    placeholder={img}
                    reveal={true}
                    delay={i * 100}
                    aspectRatio="4/3"
                    className="rounded-xl border border-line overflow-hidden hover-lift"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="border-t border-line px-6 py-24 sm:py-32"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-content mx-auto text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4"
            >
              Explore More
            </motion.p>
            <motion.h2
              className="font-display font-semibold text-2xl sm:text-3xl leading-tight text-balance mb-8"
            >
              Other Projects
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects
              .filter((p) => p.slug !== slug && !p.placeholder)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="group block"
                >
                  <motion.article
                    variants={itemVariants}
                    className="border border-line rounded-2xl overflow-hidden bg-surface hover-lift transition-colors duration-300 hover:border-accent/50"
                  >
                    <motion.div
                      className="aspect-video relative overflow-hidden"
                      initial={{ scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ImageReveal
                        src={projectImages[p.slug]?.[0] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"}
                        alt={p.title}
                        placeholder={projectImages[p.slug]?.[0] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"}
                        reveal={true}
                        delay={0}
                        aspectRatio="16/9"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                    </motion.div>
                    <div className="p-6">
                      <motion.span
                        className="font-mono text-[11px] uppercase tracking-widest text-accent2"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      >
                        Fig. {p.index}
                      </motion.span>
                      <motion.h3
                        className="mt-3 font-display font-semibold text-xl leading-tight group-hover:text-accent transition-colors"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {p.title}
                      </motion.h3>
                      <motion.p
                        className="mt-2 text-sm text-muted line-clamp-2"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {p.summary}
                      </motion.p>
                      <motion.div
                        className="mt-4 flex flex-wrap gap-1"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {p.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] uppercase tracking-widest text-muted border border-line rounded-full px-2 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </motion.div>
                    </div>
                  </motion.article>
                </Link>
              ))}
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}