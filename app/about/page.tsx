import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import Timeline from "@/components/Timeline";
import StatBand from "@/components/StatBand";
import SeasonRoute from "@/components/SeasonRoute";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { about, bigNumbers, race, raceStory, season2026, timeline } from "@/lib/data";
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
        eyebrow="Who we are"
        title="About"
        subtitle="A student engineering team built around one car and one deadline."
        photo={photos.onCampusGrass}
      />

      {/* ── Mission ─────────────────────────────────────────────────────── */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Our mission</Eyebrow>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
              Something bigger than ourselves.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-ink/80 sm:text-2xl sm:leading-relaxed">
              {about.mission}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Why solar / What makes us different ─────────────────────────── */}
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Why solar</Eyebrow>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
              The hardest version of the problem.
            </h2>
            {about.whySolar.map((p, i) => (
              <p key={i} className="mt-5 text-lg leading-relaxed text-ink/75">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal>
            <Eyebrow>What makes us different</Eyebrow>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl">
              Eleven months to a first car.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              {about.whatMakesUsDifferent}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── 2026 season ─────────────────────────────────────────────────── */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow={season2026.event} title={season2026.headline} />
          </Reveal>

          <Reveal className="mt-12">
            <dl className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
              {season2026.official.map((stat) => (
                <div key={stat.label} className="bg-surface px-6 py-6">
                  <dt className="eyebrow text-ink/65">{stat.label}</dt>
                  <dd className="display mt-2 text-5xl tabular-nums text-purple">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="mt-14">
            <SeasonRoute />
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <Reveal>
              <h3 className="eyebrow mb-4 text-purple">Ahead of us in SOV</h3>
              <ol className="border-t border-line">
                {season2026.ahead.map((team, i) => (
                  <li key={team} className="flex items-baseline gap-4 border-b border-line py-3">
                    <span className="display w-8 text-2xl text-ink/65 tabular-nums">{i + 1}</span>
                    <span className="text-ink">{team}</span>
                  </li>
                ))}
                <li className="flex items-baseline gap-4 border-b border-line py-3">
                  <span className="display w-8 text-2xl text-purple tabular-nums">4</span>
                  <span className="font-semibold text-purple">{TEAM_NAME}</span>
                </li>
              </ol>
            </Reveal>
            <Reveal>
              <p className="border-l-4 border-purple bg-surface px-5 py-5 text-lg font-medium leading-snug text-ink">
                {season2026.onlyAmerican}
              </p>
              <p className="mt-5 leading-relaxed text-ink/70">{season2026.field}</p>
              <p className="mt-4 leading-relaxed text-ink/70">{season2026.qualifier}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── The race story ──────────────────────────────────────────────── */}
      <section id="race-story" className="scroll-mt-20 bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="How it actually went"
              title="2,500 miles without a major failure."
            />
          </Reveal>
          <Reveal className="mt-8">
            <p className="text-lg leading-relaxed text-ink/80">{raceStory.reliability.body}</p>
          </Reveal>
        </div>
      </section>

      {/* ── The numbers ─────────────────────────────────────────────────── */}
      <section className="border-y border-line bg-mist py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Verified figures" title="By the numbers" />
          </Reveal>
          <Reveal className="mt-12">
            <StatBand groups={bigNumbers} />
          </Reveal>
        </div>
      </section>

      {/* ── Legacy ──────────────────────────────────────────────────────── */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Our legacy" title="Three years in." />
          </Reveal>
          <Reveal className="mt-14">
            <Timeline entries={timeline} />
          </Reveal>
        </div>
      </section>

      {/* ── The race / qualifier ────────────────────────────────────────── */}
      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 md:grid-cols-2">
          <Reveal>
            <Eyebrow>The race</Eyebrow>
            <h2 className="display mt-4 text-4xl text-ink">American Solar Challenge</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">{race.americanSolarChallenge}</p>
          </Reveal>
          <Reveal>
            <Eyebrow>The qualifier</Eyebrow>
            <h2 className="display mt-4 text-4xl text-ink">Formula Sun Grand Prix</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">{race.formulaSunGrandPrix}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Where we're headed ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-charcoal text-white">
        <Image
          src={photos.pitCrewThree.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
          style={{ objectPosition: photos.pitCrewThree.position }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/40" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <SectionHeading tone="dark" eyebrow="Where we're headed" title="Sights set on Australia." />
            <p className="mt-6 text-lg leading-relaxed text-white/80">{about.whereWeAreHeaded}</p>
            <ButtonLink href={APPLY_PATH} variant="on-dark" className="mt-10">
              Join the Team
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
