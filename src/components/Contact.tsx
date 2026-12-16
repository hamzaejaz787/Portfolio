import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Briefcase, Mail } from "lucide-react";
import { email, socials } from "../data/content";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";

function SocialIcon({ icon }: { icon: (typeof socials)[number]["icon"] }) {
  if (icon === "github") return <GithubIcon className="h-4.5 w-4.5" />;
  if (icon === "linkedin") return <LinkedinIcon className="h-4.5 w-4.5" />;
  if (icon === "mail")
    return <Mail size={18} strokeWidth={1.5} aria-hidden="true" />;
  return <Briefcase size={18} strokeWidth={1.5} aria-hidden="true" />;
}

export function Contact() {
  const reduce = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0 opacity-60"
      />

      {!reduce ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden select-none justify-center overflow-hidden lg:flex"
        >
          <span className="text-outline translate-y-[0.14em] whitespace-nowrap font-display text-[19vw] font-bold leading-[0.78] tracking-tighter">
            HELLO
          </span>
        </div>
      ) : null}

      <div className="shell relative py-24 sm:py-28 lg:py-36">
        <Reveal>
          <p className="mono-label">05 — Contact</p>
          <h2 className="mt-6 font-display text-[clamp(2.9rem,8vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-fg">
            Let&apos;s build
            <span className="block text-muted">something good.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <p className="max-w-xl text-[15px] leading-7 text-muted sm:text-base lg:col-span-7">
              Open to new opportunities, freelance projects, or just a good
              conversation. Drop me a message and I&apos;ll get back to you.
            </p>
            <div className="lg:col-span-5 lg:text-right">
              <a
                href={`mailto:${email}`}
                className="group inline-flex items-center gap-2 border-b border-line-strong pb-1 font-display text-xl font-medium tracking-[-0.02em] text-fg transition-colors duration-300 hover:border-fg sm:text-2xl"
              >
                {email}
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((social, index) => {
            const external = social.href.startsWith("http");
            return (
              <Reveal
                key={social.label}
                delay={0.05 + index * 0.05}
                className="h-full"
              >
                <motion.a
                  href={social.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  whileHover={reduce ? undefined : { y: -1 }}
                  className="group flex h-full min-h-33 flex-col justify-between rounded-2xl border border-line bg-surface p-5 text-fg transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-ink focus-visible:border-fg focus-visible:bg-fg focus-visible:text-ink"
                >
                  <div className="flex items-start justify-between gap-3">
                    <SocialIcon icon={social.icon} />
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-muted transition-[transform,color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink group-focus-visible:text-ink"
                    />
                  </div>
                  <div className="mt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-ink/60 group-focus-visible:text-ink/60">
                      {social.label}
                    </p>
                    <p className="mt-1.5 wrap-break-word text-sm font-medium text-fg transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink">
                      {social.handle}
                      {external ? (
                        <span className="sr-only"> (opens in a new tab)</span>
                      ) : null}
                    </p>
                  </div>
                </motion.a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
