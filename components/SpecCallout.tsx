import type { SpecCallout } from "@/lib/data";
import CountUp from "./CountUp";

/** The five headline numbers, set on hairlines rather than in boxes. */
export default function SpecCallouts({ specs }: { specs: SpecCallout[] }) {
  return (
    <dl className="grid border-t-2 border-ink sm:grid-cols-2 xl:grid-cols-5">
      {specs.map((spec, i) => (
        <div
          key={spec.label}
          // Each cell is a size container, so the figure scales to its own
          // column and a long value ("3 WHEELS") can never run into the next.
          className={`@container border-b border-line py-8 sm:pr-6 xl:border-b-0 ${
            i % 2 === 1 ? "sm:border-l sm:pl-6" : ""
          } ${i > 0 ? "xl:border-l xl:pl-6" : ""}`}
        >
          <dt className="label text-ink/60">{spec.label}</dt>
          <dd className="mt-3">
            <span className="display block whitespace-nowrap text-[clamp(1.5rem,12.5cqw,2.75rem)] leading-none tabular-nums">
              <CountUp value={spec.value} />
            </span>
            <span className="mt-4 block text-base leading-relaxed text-ink/70">{spec.detail}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
