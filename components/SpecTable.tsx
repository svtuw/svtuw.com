import type { SpecGroup } from "@/lib/data";

/**
 * The full published specification, one collapsible group per system.
 * Native <details>/<summary>: keyboard and screen-reader support come free,
 * and every value stays in the HTML for search and for find-in-page. The
 * first group starts open so the section never reads as empty.
 */
export default function SpecTable({ groups }: { groups: SpecGroup[] }) {
  return (
    <div>
      {groups.map((g, i) => (
        <details key={g.group} open={i === 0} className="group border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 border-t-2 border-ink py-4 [&::-webkit-details-marker]:hidden">
            <h3 className="display text-lg transition-colors group-hover:text-purple sm:text-2xl">{g.group}</h3>
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-purple transition-transform duration-300 ease-out group-open:rotate-180"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
            >
              <path d="M4.5 7.5 10 13l5.5-5.5" />
            </svg>
          </summary>
          <dl className="pb-6">
            {g.rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line py-3.5"
              >
                <dt className="text-ink/65">{row.label}</dt>
                <dd className="text-right font-semibold tabular-nums text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </div>
  );
}
