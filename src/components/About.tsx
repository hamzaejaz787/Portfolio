import { Globe, MapPin } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const asideItems = [
  {
    term: 'Currently focused on',
    detail: 'Next.js, Supabase, and TypeScript — with a bias for maintainable code.',
  },
  {
    term: 'Beyond code',
    detail: 'Anime, cars, PC building, and the gym. Usually in that order.',
  },
  {
    term: 'Based in',
    detail: 'Islamabad, Pakistan. Open to remote roles and relocation.',
  },
  {
    term: 'Availability',
    detail: 'Open to full-time opportunities and select freelance projects.',
  },
]

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          index="01"
          title="About"
          note="Five years of shipping products end to end — from the first Figma frame to the production deploy."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-display text-[clamp(1.65rem,3.2vw,2.6rem)] font-medium leading-[1.18] tracking-[-0.03em] text-fg">
                I turn ideas into <span className="text-muted">fast, production-ready</span> products.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <p className="text-[15px] leading-7 text-muted">
                  I&apos;m a self-taught full-stack developer based in Islamabad with over five years
                  of experience building web applications for clients across the globe. I&apos;ve been
                  freelancing since 2020, working with everyone from small businesses to international
                  companies.
                </p>
                <p className="text-[15px] leading-7 text-muted">
                  I work across the full stack — from clean, responsive interfaces to the backend
                  logic and infrastructure behind them. My current focus is{' '}
                  <span className="text-fg">Next.js</span>, <span className="text-fg">Supabase</span>,
                  and <span className="text-fg">TypeScript</span>, and I care a lot about writing code
                  that&apos;s maintainable, not just code that works.
                </p>
              </div>
              <p className="mt-6 text-[15px] leading-7 text-muted">
                Outside of work, I&apos;m into anime, cars, PC building, and I take my gym sessions as
                seriously as my side projects.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-8 flex flex-wrap items-center gap-3">
                <li className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <MapPin size={12} strokeWidth={1.75} aria-hidden="true" />
                  Islamabad, Pakistan
                </li>
                <li className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <Globe size={12} strokeWidth={1.75} aria-hidden="true" />
                  Open to remote / relocation
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-4">
            <dl className="border-t border-line">
              {asideItems.map((item) => (
                <div key={item.term} className="border-b border-line py-5">
                  <dt className="mono-label">{item.term}</dt>
                  <dd className="mt-2.5 text-sm leading-6 text-fg/80">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
