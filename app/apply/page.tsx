import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import { Arrow } from "@/components/ui";
import { joining } from "@/lib/data";
import { TEAM_NAME, external, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply",
  description: `Apply to join ${TEAM_NAME}. Separate applications for the Mechanical, Electrical and Business subteams. No experience required.`,
};

/**
 * One entry per subteam, in the same order as the Team page. All three are
 * open, so every card renders the same way.
 */
const PATHS = [
  {
    name: "Mechanical",
    blurb: "Aeroshell, chassis, suspension, composites, and the tooling around the car.",
    href: links.applyMechanical,
  },
  {
    name: "Electrical",
    blurb: "Boards, firmware, the solar array, and the systems that move the car.",
    href: links.applyElectrical,
  },
  {
    name: "Business",
    blurb: "Sponsorship, outreach, and everything that keeps the team funded.",
    href: links.applyBusiness,
  },
];

export default function ApplyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Join us"
        title="Apply"
        subtitle="Pick the subteam you want to build with. No experience required."
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {PATHS.map((path, i) => (
              <Reveal key={path.name} delay={i * 0.06}>
                <a
                  href={path.href}
                  {...external}
                  className="group flex h-full min-h-64 flex-col rounded-sm border border-line bg-surface p-7 transition-[border-color,box-shadow] hover:border-purple hover:shadow-[0_18px_40px_-20px_rgb(75_46_131/0.45)]"
                >
                  <span className="eyebrow text-ink/65">0{i + 1}</span>
                  <h2 className="display mt-3 text-5xl text-ink">{path.name}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-ink/70">{path.blurb}</p>
                  <span className="mt-8 inline-flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-wide text-purple">
                    Apply to {path.name}
                    <Arrow className="transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <dl className="mt-16 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
            {[
              { k: "Time commitment", v: joining.hours },
              { k: "Experience", v: joining.experience },
              { k: "First quarter", v: joining.firstQuarter },
            ].map((d) => (
              <div key={d.k} className="bg-surface p-6">
                <dt className="eyebrow text-purple">{d.k}</dt>
                <dd className="mt-2 leading-relaxed text-ink/80">{d.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
