import type { TimelineEntry } from "@/lib/data";

/** Every entry visible at once, on one rule, the latest year filled. */
export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="grid gap-12 border-t-2 border-ink md:grid-cols-3 md:gap-10">
      {entries.map((entry, i) => (
        <li key={entry.year} className="relative pt-8">
          <span
            aria-hidden="true"
            className={`absolute -top-[7px] left-0 h-3 w-3 ${
              i === entries.length - 1 ? "bg-purple" : "border-2 border-ink bg-white"
            }`}
          />
          <p className="display text-[clamp(2.5rem,4vw,3.5rem)] leading-none tabular-nums text-purple">
            {entry.year}
          </p>
          <h3 className="display mt-4 text-xl">{entry.title}</h3>
          <p className="mt-3 max-w-[44ch] leading-relaxed text-ink/70">{entry.description}</p>
        </li>
      ))}
    </ol>
  );
}
