import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { navLinks, resumeUrl, socials } from "../data/content";
import { cn } from "../lib/cn";
import { EASE } from "../lib/motion";

const SECTION_IDS = ["home", ...navLinks.map((link) => link.href.slice(1))];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const reduce = useReducedMotion();

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }

        let bestId = "";
        let bestRatio = -1;
        for (const section of sections) {
          const ratio = ratios.get(section.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = section.id;
          }
        }

        if (bestRatio > 0) setActive(bestId);
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const isActive = (href: string) => active === href.slice(1);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled || open
            ? "border-b border-line bg-ink/80 backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div className="shell flex h-20 items-center justify-between gap-4">
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="Hamza Ejaz — back to top"
            className="group inline-flex shrink-0 items-center font-display text-lg font-semibold tracking-[-0.03em] text-fg"
          >
            <span
              aria-hidden="true"
              className="inline-block text-muted transition-transform duration-300 ease-out group-hover:-translate-x-0.5"
            >
              &lt;
            </span>
            <span>Hamza</span>
            <span
              aria-hidden="true"
              className="inline-block text-muted transition-transform duration-300 ease-out group-hover:translate-x-0.5"
            >
              /&gt;
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {navLinks.map((link) => {
                const current = isActive(link.href);
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "inline-flex rounded-full px-4 py-2 text-sm transition-colors duration-300",
                        current
                          ? "bg-fg text-ink"
                          : "text-muted hover:bg-white/4 hover:text-fg",
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={resumeUrl}
              download
              className={cn(
                "hidden h-10 items-center gap-2 rounded-full border border-line px-5 text-xs font-medium text-fg transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-ink sm:inline-flex",
                open && "sm:hidden",
              )}
            >
              <Download size={14} strokeWidth={1.75} aria-hidden="true" />
              Résumé
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={
                open ? "Close navigation menu" : "Open navigation menu"
              }
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/2 text-fg transition-colors duration-300 hover:border-line-strong hover:bg-white/5 lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-3.5 w-4.5">
                <motion.span
                  className="absolute left-0 top-0 block h-px w-full bg-current"
                  initial={false}
                  animate={open ? { y: 6.5, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                />
                <motion.span
                  className="absolute left-0 top-1/2 block h-px w-full -translate-y-1/2 bg-current"
                  initial={false}
                  animate={{ opacity: open ? 0 : 1 }}
                  transition={{ duration: reduce ? 0 : 0.2 }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 block h-px w-full bg-current"
                  initial={false}
                  animate={
                    open ? { y: -6.5, rotate: -45 } : { y: 0, rotate: 0 }
                  }
                  transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
            className="fixed inset-0 top-20 z-40 overflow-y-auto bg-ink/95 backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="bg-grid pointer-events-none absolute inset-0 opacity-20"
            />
            <nav
              aria-label="Mobile"
              className="shell relative flex min-h-full flex-col pb-10 pt-4"
            >
              <ul>
                {navLinks.map((link, index) => {
                  const current = isActive(link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduce ? 0 : 0.45,
                        delay: reduce ? 0 : 0.08 + index * 0.055,
                        ease: EASE,
                      }}
                      className="border-b border-line"
                    >
                      <a
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "flex w-full items-baseline justify-between gap-4 py-5 font-display text-3xl font-medium tracking-[-0.03em] transition-colors duration-300",
                          current ? "text-fg" : "text-fg/80 hover:text-fg",
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="mono-label">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.45,
                  delay: reduce ? 0 : 0.08 + navLinks.length * 0.055,
                  ease: EASE,
                }}
                className="mt-8 space-y-6"
              >
                <a
                  href={resumeUrl}
                  download
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-ink transition-colors duration-300 hover:bg-white"
                >
                  <Download size={15} strokeWidth={1.75} aria-hidden="true" />
                  Download résumé
                </a>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={
                        social.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        social.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={closeMenu}
                      className="link-underline font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-fg"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
