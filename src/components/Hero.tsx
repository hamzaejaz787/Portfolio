import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Download, MapPin } from 'lucide-react'
import { resumeUrl, stats } from '../data/content'
import { cn } from '../lib/cn'
import { EASE } from '../lib/motion'

const HERO_WORDS = ['Hi,', "I'm", 'Hamza.'] as const

const CORNER_BRACKETS = [
  '-left-2.5 -top-2.5 border-l border-t',
  '-right-2.5 -top-2.5 border-r border-t',
  '-left-2.5 -bottom-2.5 border-b border-l',
  '-right-2.5 -bottom-2.5 border-b border-r',
]

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pt-40">
      <div aria-hidden="true" className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />

      <div className="shell relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-fg/90">
                <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70 motion-reduce:hidden" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                Available for work
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <MapPin size={12} strokeWidth={1.75} aria-hidden="true" />
                Islamabad, PK
              </span>
            </motion.div>

            <h1 className="mt-8 font-display text-[clamp(3.3rem,10vw,7.4rem)] font-bold leading-[0.9] tracking-[-0.055em] text-fg">
              <span className="sr-only">Hi, I&apos;m Hamza.</span>
              <span aria-hidden="true">
                {HERO_WORDS.map((word, index) => (
                  <span
                    key={word}
                    className={cn(
                      'inline-block overflow-hidden pb-[0.12em] align-bottom',
                      index < HERO_WORDS.length - 1 && 'mr-[0.2em]',
                    )}
                  >
                    <motion.span
                      className={cn(
                        'inline-block',
                        index === 2 && 'pr-[0.06em] font-serif font-normal italic',
                      )}
                      initial={reduce ? false : { y: '115%' }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: reduce ? 0 : 0.95,
                        delay: reduce ? 0 : 0.12 + index * 0.09,
                        ease: EASE,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: reduce ? 0 : 0.45, ease: EASE }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              <span className="font-semibold text-fg">Full-stack developer</span> building fast,
              scalable web apps with Next.js, React, TypeScript, and modern tooling.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: reduce ? 0 : 0.58, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-ink transition-colors duration-300 hover:bg-white"
              >
                View selected work
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={resumeUrl}
                download
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium text-fg transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-ink"
              >
                <Download
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-out group-hover:translate-y-0.5"
                />
                Download résumé
              </a>
            </motion.div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: reduce ? 0 : 0.32, ease: EASE }}
              className="relative mx-auto w-full max-w-[21rem] sm:max-w-sm lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[2rem] border border-line/70"
              />

              {CORNER_BRACKETS.map((position) => (
                <span
                  key={position}
                  aria-hidden="true"
                  className={cn('pointer-events-none absolute z-20 h-3 w-3 border-white/25', position)}
                />
              ))}

              <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line bg-surface">
                <img
                  src="/profile.jpg"
                  alt="Portrait of Hamza Ejaz"
                  width={900}
                  height={1125}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover grayscale transition-[filter,scale] duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
                />

                <span className="absolute left-4 top-4 z-10 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/85 backdrop-blur">
                  Portrait / 2026
                </span>

                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-black/50 backdrop-blur"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-white">
                      Hamza Ejaz
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/70">
                      Full-stack developer
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-black/55 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white backdrop-blur">
                    <MapPin size={10} strokeWidth={1.75} aria-hidden="true" />
                    PK
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4 lg:mt-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: reduce ? 0 : 0.85 + index * 0.08,
                ease: EASE,
              }}
            >
              <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted sm:text-[10px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
