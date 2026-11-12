import Image from "next/image";
import Hero from "@/components/Hero";
import SeasonRoute from "@/components/SeasonRoute";
import SponsorWall from "@/components/SponsorWall";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/ScrollReveal";
import { ArrowLink, ButtonLink, Container, SectionHeading } from "@/components/ui";
import { carSpecs, cars, season2026 } from "@/lib/data";
import { photos, sockeyeHero } from "@/lib/photos";
import { APPLY_PATH, TEAM_NAME, links } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />

      {/* ── The 2026 result ─────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <SectionHeading
                title="The only American team in our class to finish the race."
                lede="We finished 4th in the Single-Occupant Vehicle class, behind teams from Belgium, the Netherlands and Canada, and covered 1,749.4 official miles from Minneapolis to Amarillo. Every other American team in the class trailered to a checkpoint."
              />
              <ButtonLink href="/about#the-race" variant="secondary" className="mt-8">
                About the race
              </ButtonLink>
            </Reveal>

            {/* The SOV classification, our row marked. */}
            <Reveal className="lg:col-span-5 lg:pt-3">
              <table className="w-full border-collapse text-left">
                <caption className="label mb-4 text-left text-ink/60">
                  Final SOV classification, top four
                </caption>
                <tbody className="border-t-2 border-ink">
                  {season2026.ahead.map((team, i) => (
                    <tr key={team} className="border-b border-line">
                      <th scope="row" className="display w-14 py-4 text-left text-2xl font-[850] tabular-nums text-ink/50">{i + 1}</th>
                      <td className="py-4 text-lg text-ink/75">{team}</td>
                    </tr>
                  ))}
                  <tr className="border-b-2 border-ink bg-snow">
                    <th scope="row" className="display w-14 py-5 pl-3 text-left text-2xl font-[850] tabular-nums text-purple">4</th>
                    <td className="py-5 pr-3">
                      <span className="block text-lg font-semibold text-ink">{TEAM_NAME}, USA</span>
                      <span className="block text-sm text-ink/65">Car #{cars.sakura.number} · 1,749.4 mi · full base route</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </Reveal>
          </div>

          <Reveal className="mt-20">
            <SeasonRoute />
          </Reveal>
        </Container>
      </section>

      {/* ── Meet Sakura ─────────────────────────────────────────────────── */}
      <section className="on-night bg-night text-white">
        <div className="relative isolate min-h-[min(88svh,860px)] overflow-hidden">
          {/* The frame runs past the left edge so the car sits left of centre:
              object-position can't move a photo that already fills the width. */}
          <div className="absolute inset-y-0 left-0 right-0 -z-20 lg:-left-[8%]">
            <Image
              src={photos.headOnCockpit.src}
              alt={photos.headOnCockpit.alt}
              fill
              sizes="118vw"
              // Phones crop narrow, so the car needs its own anchor there.
              className="object-cover object-[56%_47%] lg:object-[54%_47%]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_11_14/1)_0%,rgb(11_11_14/0.6)_30%,rgb(11_11_14/0)_60%)]"
          />
          <Container className="flex min-h-[min(88svh,860px)] flex-col justify-end pb-14 pt-32 sm:pb-20">
            <Reveal>
              <h2 className="display text-[clamp(3.25rem,13vw,11rem)] leading-[0.82]">
                {cars.sakura.name}
              </h2>
            </Reveal>
          </Container>
        </div>

        <Container>
          <Reveal className="grid gap-6 border-t border-white/15 py-10 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[56ch] text-lg leading-relaxed text-white/80 lg:col-span-8">
              {cars.sakura.name}, car #{cars.sakura.number}, is our 2026 car and the first we
              designed from the ground up. It is named for the cherry blossoms on the UW campus.
            </p>
            <ArrowLink href="/cars" tone="dark" className="lg:col-span-4 lg:justify-self-end">
              Full specifications
            </ArrowLink>
          </Reveal>
          <dl className="grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {carSpecs.slice(0, 4).map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse justify-end gap-2 py-8 sm:py-10 ${
                  i % 2 === 1 ? "border-l border-white/15 pl-4 sm:pl-8" : "pr-4"
                } ${i >= 2 ? "border-t border-white/15 lg:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l lg:pl-8" : ""
                } ${i === 3 ? "lg:pl-8" : ""}`}
              >
                <dt className="label text-white/55">{s.label}</dt>
                <dd className="display tabular-nums text-[clamp(1.25rem,5.2vw,2.75rem)] leading-none lg:text-[clamp(1.5rem,2.6vw,2.75rem)]">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
        <div className="h-16 sm:h-24" />
      </section>

      {/* ── Who we are ──────────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              size="md"
              title={
                <>
                  <span className="block">Rookie of the Year in 2025.</span>
                  <span className="mt-2 block">Top American SOV team in 2026.</span>
                </>
              }
            />
            <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-ink/75">
              Founded in 2023, the team raced its first car, Sockeye, at the 2025
              Formula Sun Grand Prix and was named Rookie of the Year. A year later,
              Sakura, our first car designed from the ground up, carried us to the
              American Solar Challenge.
            </p>
            <ButtonLink href="/about" variant="secondary" className="mt-8">
              Our story
            </ButtonLink>
          </Reveal>
          {/* The two cars behind the headline's two years: Sockeye (2025) set back,
              Sakura (2026) forward, held apart by a white matte rather than a shadow. */}
          <Reveal direction="right" className="lg:col-span-6">
            <div className="relative aspect-[5/4]">
              <figure className="absolute left-0 top-0 w-[66%]">
                <figcaption className="label mb-3 flex items-center gap-3 text-ink/60">
                  <span className="tabular-nums text-ink">2025</span>
                  <span aria-hidden="true" className="h-px w-6 bg-ink/30" />
                  <span>
                    {cars.sockeye.name}
                    <span className="hidden sm:inline"> · Rookie of the Year</span>
                  </span>
                </figcaption>
                <div className="relative aspect-[3/2] overflow-hidden bg-snow">
                  <Image
                    src={sockeyeHero.src}
                    alt={sockeyeHero.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 66vw"
                    className="object-cover"
                    style={{ objectPosition: sockeyeHero.position }}
                  />
                </div>
              </figure>
              <figure className="absolute bottom-0 right-0 w-[66%]">
                <div className="relative aspect-[3/2] overflow-hidden border-[6px] border-white bg-snow sm:border-[10px]">
                  <Image
                    src={photos.pinesSideProfile.src}
                    alt={photos.pinesSideProfile.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 66vw"
                    className="object-cover"
                    style={{ objectPosition: photos.pinesSideProfile.position }}
                  />
                </div>
                <figcaption className="label mt-3 flex items-center justify-end gap-3 text-ink/60">
                  <span className="tabular-nums text-ink">2026</span>
                  <span aria-hidden="true" className="h-px w-6 bg-ink/30" />
                  <span>
                    {cars.sakura.name}
                    <span className="hidden sm:inline"> · Top American SOV team</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── Partners ────────────────────────────────────────────────────── */}
      <section className="on-night bg-night py-24 text-white sm:py-32">
        <Container>
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              tone="dark"
              className="lg:col-span-7"
              title="Our partners"
            />
            <p className="max-w-[52ch] text-lg leading-relaxed text-white/70 lg:col-span-5">
              These companies and organizations provided the funding, equipment
              and materials that put Sakura on the road.
            </p>
          </Reveal>
          <Reveal className="mt-20 border-y border-white/10 py-16">
            <SponsorWall />
          </Reveal>
        </Container>
      </section>

      {/* ── Get involved: the sponsor ask leads, two lighter ways follow ── */}
      <section className="bg-white">
        <div className="grid lg:grid-cols-12">
          <div className="on-night relative isolate overflow-hidden bg-purple text-white lg:col-span-7">
            <Image
              src={photos.checkeredFlag.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="-z-20 object-cover opacity-[0.12] grayscale"
              style={{ objectPosition: photos.checkeredFlag.position }}
            />
            <div className="px-4 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32 xl:pl-[max(3rem,calc((100vw-90rem)/2+3rem))]">
              <Reveal>
                <h2 className="display max-w-[14ch] text-[clamp(2.5rem,5.6vw,5rem)] text-balance">
                  Put your name on the car.
                </h2>
                <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/85">
                  Partner logos ride the full race route on the car, and partners get
                  direct access to the students building it.
                </p>
                <ButtonLink href="/sponsors" variant="on-dark" className="mt-10">
                  Become a sponsor
                </ButtonLink>
              </Reveal>
            </div>
          </div>

          <div className="grid lg:col-span-5">
            <Reveal className="flex flex-col justify-center border-b border-line px-4 py-14 sm:px-8 lg:px-12">
              <h3 className="display text-3xl">Donate</h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-ink/70">
                Individual gifts and donated materials help fund building and racing
                the car.
              </p>
              <ArrowLink href={links.donate} className="mt-5">
                Give to the team
              </ArrowLink>
            </Reveal>
            <Reveal className="flex flex-col justify-center px-4 py-14 sm:px-8 lg:px-12">
              <h3 className="display text-3xl">Join the team</h3>
              <p className="mt-3 max-w-[44ch] leading-relaxed text-ink/70">
                Applications are open for the Mechanical, Electrical and Business
                subteams. No experience is required.
              </p>
              <ArrowLink href={APPLY_PATH} className="mt-5">
                Apply
              </ArrowLink>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
