import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import SubTeamPanels from "@/components/SubTeamPanels";
import PhotoGallery from "@/components/PhotoGallery";
import SpotlightCard from "@/components/SpotlightCard";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { alumniEmployers, joining, leadership, spotlightCards, subTeams } from "@/lib/data";
import { galleryPhotos } from "@/lib/gallery";
import { photos } from "@/lib/photos";
import { APPLY_PATH, TEAM_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Team",
  description: `Roughly 50 students across three subteams design, build, and race ${TEAM_NAME}'s solar car. No experience required.`,
};

const JOINING = [
  { label: "Time commitment", body: joining.hours },
  { label: "Experience required", body: joining.experience },
  { label: "Your first quarter", body: joining.firstQuarter },
];

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="~50 students · 3 subteams"
        title="Team"
        subtitle="Organized into subteams so every member owns real work."
        photo={photos.pitCrewThree}
      />

      {/* ── Subteams ────────────────────────────────────────────────────── */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow="Subteams"
              title="Pick where you build."
              lede="Open a subteam to see the projects it owns this season."
            />
          </Reveal>
          <Reveal className="lg:col-span-8">
            <SubTeamPanels teams={subTeams} />
          </Reveal>
        </div>
      </section>

      {/* ── What joining looks like ─────────────────────────────────────── */}
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Joining" title="What it actually takes." />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
            {JOINING.map((j, i) => (
              <Reveal key={j.label} delay={i * 0.06} className="bg-surface p-6 sm:p-8">
                <h3 className="eyebrow text-purple">{j.label}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink/80">{j.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── What you get ────────────────────────────────────────────────── */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="What you get" title="More than a line on a résumé." />
          </Reveal>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {spotlightCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <SpotlightCard title={card.title} description={card.description} photo={photos[card.photo]} />
              </Reveal>
            ))}
          </div>
          {/* Keyed to (hover: hover) rather than width: input method, not size. */}
          <p className="mt-4 text-sm text-ink/65">
            <span className="[@media(hover:hover)]:hidden">Tap a card for more.</span>
            <span className="hidden [@media(hover:hover)]:inline">Hover a card for more.</span>
          </p>
        </div>
      </section>

      {/* ── Leadership ──────────────────────────────────────────────────── */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeading eyebrow="Leadership" title="Who runs it." />
          </Reveal>
          <Reveal className="lg:col-span-8">
            <ul className="border-t border-ink">
              {leadership.map((person) => (
                <li
                  key={person.role}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-5"
                >
                  <span className="display text-3xl text-ink">{person.tbd ? "TBD" : person.name}</span>
                  <span className="eyebrow text-purple">{person.role}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Gallery ─────────────────────────────────────────────────────── */}
      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="A season in photos"
              title="From the shop floor to the finish line."
            />
          </Reveal>
          <Reveal className="mt-12">
            <PhotoGallery photos={galleryPhotos} />
          </Reveal>
        </div>
      </section>

      {/* ── Alumni ──────────────────────────────────────────────────────── */}
      <section className="border-t border-line bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Where our alumni go" title="From the paddock to industry." />
          </Reveal>
          <Reveal>
            <ul className="mt-10 flex flex-wrap gap-2.5">
              {alumniEmployers.map((employer) => (
                <li
                  key={employer}
                  className="rounded-full border border-line bg-surface px-4 py-2 text-[0.95rem] text-ink"
                >
                  {employer}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-mist py-20 sm:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="No experience required"
            title="Come build the car."
            lede="Engineers, designers, writers, photographers and business students, roughly fifty of them, one car."
          />
          <ButtonLink href={APPLY_PATH} className="shrink-0">
            Join the Team
          </ButtonLink>
        </Reveal>
      </section>
    </>
  );
}
