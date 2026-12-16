import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects, type ProjectCategory } from "../data/content";
import { cn } from "../lib/cn";
import { GithubIcon } from "./BrandIcons";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", "Full-Stack", "Frontend", "Internal"];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduce = useReducedMotion();

  const countFor = (option: Filter) =>
    option === "All"
      ? projects.length
      : projects.filter((project) => project.category === option).length;

  // Keep each project's original index so generated cover numbers stay stable while filtering.
  const visible = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "All" || project.category === filter);

  return (
    <section
      id="projects"
      className={cn(
        "relative",
        reduce ? "pb-24 sm:pb-28 lg:pb-36" : "pb-12 lg:pb-0",
      )}
    >
      <div className="shell">
        <SectionHeading index="04" title="Projects" />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:mt-12">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 sm:gap-1.5"
          >
            {filters.map((option) => {
              const isActive = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={isActive}
                  className={cn(
                    "relative inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors duration-300 sm:gap-2 sm:px-4",
                    isActive
                      ? "text-ink"
                      : "text-muted hover:bg-white/4 hover:text-fg",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-fg"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 400, damping: 34 }
                      }
                    />
                  ) : null}
                  <span className="relative z-10">{option}</span>
                  <span
                    className={cn(
                      "relative z-10 font-mono text-[10px] tracking-[0.08em]",
                      isActive ? "text-ink/70" : "text-muted",
                    )}
                  >
                    {countFor(option)}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="font-mono text-[9px] tracking-[0.16em] text-muted"
          >
            Showing {visible.length} of {projects.length}
          </p>
        </div>

        <motion.div
          layout={!reduce}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode={reduce ? "sync" : "popLayout"} initial={false}>
            {visible.map(({ project, index }) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/hamzaejaz787/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-line px-6 text-sm font-medium text-fg transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-ink"
          >
            <GithubIcon className="h-4 w-4" />
            More on GitHub
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>

      {!reduce ? (
        <div
          aria-hidden="true"
          className="pointer-events-none mt-16 hidden select-none overflow-hidden lg:block"
        >
          <p className="text-outline whitespace-nowrap text-center font-display text-[11vw] font-bold leading-[0.82] tracking-[-0.04em]">
            SELECTED WORK
          </p>
        </div>
      ) : null}
    </section>
  );
}
