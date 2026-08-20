"use client";

import { motion, useScroll, useTransform } from "framer-motion";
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
  const sparklineOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const sparklineY = useTransform(scrollYProgress, [0, 0.4], [0, 80]);
  const sparklineScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const projectImages = {
    "employee-attrition-analysis": [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1600&q=80",
    ],
    "hospital-patient-flow-analytics": [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1600&q=80",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1600&q=80",
    ],
    "digital-hemoglobin-meter": [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80",
    ],
  };

  const images = projectImages[slug] || [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80",
  ];

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <>
      {/* Hero Section */}
      <motion.section
        className="relative min-h-[90vh] flex flex-col justify-center px-6 pt-32 pb-20 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <motion.div
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent2/5 rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Sparkline with parallax */}
        <motion.div
          style={{
            opacity: sparklineOpacity,
            y: sparklineY,
            scale: sparklineScale,
          }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <Sparkline className="w-full h-48" />
        </motion.div>

        <div className="relative max-w-content mx-auto w-full z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {/* Back link */}
            <motion.div
              variants={itemVariants}
              custom={0}
              className="flex items-center gap-4 mb-8"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors group relative"
              >
                <motion.span
                  className="w-8 h-px bg-current origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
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
                className="flex-1 max-w-[250px]"
              />
            </motion.div>

            {/* Project index */}
            <motion.p
              variants={itemVariants}
              custom={1}
              className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4"
            >
              Fig. {project.index}
            </motion.p>

            {/* Project title with DecoderText */}
            <motion.h1
              variants={itemVariants}
              custom={2}
              className="font-display font-semibold text-balance text-[14vw] sm:text-[9vw] lg:text-[7rem] xl:text-[8rem] leading-[0.9] tracking-tight overflow-hidden"
              style={{ lineHeight: 1 }}
            >
              <DecoderText
                text={project.title}
                start={true}
                delay={200}
                as="span"
                style={{ display: "block" }}
                className="decoder-text--hero"
              />
            </motion.h1>

            {/* Divider */}
            <motion.div
              variants={itemVariants}
              custom={3}
              className="mt-8 flex items-center gap-4"
            >
              <Divider
                lineWidth="100%"
                lineHeight="1px"
                notchWidth="60px"
                notchHeight="6px"
                collapseDelay={1000}
                initiallyCollapsed={true}
                className="flex-1 max-w-[400px]"
              />
            </motion.div>

            {/* Tags */}
            <motion.div
              variants={itemVariants}
              custom={4}
              className="mt-10 flex flex-wrap gap-3"
            >
              {project.tags.map((tag, i) => (
                <motion.span
                  key={tag}
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.95 },
                    show: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.4 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-line bg-surface/50 hover:border-accent/50 hover:bg-accent/10 transition-all duration-300"
                >
                  <span className="text-fg/90">{tag}</span>
                </motion.span>
              ))}
            </motion.div>
          </motion.div>


        </div>
      </motion.section>

      {/* Overview Section */}
      <motion.section
        className="border-t border-line px-6 py-24 sm:py-32 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Background decoration */}
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div
            className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[200px] translate-x-1/2 -translate-y-1/2"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>

        <div className="relative max-w-content mx-auto z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* Hero Image */}
            <motion.div
              variants={itemVariants}
              className="mb-16"
            >
              <ImageReveal
                src={images[0]}
                alt={`${project.title} - Main view`}
                placeholder={images[0]}
                reveal={true}
                delay={0}
                aspectRatio="16/9"
                className="rounded-2xl border border-line overflow-hidden hover-lift group"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl pointer-events-none"
              />
            </motion.div>

            {/* Content Grid */}
            <motion.div
              variants={itemVariants}
              className="grid lg:grid-cols-[1fr,1fr] gap-12 lg:gap-16"
            >
              {/* Left - Overview */}
              <div>
                <motion.h2
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl leading-tight text-balance mb-8"
                >
                  Project Overview
                </motion.h2>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <motion.p
                    variants={fadeUp}
                    className="text-lg text-muted text-balance mb-8 leading-relaxed"
                  >
                    {project.summary}
                  </motion.p>

                  <motion.p
                    variants={fadeUp}
                    className="text-base text-fg/80 leading-relaxed max-w-xl"
                  >
                    {project.description}
                  </motion.p>
                </motion.div>
              </div>

              {/* Right - Key Metric & Tech Stack */}
              <div>
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className="mb-12"
                >
                  <motion.div className="flex items-center gap-3 mb-6">
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/30"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                        <line x1="18" y1="20" x2="18" y2="10" />
                        <line x1="12" y1="20" x2="12" y2="4" />
                        <line x1="6" y1="20" x2="6" y2="16" />
                      </svg>
                    </motion.div>
                    <motion.div>
                      <motion.span className="font-mono text-xs uppercase tracking-widest text-accent2 block mb-1">Key Metric</motion.span>
                      <motion.h3 className="font-display text-2xl text-fg">{project.kpi.label}</motion.h3>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className="p-8 border border-line rounded-2xl bg-surface hover-lift group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <motion.div
                      className="font-display text-5xl sm:text-6xl lg:text-7xl text-fg mb-2"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {project.kpi.value}
                    </motion.div>
                    <motion.div
                      className="w-20 h-px bg-gradient-to-r from-accent to-accent2 origin-left mb-4"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <motion.p className="font-mono text-xs text-muted max-w-[18ch]">
                      {project.kpi.label}
                    </motion.p>
                  </motion.div>
                </motion.div>

                {/* Tech Stack */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <motion.div className="flex items-center gap-3 mb-6">
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-accent2/10 flex items-center justify-center border border-accent2/30"
                      initial={{ scale: 0, rotate: 180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent2">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    </motion.div>
                    <motion.div>
                      <motion.span className="font-mono text-xs uppercase tracking-widest text-accent2 block mb-1">Tech Stack</motion.span>
                      <motion.p className="text-muted">{project.stack.length} technologies</motion.p>
                    </motion.div>
                  </motion.div>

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
                    {project.stack.map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ scale: 1.08, y: -3, borderColor: "#5EEAD4", boxShadow: "0 6px 20px rgba(94, 234, 212, 0.2)", transition: { duration: 0.25 } }}
                        className="text-xs text-fg/80 border border-line rounded-full px-4 py-2 cursor-default hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                </motion.div>

                {/* External Link */}
                {project.link && (
                  <motion.a
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ x: 6, boxShadow: "0 10px 40px rgba(94, 234, 212, 0.4)", transition: { duration: 0.3 } }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-12 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink bg-accent rounded-full px-6 py-4 hover:bg-accent2 transition-all duration-300 shadow-lg"
                  >
                    <motion.svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ x: 0 }} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </motion.svg>
                    {project.linkLabel}
                  </motion.a>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Gallery Section */}
      <motion.section
        className="border-t border-line px-6 py-24 sm:py-32 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative max-w-content mx-auto z-10">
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
                Project Views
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

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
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
                  delay={i * 80}
                  aspectRatio="4/3"
                  className="rounded-xl border border-line overflow-hidden hover-lift"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
                />
                <motion.div
                  className="absolute bottom-5 left-5 right-5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-400 translate-y-4 group-hover:translate-y-0"
                >
                  <motion.span className="font-mono text-xs uppercase tracking-widest text-accent bg-black/80 backdrop-blur px-3 py-1.5 rounded-full border border-accent/30">
                    View {i + 2}
                  </motion.span>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Related Projects */}
      <motion.section
        className="border-t border-line px-6 py-24 sm:py-32 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative max-w-content mx-auto z-10 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4">
              Explore More
            </motion.p>
            <motion.h2 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl leading-tight text-balance mb-12">
              Other Projects
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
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
                    className="relative border border-line rounded-2xl overflow-hidden bg-surface hover-lift hover:border-accent/50 hover:bg-surface/80 transition-all duration-400"
                  >
                    <motion.div
                      className="aspect-video relative overflow-hidden"
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ImageReveal
                        src={projectImages[p.slug]?.[0] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80"}
                        alt={p.title}
                        placeholder={projectImages[p.slug]?.[0] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80"}
                        reveal={true}
                        delay={0}
                        aspectRatio="16/9"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.16,1,0.3,1]"
                      />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      <motion.div
                        className="absolute bottom-5 left-5 right-5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-400 translate-y-4 group-hover:translate-y-0"
                      >
                        <motion.span
                          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent bg-black/80 backdrop-blur px-4 py-2 rounded-full border border-accent/30"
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
                    </motion.div>

                    <div className="p-6">
                      <motion.div className="flex flex-wrap items-baseline gap-x-3 gap-y-2 mb-4">
                        <motion.span className="font-mono text-sm text-accent2 tracking-widest">Fig. {p.index}</motion.span>
                        <motion.div className="flex flex-wrap gap-1.5">
                          {p.tags.slice(0, 3).map((tag) => (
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
                        className="font-display font-semibold text-xl sm:text-2xl leading-tight group-hover:text-accent transition-colors duration-300 mb-3"
                      >
                        {p.title}
                      </motion.h3>

                      <motion.p className="text-sm text-muted leading-relaxed line-clamp-2">
                        {p.summary}
                      </motion.p>

                      <motion.div className="mt-5 flex flex-wrap gap-1.5">
                        {p.stack.slice(0, 4).map((tech) => (
                          <motion.span
                            key={tech}
                            className="font-mono text-[10px] text-fg/70 bg-fg/5 border border-line/50 rounded px-2.5 py-1 group-hover:text-accent group-hover:border-accent transition-all duration-300"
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
        </div>
      </motion.section>
    </>
  );
}