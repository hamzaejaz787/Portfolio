import { MapPin } from 'lucide-react'
import { experience } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          index="03"
          title="Experience"
          note="Agencies, product teams, and freelance work — always close to the code and the client."
        />

        <ol className="mt-12 border-y border-line lg:mt-16">
          {experience.map((item, index) => (
            <li
              key={`${item.company}-${item.period}`}
              className="border-t border-line first:border-t-0"
            >
              <Reveal delay={Math.min(index * 0.05, 0.25)} y={20}>
                <article className="grid grid-cols-1 gap-5 px-1 py-8 transition-colors duration-300 hover:bg-white/[0.02] sm:px-3 sm:py-10 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-3">
                    <p className="mono-label text-fg/80">{item.period}</p>
                    <p className="mt-2.5 flex items-center gap-1.5 text-[13px] text-muted">
                      <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
                      {item.location}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-fg sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted">{item.company}</p>
                  </div>

                  <ul className="space-y-2.5 lg:col-span-5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-[13.5px] leading-relaxed text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-white/35"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
