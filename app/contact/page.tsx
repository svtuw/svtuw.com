import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactBlock from "@/components/ContactBlock";
import Reveal from "@/components/ScrollReveal";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { APPLY_PATH, TEAM_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach ${TEAM_NAME} to join, sponsor, or request the car at your event.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reach us"
        title="Contact"
        subtitle="Questions about joining, sponsoring, or bringing the car to your event start here."
      />
      <ContactBlock />

      {/* Below the contact block on purpose: the email and address come first. */}
      <section className="border-t border-line bg-mist py-20 sm:py-24">
        <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Want to build the car?"
            title="No experience required."
            lede="Pick the subteam you want to build with and the application takes a few minutes."
          />
          <ButtonLink href={APPLY_PATH} className="shrink-0">
            Apply now
          </ButtonLink>
        </Reveal>
      </section>
    </>
  );
}
