import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import CarShowcase from "@/components/CarShowcase";
import SpecCallouts from "@/components/SpecCallout";
import SpecTable from "@/components/SpecTable";
import CountUp from "@/components/CountUp";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { build, cars, carSpecs, sakuraSpecs } from "@/lib/data";
import { photos, sakuraDrawings, sockeyeHero } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Cars",
  description:
    "Sakura, #86: a three-wheeled solar car with 386 cells and a 5.25 kWh pack. Raced by the top American SOV team at the 2026 American Solar Challenge.",
};

export default function CarsPage() {
  return (
    <>
      <PageHeader title={cars.sakura.name} subtitle={`Our 2026 car, #${cars.sakura.number}. The top American team in the SOV class and 4th overall at the 2026 American Solar Challenge.`} photo={photos.heroSideProfile} />

      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading size="md" title="Our first all-new design." />
          </Reveal>
          <Reveal className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-ink/80 sm:text-2xl sm:leading-relaxed text-pretty">
              {cars.sakura.description}
            </p>
          </Reveal>
        </Container>
        <Container className="mt-20">
          <Reveal>
            <SpecCallouts specs={carSpecs} />
          </Reveal>
        </Container>
      </section>

      <section className="bg-snow py-24 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              size="md"
              title="Full specification"
              lede="Open a system to see its numbers."
            />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <SpecTable groups={sakuraSpecs} />
          </Reveal>
        </Container>
      </section>

      {/* ── How it gets made ──────────────────────────────────────────────── */}
      <section className="on-night bg-night py-24 text-white sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading tone="dark" size="md" title={build.headline} lede={build.timeline} />
          </Reveal>

          {/* The team's own CAD: one sheet large, two views beside it. */}
          <Reveal className="mt-16 grid gap-4 lg:grid-cols-12">
            <figure className="lg:col-span-8">
              <div className="relative aspect-[2000/1445] border border-white/15 p-4 sm:p-6">
                <Image
                  src={sakuraDrawings[1].src}
                  alt={sakuraDrawings[1].alt}
                  fill
                  sizes="(min-width: 1024px) 62vw, 100vw"
                  className="object-contain p-4 sm:p-6"
                />
              </div>
              <figcaption className="label mt-3 text-white/55">Drawing sheet: plan and front elevation</figcaption>
            </figure>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:content-start">
              {[sakuraDrawings[2], sakuraDrawings[0]].map((d, i) => (
                <figure key={d.src}>
                  <div className="relative aspect-[3/2] border border-white/15">
                    <Image src={d.src} alt={d.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-4" />
                  </div>
                  <figcaption className="label mt-3 text-white/55">
                    {i === 0 ? "Front elevation" : "Chassis, cage and suspension"}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-16">
            <dl className="grid border-t border-white/15 sm:grid-cols-3">
              {[
                { v: build.hours, k: "Build hours" },
                { v: build.cost, k: "To build the car" },
                { v: "~1", k: "Month to final assembly" },
              ].map((s, i) => (
                <div
                  key={s.k}
                  className={`flex flex-col-reverse justify-end gap-2 border-b border-white/10 py-8 sm:border-b-0 ${
                    i > 0 ? "sm:border-l sm:border-white/15 sm:pl-8" : ""
                  }`}
                >
                  <dt className="label text-white/55">{s.k}</dt>
                  <dd className="display text-[clamp(2.25rem,4vw,3.5rem)] leading-none tabular-nums sm:text-[clamp(1.75rem,3.6vw,3.5rem)]">
                    <CountUp value={s.v} />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-white/60">{build.costNote}</p>
          </Reveal>

          <Reveal className="mt-16 grid gap-10 border-t border-white/15 pt-12 md:grid-cols-12">
            <p className="max-w-[62ch] text-lg leading-relaxed text-white/80 md:col-span-7">{build.boards}</p>
            <dl className="space-y-6 md:col-span-5">
              <div>
                <dt className="label text-white/55">Software</dt>
                <dd className="mt-2 text-lg">{build.software.join(", ")}</dd>
              </div>
              <div>
                <dt className="label text-white/55">Facilities</dt>
                <dd className="mt-2 text-lg">{build.facilities.join(", ")}</dd>
              </div>
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* ── The previous car ──────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            {/* No number badge: #86 belongs to Sakura, and Sockeye's own
                number has not been confirmed. */}
            <CarShowcase photo={sockeyeHero} name={cars.sockeye.name} />
          </Reveal>
          <Reveal className="lg:col-span-5">
            <h2 className="display text-[clamp(2.5rem,5vw,5rem)] leading-[0.86]">{cars.sockeye.name}</h2>
            <p className="mt-5 font-semibold text-purple">{cars.sockeye.result}</p>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink/75">{cars.sockeye.description}</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-snow py-24 sm:py-28">
        <Container>
          <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              title="Help us build the next one."
              lede="For the next car, we are rebuilding the electrical system from the ground up to improve efficiency, motor performance and control, and raising the standard of build quality across the car. That work needs funding, components and materials."
            />
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <ButtonLink href="/sponsors">Become a sponsor</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
