import Link from "next/link";
import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="max-w-content mx-auto flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-mono text-sm tracking-tight text-fg hover:text-accent transition-colors"
        >
          AC<span className="text-accent">.</span>
        </Link>

        <nav className="hidden sm:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-muted">
          <Link href="/#projects" className="hover:text-fg transition-colors">
            Projects
          </Link>
          <Link href="/#about" className="hover:text-fg transition-colors">
            About
          </Link>
          <Link
            href="/contact"
            className="text-fg border border-line px-3 py-1.5 rounded-full hover:border-accent hover:text-accent transition-colors"
          >
            Contact
          </Link>
        </nav>

        <Link
          href="/contact"
          className="sm:hidden font-mono text-xs uppercase tracking-widest text-fg border border-line px-3 py-1.5 rounded-full"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
