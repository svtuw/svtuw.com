import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import SponsorWall from "@/components/SponsorWall";
import CountUp from "@/components/CountUp";
import { Arrow, ButtonLink, Container, SectionHeading } from "@/components/ui";
import { alumniEmployers, sponsors } from "@/lib/data";
import { photos } from "@/lib/photos";
import { TEAM_NAME, external, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sponsors",
  description: `Partner with ${TEAM_NAME}, the #1 American team in the Single-Occupant Vehicle class at the 2026 American Solar Challenge. Your logo goes on the car, and your company gets direct access to the students who build it.`,
};

/*
 * Page order follows how a sponsor decides:
 *   1. The pitch, with the ask available immediately
 *   2. Proof: the figures, then who already backs the team
 *   3. The offer: what partnering includes
 *   4. The ask, made concrete: three ways to help
 */

const SPONSOR_MAIL = `mailto:${links.email}?subject=${encodeURIComponent("Sponsoring Washington Solar Car")}`;

const PROOF = [
  { value: "#1", label: "American SOV team · ASC 2026" },
  { value: "2,589.5", label: "Official race miles · ASC + FSGP 2026" },
  { value: "~50", label: "Students on the team" },
  { value: String(alumniEmployers.length), label: "Companies our alumni joined" },
];

const WAYS = [
  {
    title: "Sponsor the team",
    body: "A company partnership puts your logo on the car and gives you a direct line to the students building it.",
    cta: "Email us",
    href: SPONSOR_MAIL,
  },
  {
    title: "Donate materials",
    body: sponsors.bestStory,
    cta: "Offer materials",
    href: `mailto:${links.email}?subject=${encodeURIComponent("Donating materials")}`,
  },
  {
    title: "Give personally",
    body: "Individual gifts fund the build and the race season. Give through our donation page.",
    cta: "Donate",
    href: links.donate,
  },
];

export default function SponsorsPage() {
  return (
    <>
      {/* ── 1. The pitch ────────────────────────────────────────────────── */}
      <PageHeader
        title="Put your name on the car."
        subtitle="Partner with the #1 American team in the Single-Occupant Vehicle class at the 2026 American Solar Challenge. Your support goes into the car, and your company gets direct access to the students who build it."
        photo={photos.checkeredFlag}
      >
        <ButtonLink href={SPONSOR_MAIL}>Become a sponsor</ButtonLink>
        <ButtonLink href={links.donate} variant="ghost-dark">
          Donate
        </ButtonLink>
      </PageHeader>

      {/* ── 2. Proof ────────────────────────────────────────────────────── */}
      <section aria-label="The team at a glance" className="bg-white">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {PROOF.map((p, i) => (
              <div
                key={p.label}
                className={`flex flex-col-reverse justify-end gap-2 border-line py-8 sm:py-10 ${
                  i % 2 === 1 ? "border-l pl-4 sm:pl-8" : "pr-4"
                } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""} ${
                  i === 3 ? "lg:pl-8" : ""
                }`}
              >
                <dt className="label text-ink/60">{p.label}</dt>
                <dd className="display text-[clamp(1.5rem,7.5vw,3.75rem)] leading-none lg:text-[clamp(1.75rem,3.6vw,3.75rem)] tabular-nums">
                  <CountUp value={p.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Logos are flattened to white by SponsorWall, so this band stays night. */}
      <section className="on-night bg-night py-24 text-white sm:py-32">
        <Container>
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading tone="dark" className="lg:col-span-7" title="Current partners" />
            <p className="max-w-[52ch] text-lg leading-relaxed text-white/70 lg:col-span-5">
              Thank you to the companies and organizations that put Sakura on the road.
            </p>
          </Reveal>
          <Reveal className="mt-20 border-y border-white/10 py-16">
            <SponsorWall />
          </Reveal>
        </Container>
      </section>

      {/* ── 3. The offer ────────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading title="Your logo on 1,749.4 miles of public road." lede={sponsors.whyPartner} />
          </Reveal>
          {/* No dollar figures and no tier labels: the tier structure is not
              settled, so these are what partnering includes generally. */}
          <Reveal className="lg:col-span-7">
            <h3 className="label text-ink/60">What partnering includes</h3>
            <ol className="mt-4 border-t-2 border-ink">
              {sponsors.benefits.map((benefit, i) => (
                <li key={benefit} className="flex items-baseline gap-6 border-b border-line py-5">
                  <span className="display w-8 shrink-0 text-xl tabular-nums text-purple">{i + 1}</span>
                  <span className="text-[clamp(1.125rem,1.8vw,1.5rem)] font-semibold">{benefit}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* ── 4. The ask, made concrete ───────────────────────────────────── */}
      <section className="bg-snow py-24 sm:py-32">
        <Container>
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading className="lg:col-span-7" title="Three ways to help." />
            <p className="max-w-[52ch] text-lg leading-relaxed text-ink/70 lg:col-span-5">{sponsors.needMost}</p>
          </Reveal>
          <ul className="mt-14 border-t-2 border-ink">
            {WAYS.map((w) => {
              const ext = w.href.startsWith("http");
              return (
                <Reveal as="li" key={w.title} className="border-b border-line">
                  <a
                    href={w.href}
                    {...(ext ? external : {})}
                    className="group grid gap-4 py-10 lg:grid-cols-12 lg:items-center lg:gap-8"
                  >
                    <h3 className="display text-[clamp(1.75rem,3vw,2.5rem)] transition-colors group-hover:text-purple lg:col-span-4">
                      {w.title}
                    </h3>
                    <p className="max-w-[60ch] leading-relaxed text-ink/70 lg:col-span-6">{w.body}</p>
                    <span className="ui-caps inline-flex items-center gap-3 text-[0.8125rem] text-purple lg:col-span-2 lg:justify-self-end">
                      {w.cta}
                      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ── Close ───────────────────────────────────────────────────────── */}
      <section className="on-night relative isolate overflow-hidden bg-purple text-white">
        <Image
          src={photos.aerialCorner.src}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-20 mix-blend-luminosity"
          style={{ objectPosition: photos.aerialCorner.position }}
        />
        <Container className="py-24 sm:py-28">
          <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="dark"
              title="Talk to our business team."
              lede="Email us and our business lead will walk you through what partnering includes, the season timeline, and where your logo would go on the car."
            />
            <div className="flex shrink-0 flex-col items-start gap-4">
              <ButtonLink href={SPONSOR_MAIL} variant="on-dark">
                Become a sponsor
              </ButtonLink>
              <a href={`mailto:${links.email}`} className="link-underline inline-flex min-h-11 items-center text-sm text-white/80 hover:text-white">
                {links.email}
              </a>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
