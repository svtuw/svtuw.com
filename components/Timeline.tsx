import type { TimelineEntry } from "@/lib/data";

/**
 * Every entry visible at once. The old year-tab version hid all but one entry
 * behind a click, for a timeline only three items long.
 */
export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-2 bottom-2 w-px bg-line md:left-0 md:right-0 md:top-[7px] md:bottom-auto md:h-px md:w-auto"
      />
      {entries.map((entry, i) => (
        <li key={entry.year} className="relative pl-10 md:pl-0 md:pt-10">
          <span
            aria-hidden="true"
            className={`absolute left-0 top-0.5 h-[15px] w-[15px] rounded-full border-2 border-purple ${
              i === entries.length - 1 ? "bg-purple" : "bg-paper"
            }`}
          />
          <p className="display text-5xl tabular-nums text-purple">{entry.year}</p>
          <h3 className="display mt-2 text-2xl text-ink">{entry.title}</h3>
          <p className="mt-3 leading-relaxed text-ink/70">{entry.description}</p>
        </li>
      ))}
    </ol>
  );
}
