import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import StatStrip from "@/components/StatStrip";
import SeasonRoute from "@/components/SeasonRoute";
import SponsorWall from "@/components/SponsorWall";
import Reveal from "@/components/ScrollReveal";
import { Arrow, ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import {
  about,
  carSpecs,
  cars,
  milestone,
  season2026,
  statStrip,
} from "@/lib/data";
import { photos } from "@/lib/photos";
import { APPLY_PATH, links } from "@/lib/site";

const PATHS = [
  {
    eyebrow: "Students",
    title: "Join the team",
    body: "No experience required. Mechanical, Electrical and Business are all taking applications.",
    href: APPLY_PATH,
    cta: "Apply",
    photo: photos.pitCrewThree,
  },
  {
    eyebrow: "Companies",
    title: "Sponsor the car",
    body: "Your logo travels the length of the country on a car built by the students you want to hire.",
    href: "/sponsors",
    cta: "Partner with us",
    photo: photos.pitSponsorTent,
  },
  {
    eyebrow: "Everyone",
    title: "Donate",
    body: "What helps most right now is straightforward: money, and donated materials.",
    href: links.donate,
    cta: "Give",
    photo: photos.wiringCloseup,
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <StatStrip items={statStrip} />

      {/* ── Who we are ──────────────────────────────────────────────────── */}
      <section className="bg-paper py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="Who we are"
              title="We build a car to race across the country."
            />
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink/75">
              {about.mission}
            </p>
            <Link
              href="/about"
              className="group mt-8 inline-flex min-h-11 items-center gap-2 font-display text-xl font-semibold uppercase tracking-wide text-purple"
            >
              <span className="underline decoration-2 decoration-purple/40 underline-offset-[6px]">
                Our story
              </span>
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal direction="right" className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={photos.onCampusGrass.src}
                alt={photos.onCampusGrass.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: photos.onCampusGrass.position }}
              />
                          </div>
          </Reveal>
        </div>
      </section>

      {/* ── The 2026 season ─────────────────────────────────────────────── */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={season2026.event}
              title={
                <>
                  <span className="text-purple">#1 American SOV team.</span>{" "}
                  4th in the class overall.
                </>
              }
              lede={milestone}
            />
          </Reveal>
          <Reveal className="mt-14">
            <SeasonRoute />
          </Reveal>
          <Reveal className="mt-12">
            <p className="border-l-4 border-purple bg-surface px-5 py-5 sm:px-7 text-lg sm:text-xl font-medium leading-snug text-ink max-w-4xl">
              {season2026.onlyAmerican}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Meet Sakura ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[640px]">
            <Image
              src={photos.headOnCockpit.src}
              alt={photos.headOnCockpit.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: photos.headOnCockpit.position }}
            />
          </div>
          <div className="grid-lines-dark px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
            <Reveal>
              <Eyebrow tone="dark">The 2026 car · #{cars.sakura.number}</Eyebrow>
              <h2 className="display mt-4 text-7xl sm:text-8xl lg:text-9xl">
                {cars.sakura.name}
              </h2>
              <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/75">
                Named for the cherry blossoms at UW, and the first car this team
                has built from the ground up.
              </p>
            </Reveal>
            <Reveal>
              <dl className="mt-10 grid grid-cols-2 gap-px bg-white/10">
                {carSpecs.slice(0, 4).map((s) => (
                  <div key={s.label} className="bg-charcoal px-4 py-5 sm:px-5">
                    <dt className="eyebrow text-white/60">{s.label}</dt>
                    <dd className="display mt-2 text-4xl sm:text-5xl tabular-nums text-lilac">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <ButtonLink href="/cars" variant="on-dark" className="mt-10">
                Full specifications
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Get involved ────────────────────────────────────────────────── */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Get involved" title="Help us cross the finish line." />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PATHS.map((p, i) => {
              const ext = p.href.startsWith("http");
              const Card = (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      style={{ objectPosition: p.photo.position }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="eyebrow text-purple">{p.eyebrow}</p>
                    <h3 className="display mt-2 text-4xl text-ink">{p.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-ink/70">{p.body}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-wide text-purple">
                      {p.cta}
                      <Arrow className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </>
              );
              const cls =
                "group flex h-full flex-col overflow-hidden rounded-sm bg-surface shadow-[0_1px_0_rgb(28_21_38/0.06)] ring-1 ring-ink/5 transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgb(75_46_131/0.45)]";
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  {ext ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {Card}
                    </a>
                  ) : (
                    <Link href={p.href} className={cls}>
                      {Card}
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Partners ────────────────────────────────────────────────────── */}
      <section className="bg-charcoal py-20 sm:py-28 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              tone="dark"
              align="center"
              eyebrow="Our partners"
              title="The people who got us here."
              lede="When the car needed a trailer to haul it cross-country, or funding fell short, the community stepped up every time."
            />
          </Reveal>
          <Reveal className="mt-16">
            <SponsorWall />
          </Reveal>
          <div className="mt-16 text-center">
            <ButtonLink href="/sponsors" variant="ghost-dark">
              Become a sponsor
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
