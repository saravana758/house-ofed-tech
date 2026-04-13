import { Zap, GitFork } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="mt-auto py-5 px-6"
      style={{
        borderTop: "1px solid var(--border-default)",
        background: "var(--bg-surface)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Brand left */}
        <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
          <Zap size={14} color="var(--brand-primary)" fill="var(--brand-primary)" />
          <span className="font-semibold text-[var(--text-primary)]">TaskFlow</span>
          <span>·</span>
          <span>© {year} All rights reserved</span>
        </div>

        {/* Center: tech stack pills */}
        <div className="hidden md:flex items-center gap-2">
          {["Next.js 16", "TypeScript", "Tailwind CSS", "MongoDB"].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[10px] font-semibold rounded-full border"
              style={{
                background: "var(--bg-elevated)",
                borderColor: "var(--border-default)",
                color: "var(--text-muted)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Right: name + GitHub */}
        <div className="flex items-center gap-3 text-sm text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text-primary)]">Saravana</span>
          <a
            href="https://github.com/saravana758"
            target="_blank"
            rel="noopener noreferrer"
            id="footer-github-link"
            className="flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
            aria-label="GitHub profile"
          >
            <GitFork size={14} />
            <span className="text-xs font-medium">GitHub</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
