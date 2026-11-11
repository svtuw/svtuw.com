import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/ScrollReveal";
import SponsorWall from "@/components/SponsorWall";
import { Arrow, ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { alumniEmployers, sponsors } from "@/lib/data";
import { photos } from "@/lib/photos";
import { TEAM_NAME, external, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sponsors",
  description: `Partner with ${TEAM_NAME}. Your logo travels the length of the country on a car built by the students you want to hire.`,
};

/*
 * Page order follows how a sponsor decides:
 *   1. The pitch, with the ask available immediately
 *   2. Proof: who already backs the team
 *   3. The offer: what partnering includes
 *   4. The ask, made concrete: three ways to help
 *   5. One closing contact action
 */

const SPONSOR_MAIL = `mailto:${links.email}?subject=${encodeURIComponent("Sponsoring Washington Solar Car")}`;

const PROOF = [
  { value: "#1", label: "American SOV team · ASC 2026" },
  { value: "1,749.4", label: "Official race miles" },
  { value: "~50", label: "Students on the team" },
  { value: String(alumniEmployers.length), label: "Companies our alumni joined" },
];

/** Simple line icons, one per benefit in `sponsors.benefits` order. Decorative. */
const ICONS: React.ReactNode[] = [
  // Car
  <path key="car" d="M3 14l2-5a2 2 0 0 1 2-1.3h10A2 2 0 0 1 19 9l2 5M3 14h18v3H3zM6.5 17v2M17.5 17v2" />,
  // Hiring / briefcase
  <path key="hire" d="M4 8h16v11H4zM9 8V5h6v3M4 13h16" />,
  // Merchandise / shirt
  <path key="shirt" d="M8 4l-4 3 2 3 2-1v11h8V9l2 1 2-3-4-3c-.5 1.5-2 2.5-4 2.5S8.5 5.5 8 4z" />,
  // Website / globe
  <path key="web" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z" />,
  // Instagram / camera
  <path key="ig" d="M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17 7h.01" />,
];

const WAYS = [
  {
    step: "01",
    title: "Sponsor the team",
    body: "A company partnership. Your logo goes on the car and you get a direct line to the students building it.",
    cta: "Email us",
    href: SPONSOR_MAIL,
  },
  {
    step: "02",
    title: "Donate materials",
    body: sponsors.bestStory,
    cta: "Offer materials",
    href: `mailto:${links.email}?subject=${encodeURIComponent("Donating materials")}`,
  },
  {
    step: "03",
    title: "Give personally",
    body: "Individual gifts help fund building and racing the car, through our donation page.",
    cta: "Donate",
    href: links.donate,
  },
];

export default function SponsorsPage() {
  return (
    <>
      {/* ── 1. The pitch ────────────────────────────────────────────────── */}
      <header className="border-b border-line bg-paper">
        <div className="grid lg:grid-cols-12">
          <div className="grid-lines flex flex-col justify-center px-4 py-14 sm:px-8 sm:py-20 lg:col-span-6 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            <Eyebrow className="mb-5">Partner with us</Eyebrow>
            <h1 className="display text-[clamp(3.25rem,7vw,6rem)] leading-[0.86] text-ink">
              Put your name <span className="text-purple">on the car.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">
              Back the #1 American team in the Single-Occupant Vehicle class at
              the 2026 American Solar Challenge, and meet the engineers you&apos;ll
              want to hire.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={SPONSOR_MAIL}>Become a sponsor</ButtonLink>
              <ButtonLink href={links.donate} variant="secondary">
                Donate
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[560px]">
            <Image
              src={photos.pitSponsorTent.src}
              alt={photos.pitSponsorTent.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: photos.pitSponsorTent.position }}
            />
          </div>
        </div>

        <dl className="mx-auto grid max-w-7xl grid-cols-2 border-t border-line lg:grid-cols-4">
          {PROOF.map((p, i) => (
            <div
              key={p.label}
              className={`flex flex-col-reverse px-4 py-7 sm:px-8 border-line ${i % 2 === 1 ? "border-l" : ""} ${
                i >= 2 ? "border-t lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="eyebrow mt-2 text-ink/65">{p.label}</dt>
              <dd className="display text-4xl tabular-nums text-purple sm:text-5xl">{p.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── 2. Proof: current sponsors ──────────────────────────────────── */}
      {/* Logos are flattened to white by SponsorWall, so this band stays dark. */}
      <section className="bg-charcoal py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              tone="dark"
              align="center"
              eyebrow="Current sponsors"
              title="In good company."
              lede="Thank you to the companies and organizations that put Sakura on the road."
            />
          </Reveal>
          <Reveal className="mt-16">
            <SponsorWall />
          </Reveal>
        </div>
      </section>

      {/* ── 3. The offer ────────────────────────────────────────────────── */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What partnering gets you"
              title="Your logo, 1,749.4 miles."
              lede={sponsors.whyPartner}
            />
          </Reveal>
          {/* No dollar figures and no tier labels: the tier structure is not
              settled, so these are what partnering includes generally. */}
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {sponsors.benefits.map((benefit, i) => (
              <Reveal as="li" key={benefit} delay={i * 0.05}>
                <div className="flex h-full items-center gap-4 rounded-sm border border-line bg-surface p-4 sm:p-5 lg:flex-col lg:items-start lg:gap-5 lg:p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-purple/8 text-purple">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {ICONS[i]}
                    </svg>
                  </span>
                  <p className="text-lg font-medium leading-snug text-ink">{benefit}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 4. The ask, made concrete ───────────────────────────────────── */}
      <section className="border-y border-line bg-mist py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="How to help" title="Three ways to help." lede={sponsors.needMost} />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {WAYS.map((w, i) => {
              const ext = w.href.startsWith("http");
              return (
                <Reveal key={w.title} delay={i * 0.06}>
                  <a
                    href={w.href}
                    {...(ext ? external : {})}
                    className="group flex h-full flex-col rounded-sm border border-line bg-surface p-7 transition-[border-color,box-shadow] hover:border-purple hover:shadow-[0_18px_40px_-20px_rgb(75_46_131/0.45)]"
                  >
                    <span className="eyebrow text-ink/65">{w.step}</span>
                    <h3 className="display mt-3 text-4xl text-ink">{w.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-ink/75">{w.body}</p>
                    <span className="mt-8 inline-flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-wide text-purple">
                      {w.cta}
                      <Arrow className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Close ────────────────────────────────────────────────────── */}
      <section className="bg-paper py-20 sm:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Get in touch"
            title="Let's talk livery."
            lede="Reach out and we'll walk you through tiers, timelines, and what your logo looks like on the car."
          />
          <div className="flex shrink-0 flex-col items-start gap-2">
            <ButtonLink href={SPONSOR_MAIL}>Become a sponsor</ButtonLink>
            <a href={`mailto:${links.email}`} className="text-sm text-ink/65 underline underline-offset-4 hover:text-purple">
              {links.email}
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
