import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactBlock from "@/components/ContactBlock";
import Reveal from "@/components/ScrollReveal";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { APPLY_PATH, TEAM_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach ${TEAM_NAME} to join, sponsor, or request the car at your event.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        subtitle="Reach out about joining the team, sponsoring the car or bringing it to your event."
      />
      <ContactBlock />

      {/* Below the contact block on purpose: the email and address come first. */}
      <section className="bg-snow py-24 sm:py-28">
        <Container>
          <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              title="Back the team, or join it."
              lede="Sponsors keep the car on the road, and students build it. No experience is required to apply."
            />
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <ButtonLink href="/sponsors">Become a sponsor</ButtonLink>
              <ButtonLink href={APPLY_PATH} variant="secondary">
                Apply now
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
