import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import CarShowcase from "@/components/CarShowcase";
import SpecCallouts from "@/components/SpecCallout";
import SpecTable from "@/components/SpecTable";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { build, cars, carSpecs, sakuraSpecs } from "@/lib/data";
import { photos, sockeyeHero } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Cars",
  description:
    "Sakura, #86: a three-wheeled solar car with 386 cells and a 5.25 kWh pack. Raced by the top American SOV team at the 2026 American Solar Challenge.",
};

export default function CarsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`The 2026 car · #${cars.sakura.number}`}
        title={cars.sakura.name}
        subtitle={cars.sakura.result}
        photo={photos.heroSideProfile}
      />

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Eyebrow>The car</Eyebrow>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
              Our first ground-up build.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-ink/80 sm:text-2xl sm:leading-relaxed">
              {cars.sakura.description}
            </p>
          </Reveal>
        </div>
        <Reveal className="mx-auto mt-16 max-w-7xl px-4 sm:px-8">
          <SpecCallouts specs={carSpecs} />
        </Reveal>
      </section>

      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Data sheet" title="Full specification" />
          </Reveal>
          <Reveal className="mt-12">
            <SpecTable groups={sakuraSpecs} />
          </Reveal>
        </div>
      </section>

      {/* ── How it gets made ──────────────────────────────────────────────── */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="How it gets built" title={build.headline} lede={build.timeline} />
          </Reveal>

          <Reveal className="mt-12">
            <dl className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
              {[
                { v: build.hours, k: "Build hours" },
                { v: build.cost, k: "To build the car" },
                { v: "~1", k: "Month to final assembly" },
              ].map((s) => (
                <div key={s.k} className="bg-surface px-6 py-6">
                  <dt className="eyebrow text-ink/65">{s.k}</dt>
                  <dd className="display mt-2 text-5xl tabular-nums text-purple">{s.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-ink/65">{build.costNote}</p>
          </Reveal>

          <Reveal className="mt-12 grid gap-8 md:grid-cols-12">
            <p className="text-lg leading-relaxed text-ink/80 md:col-span-7">{build.boards}</p>
            <dl className="space-y-4 md:col-span-5">
              <div>
                <dt className="eyebrow text-ink/65">Software</dt>
                <dd className="mt-1 text-ink">{build.software.join(", ")}</dd>
              </div>
              <div>
                <dt className="eyebrow text-ink/65">Facilities</dt>
                <dd className="mt-1 text-ink">{build.facilities.join(", ")}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── The previous car ──────────────────────────────────────────────── */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 md:grid-cols-2">
          <Reveal>
            {/* No number badge: #86 belongs to Sakura, and Sockeye's own
                number has not been confirmed. */}
            <CarShowcase photo={sockeyeHero} name={cars.sockeye.name} />
          </Reveal>
          <Reveal>
            <Eyebrow>The 2025 car</Eyebrow>
            <p className="eyebrow mt-4 text-ink/65">{cars.sockeye.result}</p>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">{cars.sockeye.description}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-mist py-20 sm:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Next season"
            title="Help us build the next one."
            lede="The electrical system is being rebuilt from the ground up. That takes hands on the shop floor and partners behind the budget."
          />
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href="/sponsors">Sponsor</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
