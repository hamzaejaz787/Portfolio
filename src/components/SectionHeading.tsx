import { Reveal } from './Reveal'

type SectionHeadingProps = {
  index: string
  title: string
  note?: string
}

export function SectionHeading({ index, title, note }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
        <div>
          <p className="mono-label mb-4 text-[11px] tracking-[0.2em]">{index}</p>
          <h2 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-none tracking-[-0.035em] text-fg">
            {title}
          </h2>
        </div>
        {note ? <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-right">{note}</p> : null}
      </div>
    </Reveal>
  )
}
