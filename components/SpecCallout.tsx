import type { SpecCallout } from "@/lib/data";

/** The five headline numbers, as a bordered row of cards. */
export default function SpecCallouts({ specs }: { specs: SpecCallout[] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
      {specs.map((spec) => (
        <div key={spec.label} className="bg-surface px-6 py-7">
          <div className="eyebrow text-ink/65">{spec.label}</div>
          <div className="display mt-3 text-4xl tabular-nums text-purple">{spec.value}</div>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">{spec.detail}</p>
        </div>
      ))}
    </div>
  );
}
