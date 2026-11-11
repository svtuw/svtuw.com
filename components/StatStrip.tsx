/** The band directly under the hero. Neutral, with the numbers in purple. */
export default function StatStrip({
  items,
}: {
  items: { value: string; label: string }[];
}) {
  return (
    <section aria-label="2026 season at a glance" className="border-y border-line bg-surface">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={`flex flex-col-reverse px-4 py-8 sm:px-8 sm:py-10 border-line ${
              i % 2 === 1 ? "border-l" : ""
            } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="eyebrow mt-2 text-ink/65">{item.label}</dt>
            <dd className="display text-5xl sm:text-6xl tabular-nums text-purple">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
