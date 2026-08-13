import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata = {
  title: `Contact — ${site.name}`,
};

export default function Contact() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen flex items-center px-6 pt-24 pb-16">
        <div className="max-w-content mx-auto w-full">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-6">
            Contact
          </p>
          <h1 className="font-display font-semibold text-4xl sm:text-6xl leading-tight text-balance max-w-3xl">
            Let&apos;s talk about data, dashboards, or your next project.
          </h1>
          <p className="mt-6 text-lg text-muted max-w-xl">
            Whether it&apos;s a question, a collaboration, or an internship opportunity —
            drop me a line and I&apos;ll get back to you.
          </p>

          <div className="mt-12 flex flex-col gap-6 max-w-md">
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center justify-between border-b border-line py-4 hover:border-accent transition-colors"
            >
              <span className="font-mono text-sm text-muted">Email</span>
              <span className="font-display text-lg group-hover:text-accent transition-colors">
                {site.email}
              </span>
            </a>

            <a
              href={`tel:${site.phone}`}
              className="group flex items-center justify-between border-b border-line py-4 hover:border-accent transition-colors"
            >
              <span className="font-mono text-sm text-muted">Phone</span>
              <span className="font-display text-lg group-hover:text-accent transition-colors">
                {site.phone}
              </span>
            </a>

            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-b border-line py-4 hover:border-accent transition-colors"
            >
              <span className="font-mono text-sm text-muted">LinkedIn</span>
              <span className="font-display text-lg group-hover:text-accent transition-colors">
                Connect &rarr;
              </span>
            </a>

            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-b border-line py-4 hover:border-accent transition-colors"
            >
              <span className="font-mono text-sm text-muted">GitHub</span>
              <span className="font-display text-lg group-hover:text-accent transition-colors">
                View code &rarr;
              </span>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
