"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function ProjectSection({ project }) {
  const { index, title, summary, description, stack, kpi, tags, link, linkLabel, placeholder } = project;

  return (
    <motion.section
      id={project.slug}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      className={`relative border-t border-line px-6 py-24 sm:py-32 ${
        placeholder ? "opacity-70" : ""
      }`}
    >
      <div className="max-w-content mx-auto grid lg:grid-cols-[auto,1fr,auto] gap-10 lg:gap-16 items-start">
        <motion.span
          variants={item}
          className="font-mono text-sm text-accent2 tracking-widest"
        >
          Fig. {index}
        </motion.span>

        <div className="max-w-2xl">
          <motion.div variants={item} className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] uppercase tracking-widest text-muted border border-line rounded-full px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.h3
            variants={item}
            className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight text-balance"
          >
            {title}
          </motion.h3>

          <motion.p variants={item} className="mt-4 text-lg text-muted text-balance">
            {summary}
          </motion.p>

          <motion.p variants={item} className="mt-6 text-base leading-relaxed text-fg/80">
            {description}
          </motion.p>

          <motion.div variants={item} className="mt-6 flex flex-wrap gap-2">
            {stack.map((s) => (
              <span
                key={s}
                className="font-mono text-xs text-accent bg-accent/10 rounded px-2.5 py-1"
              >
                {s}
              </span>
            ))}
          </motion.div>

          {link ? (
            <motion.a
              variants={item}
              href={link}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fg border border-line rounded-full px-4 py-2 hover:border-accent hover:text-accent transition-colors"
            >
              {linkLabel} <span aria-hidden="true">&rarr;</span>
            </motion.a>
          ) : (
            <motion.p
              variants={item}
              className="mt-8 font-mono text-xs uppercase tracking-widest text-muted"
            >
              {placeholder ? "Link coming soon" : "Repo / live link coming soon"}
            </motion.p>
          )}
        </div>

        <motion.div variants={item} className="lg:text-right">
          <div className="font-display text-4xl sm:text-5xl text-fg">{kpi.value}</div>
          <div className="mt-1 font-mono text-xs text-muted max-w-[14ch] lg:ml-auto">
            {kpi.label}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
