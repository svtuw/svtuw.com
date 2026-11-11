import type { BigNumber } from "@/lib/data";

/**
 * The verified-numbers band. Groups are a legibility device only; every figure
 * carries equal authority.
 */
export default function StatBand({
  groups,
}: {
  groups: { group: string; items: BigNumber[] }[];
}) {
  return (
    <div className="space-y-14">
      {groups.map((g) => (
        <div key={g.group}>
          <h3 className="eyebrow mb-5 text-purple">{g.group}</h3>
          <div
            className={`grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line ${
              g.items.length % 4 === 0 ? "lg:grid-cols-4" : "sm:grid-cols-3 lg:grid-cols-5"
            }`}
          >
            {g.items.map((item) => (
              <div key={item.label} className="bg-surface px-4 py-6 sm:px-5">
                <div className="display text-4xl tabular-nums text-ink sm:text-5xl">
                  {item.value}
                </div>
                <div className="eyebrow mt-2 leading-snug text-ink/65">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
