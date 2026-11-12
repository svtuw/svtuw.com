import { season2026 } from "@/lib/data";

/**
 * The 2026 route as a single bar, one segment per stage, each segment's width
 * proportional to its official miles. The four stages sum to exactly the
 * official 1,749.4 miles, so the bar is the real race, not an illustration.
 * Each stage is labelled with its miles and the stage point it finished at.
 */
// Purple to lilac in even steps, mixed from the two tokens.
const SHADES = [
  "bg-purple",
  "bg-[color-mix(in_srgb,var(--color-purple),var(--color-lilac)_33%)]",
  "bg-[color-mix(in_srgb,var(--color-purple),var(--color-lilac)_67%)]",
  "bg-lilac",
];

export default function SeasonRoute({ tone = "light" }: { tone?: "light" | "dark" }) {
  const stages = season2026.stages.map((s) => ({
    ...s,
    miles: parseFloat(s.miles.replace(/[^\d.]/g, "")),
  }));
  const total = stages.reduce((sum, s) => sum + s.miles, 0);
  const dark = tone === "dark";
  const muted = dark ? "text-white/60" : "text-ink/60";
  const strong = dark ? "text-white" : "text-ink";

  return (
    <figure>
      <div className="mb-4 flex items-end justify-between gap-4">
        <p className={`display text-[clamp(1.125rem,3vw,2.5rem)] ${strong}`}>Minneapolis</p>
        <p className={`label hidden sm:block ${muted}`}>{season2026.official[0].value} official miles</p>
        <p className={`display text-right text-[clamp(1.125rem,3vw,2.5rem)] ${strong}`}>Amarillo</p>
      </div>

      <div
        className="flex h-3 w-full gap-[3px] sm:h-4"
        role="img"
        aria-label={`Four stages totalling ${season2026.official[0].value} official miles`}
      >
        {stages.map((s, i) => (
          <div key={s.stage} className={`${SHADES[i]} h-full`} style={{ width: `${(s.miles / total) * 100}%` }} />
        ))}
      </div>

      <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
        {stages.map((s, i) => (
          <li key={s.stage} className={`border-t pt-4 ${dark ? "border-white/15" : "border-line"}`}>
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className={`h-2.5 w-2.5 ${SHADES[i]}`} />
              <span className={`label ${muted}`}>{s.stage}</span>
            </div>
            <p className={`display mt-3 text-[clamp(1.75rem,2.6vw,2.25rem)] tabular-nums ${strong}`}>
              {s.miles.toLocaleString("en-US", { minimumFractionDigits: 1 })}
              <span className={`ml-1.5 text-base ${muted}`}>mi</span>
            </p>
            <p className={`mt-1.5 text-sm ${dark ? "text-white/75" : "text-ink/70"}`}>To {s.end}</p>
          </li>
        ))}
      </ol>
      <figcaption className={`mt-8 text-sm ${muted}`}>{season2026.route}.</figcaption>
    </figure>
  );
}
