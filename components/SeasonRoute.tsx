import { season2026 } from "@/lib/data";

/**
 * The 2026 route as a single bar, one segment per stage, each segment's width
 * proportional to its official miles. The four stages sum to exactly the
 * official 1,749.4 miles, so the bar is the real race, not an illustration.
 *
 * Colour is never the only carrier: every segment is also labelled with its
 * stage number, miles and place in the list beneath.
 */
const SHADES = ["bg-purple", "bg-[#6a4ca8]", "bg-[#8f77c6]", "bg-lilac"];

export default function SeasonRoute({ tone = "light" }: { tone?: "light" | "dark" }) {
  const stages = season2026.stages.map((s) => ({
    ...s,
    miles: parseFloat(s.miles.replace(/[^\d.]/g, "")),
  }));
  const total = stages.reduce((sum, s) => sum + s.miles, 0);
  const dark = tone === "dark";

  return (
    <figure>
      <div className="flex items-end justify-between gap-4 mb-3">
        <div>
          <p className={`eyebrow ${dark ? "text-paper/60" : "text-ink/65"}`}>Start</p>
          <p className={`display text-2xl sm:text-3xl ${dark ? "text-paper" : "text-ink"}`}>
            Minneapolis
          </p>
        </div>
        <div className="text-right">
          <p className={`eyebrow ${dark ? "text-paper/60" : "text-ink/65"}`}>Finish</p>
          <p className={`display text-2xl sm:text-3xl ${dark ? "text-paper" : "text-ink"}`}>
            Amarillo
          </p>
        </div>
      </div>

      <div
        className="flex h-4 sm:h-5 w-full gap-[3px]"
        role="img"
        aria-label={`Four stages totalling ${season2026.official[0].value} official miles`}
      >
        {stages.map((s, i) => (
          <div
            key={s.stage}
            className={`${SHADES[i]} h-full first:rounded-l-full last:rounded-r-full`}
            style={{ width: `${(s.miles / total) * 100}%` }}
          />
        ))}
      </div>

      <ol className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
        {stages.map((s, i) => (
          <li key={s.stage} className={`border-t-2 pt-3 ${dark ? "border-paper/15" : "border-ink/10"}`}>
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${SHADES[i]}`} />
              <span className={`eyebrow ${dark ? "text-paper/70" : "text-ink/65"}`}>{s.stage}</span>
            </div>
            <p className={`display mt-2 text-3xl tabular-nums ${dark ? "text-paper" : "text-ink"}`}>
              {s.miles.toLocaleString("en-US", { minimumFractionDigits: 1 })}
              <span className={`ml-1 text-lg ${dark ? "text-paper/60" : "text-ink/65"}`}>mi</span>
            </p>
            <p className={`mt-1 text-sm ${dark ? "text-paper/75" : "text-ink/70"}`}>
              {[s.place && `${s.place} place`, s.note].filter(Boolean).join(" · ")}
            </p>
          </li>
        ))}
      </ol>
      <figcaption className={`mt-6 text-sm ${dark ? "text-paper/65" : "text-ink/65"}`}>
        {season2026.route}. {season2026.milesNote}
      </figcaption>
    </figure>
  );
}
