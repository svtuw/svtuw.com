import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import Timeline from "@/components/Timeline";
import StatBand from "@/components/StatBand";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { about, bigNumbers, cars, raceFormat, raceStory, season2026, timeline } from "@/lib/data";
import { photos } from "@/lib/photos";
import { APPLY_PATH, TEAM_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Why ${TEAM_NAME} exists, how the car gets built, and what happened at the 2026 American Solar Challenge.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About"
        subtitle="A student engineering team that designs, builds and races solar cars at the University of Washington."
        photo={photos.trackOverhead}
      />

      {/* ── Mission ─────────────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading size="md" title="Build the best car. Build better engineers." />
          </Reveal>
          <Reveal className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-ink/80 sm:text-2xl sm:leading-relaxed text-pretty">
              {about.mission}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ── Why solar / What makes us different ─────────────────────────── */}
      <section className="bg-snow py-24 sm:py-32">
        <Container className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading size="md" title="Efficiency wins races." />
            {about.whySolar.map((p, i) => (
              <p key={i} className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink/75">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal>
            <SectionHeading size="md" title="Eleven months to the starting line." />
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink/75">
              {about.whatMakesUsDifferent}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ── About the race ──────────────────────────────────────────────── */}
      <section id="the-race" className="on-night scroll-mt-24 bg-night py-24 text-white sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading tone="dark" title="About the race" lede={raceFormat.lede} />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <ol className="border-t border-white/15">
              {raceFormat.steps.map((step, i) => (
                <li key={step.title} className="grid gap-4 border-b border-white/10 py-8 sm:grid-cols-12 sm:gap-8">
                  <div className="sm:col-span-4">
                    <p className="display text-[clamp(2.5rem,4.5vw,3.75rem)] leading-none tabular-nums">
                      {step.count}
                    </p>
                    <p className="label mt-2 leading-snug text-white/55">{step.countLabel}</p>
                  </div>
                  <div className="sm:col-span-8">
                    <h3 className="display text-xl">
                      <span className="text-lilac tabular-nums">{i + 1}.</span> {step.title}
                    </h3>
                    <p className="mt-3 max-w-[56ch] leading-relaxed text-white/75">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* ── 2026 season ─────────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading size="md" title={season2026.headline} />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <p className="text-xl leading-relaxed text-ink/80 sm:text-2xl sm:leading-relaxed text-pretty">
              {season2026.onlyAmerican}
            </p>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink/70">{season2026.field}</p>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-ink/70">{season2026.qualifier}</p>
          </Reveal>
        </Container>
        {/* The finish-week celebration, shown whole: no scrim, no type over it. */}
        <Container className="mt-16 sm:mt-20">
          <Reveal as="figure">
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[3/2]">
              <Image
                src={photos.routeFinish.src}
                alt={photos.routeFinish.alt}
                fill
                sizes="(min-width: 1440px) 1344px, 100vw"
                className="object-cover"
                style={{ objectPosition: "50% 60%" }}
              />
            </div>
            <figcaption className="mt-4 text-sm text-ink/60">
              The team and Sakura at the Texas Route 66 Festival, 2026 American Solar Challenge.
            </figcaption>
          </Reveal>
        </Container>
      </section>

      {/* ── The race story ──────────────────────────────────────────────── */}
      <section id="race-story" className="scroll-mt-24 bg-snow py-24 sm:py-32">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading title="2,589.5 miles without a major failure." />
          </Reveal>
          <Reveal className="lg:col-span-7">
            <p className="text-xl leading-relaxed text-ink/80 sm:text-2xl sm:leading-relaxed text-pretty">
              {raceStory.reliability.body}
            </p>
            <ButtonLink href="/cars" variant="secondary" className="mt-8">
              Meet {cars.sakura.name}
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      {/* ── The numbers ─────────────────────────────────────────────────── */}
      <section className="on-night bg-night py-24 text-white sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading tone="dark" title="By the numbers" />
          </Reveal>
          <Reveal className="mt-16">
            <StatBand groups={bigNumbers} />
          </Reveal>
        </Container>
      </section>

      {/* ── Legacy ──────────────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading title="Our history" />
          </Reveal>
          <Reveal className="mt-16">
            <Timeline entries={timeline} />
          </Reveal>
        </Container>
      </section>

      {/* ── Where we're headed ──────────────────────────────────────────── */}
      <section className="on-night relative isolate overflow-hidden bg-night text-white">
        <Image
          src={photos.pitCrewThree.src}
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-40"
          style={{ objectPosition: photos.pitCrewThree.position }}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
        <Container className="py-28 sm:py-36">
          <Reveal className="max-w-3xl">
            <SectionHeading tone="dark" title="Sights set on Australia." />
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-white/80">{about.whereWeAreHeaded}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/sponsors">Become a sponsor</ButtonLink>
              <ButtonLink href={APPLY_PATH} variant="ghost-dark">
                Join the team
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
