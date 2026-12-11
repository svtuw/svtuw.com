import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/ScrollReveal";
import SubTeamPanels from "@/components/SubTeamPanels";
import PhotoGallery from "@/components/PhotoGallery";
import SpotlightCard from "@/components/SpotlightCard";
import { ArrowLink, ButtonLink, Container, SectionHeading } from "@/components/ui";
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
        title="Team"
        subtitle="About 50 students across three subteams: Mechanical, Electrical and Business. Every member owns real work on the car."
        // Cropped low for the wide header so the car rides above the title band.
        photo={{ ...photos.pitCrewThree, position: "50% 95%" }}
      >
        <ButtonLink href={APPLY_PATH}>Join the team</ButtonLink>
      </PageHeader>

      {/* ── Subteams ────────────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              size="md"
              title="Pick where you build."
              lede="Open a subteam to see the projects it owns this season."
            />
          </Reveal>
          <Reveal className="lg:col-span-8">
            <SubTeamPanels teams={subTeams} />
          </Reveal>
        </Container>
      </section>

      {/* ── What joining looks like ─────────────────────────────────────── */}
      <section className="bg-snow py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading title="What to expect" />
          </Reveal>
          <Reveal className="mt-14">
            <dl className="grid border-t-2 border-ink md:grid-cols-3">
              {JOINING.map((j, i) => (
                <div
                  key={j.label}
                  className={`border-b border-line py-8 md:border-b-0 ${i > 0 ? "md:border-l md:pl-8" : ""} md:pr-8`}
                >
                  <dt className="display text-xl">{j.label}</dt>
                  <dd className="mt-4 text-lg leading-relaxed text-ink/75">{j.body}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* ── What you get ────────────────────────────────────────────────── */}
      <section className="on-night bg-night py-24 text-white sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading tone="dark" title="What members gain" />
          </Reveal>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {spotlightCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <SpotlightCard title={card.title} description={card.description} photo={photos[card.photo]} />
              </Reveal>
            ))}
          </div>
          {/* Keyed to (hover: hover) rather than width: input method, not size. */}
          <p className="mt-5 text-sm text-white/60">
            <span className="[@media(hover:hover)]:hidden">Tap a photo for more.</span>
            <span className="hidden [@media(hover:hover)]:inline">Hover a photo for more.</span>
          </p>
        </Container>
      </section>

      {/* ── Leadership ──────────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading size="md" title="Leadership" />
          </Reveal>
          <Reveal className="lg:col-span-8">
            <ul className="border-t-2 border-ink">
              {leadership.map((person) => (
                <li
                  key={person.role}
                  className="grid gap-1 border-b border-line py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="display text-[clamp(1.5rem,2.6vw,2.25rem)] sm:col-span-8">
                    {person.tbd ? "TBD" : person.name}
                  </span>
                  <span className="label text-purple sm:col-span-4 sm:text-right">{person.role}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* ── Gallery ─────────────────────────────────────────────────────── */}
      <section className="bg-snow py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading title="The 2026 season in photos" />
              <ArrowLink href="/slideshow" className="shrink-0">
                Play slideshow
              </ArrowLink>
            </div>
          </Reveal>
          <Reveal className="mt-14">
            <PhotoGallery photos={galleryPhotos} />
          </Reveal>
        </Container>
      </section>

      {/* ── Alumni ──────────────────────────────────────────────────────── */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading size="md" title="Where our alumni work" />
          </Reveal>
          <Reveal className="lg:col-span-8">
            <ul className="grid grid-cols-1 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-3">
              {alumniEmployers.map((employer) => (
                <li key={employer} className="border-b border-line py-4 text-lg font-semibold">
                  {employer}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-purple py-24 text-white sm:py-28 on-night">
        <Container>
          <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="dark"
              title="No experience required. Come build the car."
              lede="Engineers, designers, writers, photographers and business students, about 50 in all, build and race one car together."
            />
            <ButtonLink href={APPLY_PATH} variant="on-dark" className="shrink-0">
              Join the team
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
