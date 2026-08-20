"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-10">
      <div className="max-w-content mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="font-mono text-xs text-muted"
        >
          © {new Date().getFullYear()} {site.name}.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-6 font-mono text-xs text-muted"
        >
          <motion.a
            href={site.socials.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
            className="hover:text-accent transition-colors"
          >
            GitHub
          </motion.a>
          <motion.a
            href={site.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </motion.a>
          <motion.a
            href={`mailto:${site.email}`}
            whileHover={{ y: -2, color: "#5EEAD4", transition: { duration: 0.2 } }}
            className="hover:text-accent transition-colors"
          >
            Email
          </motion.a>
        </motion.div>
      </div>
    </footer>
  );
}
