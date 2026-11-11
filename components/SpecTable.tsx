import type { SpecGroup } from "@/lib/data";

/**
 * The full published specification. A definition list rather than a table:
 * these are label/value pairs, and the semantics survive the column collapse.
 */
export default function SpecTable({ groups }: { groups: SpecGroup[] }) {
  return (
    <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
      {groups.map((g) => (
        <section key={g.group}>
          <h3 className="display flex items-center gap-3 border-b-2 border-ink pb-2 text-2xl text-ink">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-purple" />
            {g.group}
          </h3>
          <dl>
            {g.rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3"
              >
                <dt className="eyebrow text-ink/65">{row.label}</dt>
                <dd className="text-right tabular-nums text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
