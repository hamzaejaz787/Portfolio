import { skillGroups } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          index="02"
          title="Skills"
          note="The tools I reach for most from the interface layer down to the database and deploy."
        />

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-12">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.category}
              delay={index * 0.05}
              className="h-full"
            >
              <div className="h-full border-t border-line pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg/85">
                    {group.category}
                  </h3>
                  <span className="mono-label shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-block rounded-full border border-line px-3 py-1.5 text-[13px] text-fg/75 transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-ink">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
