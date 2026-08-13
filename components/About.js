"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  return (
    <section id="about" className="relative border-t border-line px-6 py-24 sm:py-32">
      <div className="max-w-content mx-auto">
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeUp}
          className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4"
        >
          About
        </motion.p>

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

            {site.bioParagraphs.map((p, i) => (
              <motion.p
                key={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="text-fg/80 leading-relaxed mb-5 max-w-xl"
              >
                {p}
              </motion.p>
            ))}

            <motion.p
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="font-mono text-sm text-muted mb-10"
            >
              {site.education.degree} — {site.education.school} ({site.education.period})
            </motion.p>

            <motion.a
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.6 }}
              variants={fadeUp}
              href="/contact"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink bg-accent rounded-full px-5 py-3 hover:bg-accent2 transition-colors"
            >
              Send me a message
            </motion.a>

            {/* Experience */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mt-20"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-accent2 mb-6">
                Experience
              </h3>
              {site.experience.map((job) => (
                <div key={job.role} className="mb-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-display text-lg text-fg">
                      {job.role} — <span className="text-muted">{job.org}</span>
                    </p>
                    <p className="font-mono text-xs text-muted whitespace-nowrap">{job.period}</p>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {job.points.map((pt, i) => (
                      <li key={i} className="text-sm text-fg/70 leading-relaxed pl-4 relative">
                        <span className="absolute left-0 top-[0.6em] w-1.5 h-1.5 rounded-full bg-accent/70" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mt-14"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-accent2 mb-6">
                Certifications
              </h3>
              <ul className="space-y-2">
                {site.certifications.map((cert) => (
                  <li key={cert.name} className="text-sm text-fg/80 flex flex-wrap gap-x-2">
                    <span className="text-fg">{cert.name}</span>
                    <span className="text-muted">— {cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div>
            {/* Photo / placeholder */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="aspect-[4/5] rounded-2xl border border-line overflow-hidden bg-surface flex items-center justify-center"
            >
              {site.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.photo} alt={site.photoAlt} className="w-full h-full object-cover" />
              ) : (
                <div className="text-center px-6">
                  <div className="font-mono text-xs uppercase tracking-widest text-muted">
                    Photo
                  </div>
                  <p className="mt-2 text-sm text-fg/50 max-w-[20ch] mx-auto">
                    Drop a photo in /public and set site.photo in data/site.js
                  </p>
                </div>
              )}
            </motion.div>

            {/* Skills */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="mt-10"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-accent2 mb-6">
                Skills
              </h3>
              <div className="space-y-5">
                {Object.entries(site.skills).map(([category, items]) => (
                  <div key={category}>
                    <p className="font-mono text-xs text-muted mb-2">{category}</p>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs text-fg/80 border border-line rounded-full px-3 py-1"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
