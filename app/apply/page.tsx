import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import { Arrow, Container } from "@/components/ui";
import { joining } from "@/lib/data";
import { photos } from "@/lib/photos";
import { TEAM_NAME, external, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply",
  description: `Apply to join ${TEAM_NAME}. Separate applications for the Mechanical, Electrical and Business subteams. No experience required.`,
};

/**
 * One entry per subteam, in the same order as the Team page. All three are
 * open, so every row renders the same way.
 */
const PATHS = [
  {
    name: "Mechanical",
    blurb: "The aeroshell, chassis, suspension and carbon-fiber structures, plus the tools that support the car.",
    href: links.applyMechanical,
  },
  {
    name: "Electrical",
    blurb: "Circuit boards, firmware, the solar array and the systems that power and control the car.",
    href: links.applyElectrical,
  },
  {
    name: "Business",
    blurb: "Sponsorship, outreach and fundraising.",
    href: links.applyBusiness,
  },
];

export default function ApplyPage() {
  return (
    <>
      <PageHeader
        title="Apply"
        subtitle="Choose the subteam you want to join. No experience is required."
        photo={photos.wiringCloseup}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <ul className="border-t-2 border-ink">
            {PATHS.map((path) => (
              <Reveal as="li" key={path.name} className="border-b border-line">
                <a
                  href={path.href}
                  {...external}
                  className="group grid gap-4 py-10 md:grid-cols-12 md:items-center md:gap-8"
                >
                  <h2 className="display text-[clamp(2rem,3.4vw,3.25rem)] leading-none transition-colors group-hover:text-purple md:col-span-5">
                    {path.name}
                  </h2>
                  <p className="max-w-[52ch] text-lg leading-relaxed text-ink/70 md:col-span-4">{path.blurb}</p>
                  <span className="ui-caps inline-flex min-h-12 items-center justify-center gap-3 bg-purple px-6 text-[0.8125rem] text-white transition-colors group-hover:bg-husky md:col-span-3 md:justify-self-end">
                    Apply to {path.name}
                    <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-snow py-20 sm:py-24">
        <Container>
          <dl className="grid border-t-2 border-ink md:grid-cols-3">
            {[
              { k: "Time commitment", v: joining.hours },
              { k: "Experience", v: joining.experience },
              { k: "First quarter", v: joining.firstQuarter },
            ].map((d, i) => (
              <div key={d.k} className={`border-b border-line py-8 md:border-b-0 md:pr-8 ${i > 0 ? "md:border-l md:pl-8" : ""}`}>
                <dt className="display text-xl">{d.k}</dt>
                <dd className="mt-4 text-lg leading-relaxed text-ink/75">{d.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
    </>
  );
}
