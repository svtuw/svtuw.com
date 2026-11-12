import type { BigNumber } from "@/lib/data";
import CountUp from "./CountUp";

/**
 * The verified-numbers band, on a night ground. Groups are a legibility device
 * only; every figure carries equal authority.
 */
export default function StatBand({
  groups,
}: {
  groups: { group: string; items: BigNumber[] }[];
}) {
  return (
    <div className="space-y-16">
      {groups.map((g) => (
        <div key={g.group} className="grid gap-6 lg:grid-cols-12">
          <h3 className="display text-2xl text-lilac lg:col-span-2">{g.group}</h3>
          <dl
            className={`grid grid-cols-2 gap-x-6 border-t border-white/15 lg:col-span-10 ${
              g.items.length % 4 === 0 ? "sm:grid-cols-4" : "sm:grid-cols-3 lg:grid-cols-5"
            }`}
          >
            {g.items.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end gap-2 border-b border-white/10 py-6">
                <dt className="label leading-snug text-white/55">{item.label}</dt>
                <dd className="display whitespace-nowrap text-[clamp(1.25rem,6.5vw,1.5rem)] sm:text-[clamp(1.5rem,2.3vw,2.25rem)] leading-none tabular-nums text-white">
                  <CountUp value={item.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
