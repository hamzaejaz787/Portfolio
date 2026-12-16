import { ArrowUp } from "lucide-react";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="shell flex flex-col items-center gap-4 py-7 text-center sm:flex-row sm:justify-between sm:gap-6 sm:text-left">
        <div className="flex items-center gap-3">
          <a
            href="#home"
            aria-label="Hamza Ejaz — back to top"
            className="inline-flex shrink-0 items-center font-display text-sm font-semibold tracking-[-0.02em] text-fg"
          >
            <span aria-hidden="true" className="text-muted">
              &lt;
            </span>
            Hamza
            <span aria-hidden="true" className="text-muted">
              {" "}
              /&gt;
            </span>
          </a>
          <span aria-hidden="true" className="h-4 w-px bg-line" />
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            © {year} Hamza Ejaz
          </p>
        </div>

        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          Built with React, Vite &amp; Tailwind CSS
        </p>

        <a
          href="#home"
          className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-fg"
        >
          Back to top
          <ArrowUp
            size={12}
            strokeWidth={1.75}
            aria-hidden="true"
            className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </footer>
  );
}
