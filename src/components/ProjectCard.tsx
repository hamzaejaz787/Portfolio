import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Cpu,
  FolderKanban,
  LayoutDashboard,
  Lock,
  Plug,
  Terminal,
} from "lucide-react";
import type { Ref } from "react";
import type { Project } from "../data/content";
import { cn } from "../lib/cn";
import { EASE } from "../lib/motion";
import { GithubIcon } from "./BrandIcons";

const coverIcons = {
  rfid: Cpu,
  dashboard: LayoutDashboard,
  folder: FolderKanban,
  bot: Bot,
  terminal: Terminal,
  plug: Plug,
} as const;

type ProjectCardProps = {
  project: Project;
  index: number;
  ref?: Ref<HTMLElement>;
};

function GeneratedCover({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const Icon = coverIcons[project.coverIcon ?? "folder"] ?? FolderKanban;
  const numeral = String(index + 1).padStart(2, "0");

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#08080a]">
      <div
        aria-hidden="true"
        className="bg-grid-sm absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="project-cover-glow absolute inset-0 opacity-60 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-within:opacity-100"
      />

      <span
        aria-hidden="true"
        className="absolute inset-0 flex select-none items-center justify-center font-display text-[9rem] font-bold leading-none tracking-[-0.06em] text-white/6 transition-transform duration-700 ease-out group-hover:scale-105 group-focus-within:scale-105"
      >
        {numeral}
      </span>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:rotate-3 group-focus-within:-translate-y-0.5 group-focus-within:rotate-3">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-3xl border border-white/10"
          />
          <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-black/40 text-white/90 backdrop-blur">
            <Icon size={32} strokeWidth={1.25} aria-hidden="true" />
          </span>
        </div>
      </div>

      {project.coverLabel ? (
        <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2">
          <span aria-hidden="true" className="h-px w-5 bg-white/30" />
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/70">
            {project.coverLabel}
          </span>
        </div>
      ) : null}

      <span
        aria-hidden="true"
        className="absolute right-3 top-3 h-3 w-3 border-r border-t border-white/20"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-white/20"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"
      />
    </div>
  );
}

export function ProjectCard({ project, index, ref }: ProjectCardProps) {
  const reduce = useReducedMotion();

  const isInternal = project.category === "Internal";
  const liveUrl = isInternal ? undefined : project.previewUrl;
  const hasImage = Boolean(project.image);

  const media = hasImage ? (
    <img
      src={project.image}
      alt={`${project.title} project preview`}
      width={1000}
      height={711}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-top grayscale transition-[filter,scale] duration-900 ease-out group-hover:scale-[1.04] group-hover:grayscale-0 group-focus-within:scale-[1.04] group-focus-within:grayscale-0"
    />
  ) : (
    <GeneratedCover project={project} index={index} />
  );

  return (
    <motion.article
      ref={ref}
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={
        reduce
          ? undefined
          : {
              opacity: 0,
              scale: 0.97,
              transition: { duration: 0.25, ease: EASE },
            }
      }
      transition={{
        duration: 0.5,
        delay: reduce ? 0 : Math.min(index * 0.035, 0.25),
        ease: EASE,
        layout: { duration: 0.35, delay: 0, ease: EASE },
      }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color] duration-300 hover:border-line-strong focus-within:border-line-strong"
    >
      <div className="relative aspect-16/10 shrink-0 overflow-hidden border-b border-line bg-[#08080a]">
        {liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title}`}
            className="block h-full w-full -outline-offset-4"
          >
            {media}
          </a>
        ) : (
          media
        )}

        {liveUrl ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-10 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-fg text-ink opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
          >
            <ArrowUpRight size={16} strokeWidth={2} />
          </span>
        ) : null}

        <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-1.5">
          <span className="rounded-full border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-white/85 backdrop-blur">
            {project.year}
          </span>
          <span
            className={cn(
              "rounded-full border bg-black/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] backdrop-blur",
              isInternal
                ? "border-white/40 text-white"
                : "border-white/10 text-white/85",
            )}
          >
            {project.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-fg">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline transition-colors duration-300 hover:text-white"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>

        <p className="mt-2.5 text-[13px] leading-6 text-muted">
          {project.description}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`Technologies used in ${project.title}`}
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <div className="min-w-0">
              {liveUrl ? (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg transition-colors duration-300 hover:text-white"
                >
                  Live site
                  <span className="sr-only">
                    {" "}
                    — {project.title} (opens in a new tab)
                  </span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {isInternal ? (
                    <Lock size={11} strokeWidth={1.75} aria-hidden="true" />
                  ) : null}
                  {project.note ?? "Private project"}
                </span>
              )}
            </div>

            {project.codeUrl ? (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-fg"
              >
                <GithubIcon className="h-3 w-3" />
                Code
                <span className="sr-only">
                  {" "}
                  for {project.title} (opens in a new tab)
                </span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
