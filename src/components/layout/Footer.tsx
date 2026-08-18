import { ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-border/50 py-12 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 transition-colors duration-300">
      <div className="flex flex-col items-center md:items-start gap-1">
        <h4 className="text-sm font-bold text-text-primary">
          Vibe Coding Playground
        </h4>
        <p className="text-xs text-text-secondary text-center md:text-left">
          Created in 1 day with Gemini 3.5 Flash & Antigravity IDE.
        </p>
      </div>

      <div className="flex items-center gap-6">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
          </svg>
          GitHub
        </a>

        <a
          href="#"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-accent-primary to-accent-tertiary hover:opacity-90 shadow-lg shadow-accent-primary/20 transition-all duration-300 hover:scale-[1.03]"
        >
          Join Course
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
export default Footer;
