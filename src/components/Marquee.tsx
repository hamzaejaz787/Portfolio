import { marqueeItems } from "../data/content";

export function Marquee() {
  return (
    <div
      role="region"
      aria-label="Technologies I work with"
      className="marquee relative overflow-hidden border-y border-line py-5"
    >
      <div className="fade-edges overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="flex shrink-0 items-center"
            >
              {marqueeItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center font-mono text-[10px] uppercase tracking-[0.22em] text-muted"
                >
                  <span className="whitespace-nowrap px-5">{item}</span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-white/30"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
