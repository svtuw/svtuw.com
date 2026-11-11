import Image from "next/image";
import { ButtonLink } from "./ui";
import { photos } from "@/lib/photos";
import { cars } from "@/lib/data";
import { APPLY_PATH, TEAM_NAME, UNIVERSITY } from "@/lib/site";

/**
 * Home hero. Split rather than full-bleed: in every Sakura shot the car sits in
 * the middle band of the frame, so headline type laid over the photo would
 * cover the car. Text on the neutral page, photo beside it.
 *
 * The headline is the team's positioning line, verbatim:
 * "Washington Solar Car turns sun into speed, and students into leaders."
 */
export default function Hero() {
  const photo = photos.pinesSideProfile;

  return (
    <section
      id="site-hero"
      className="relative bg-paper lg:grid lg:min-h-[calc(min(100svh,940px)-72px)] lg:grid-cols-12"
    >
      <div className="grid-lines flex flex-col justify-center px-4 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:col-span-6 lg:py-20 xl:col-span-5 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <p className="eyebrow flex items-center gap-3 text-purple mb-6">
          <span className="ray" aria-hidden="true" />
          {UNIVERSITY}
        </p>

        <p className="mb-8 inline-flex w-fit items-center gap-3 rounded-full border border-purple/25 bg-surface py-1.5 pl-1.5 pr-4 shadow-sm">
          <span className="display rounded-full bg-purple px-3 py-1 text-lg text-white">#1</span>
          <span className="whitespace-nowrap text-sm font-semibold text-ink sm:text-base">
            American SOV team · ASC 2026
          </span>
        </p>

        <h1 className="display text-ink">
          <span className="block text-2xl sm:text-3xl font-semibold normal-case tracking-normal text-ink/65 mb-3">
            {TEAM_NAME} turns
          </span>
          <span className="block text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.85]">
            Sun into <span className="italic text-purple">speed,</span>
          </span>
          <span className="block mt-2 text-[clamp(2rem,4.6vw,3.75rem)] leading-[0.9]">
            and students into leaders.
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/cars">Meet {cars.sakura.name}</ButtonLink>
          <ButtonLink href={APPLY_PATH} variant="secondary">
            Join the Team
          </ButtonLink>
        </div>
      </div>

      <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:col-span-6 xl:col-span-7">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="(min-width: 1280px) 58vw, (min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />

        {/* Telemetry-style readout, anchored to the photo. */}
        <dl className="absolute hidden sm:grid bottom-8 left-8 grid-cols-3 divide-x divide-line rounded-sm bg-white/95 shadow-lg backdrop-blur sm:min-w-[440px]">
          {[
            { k: "Car", v: `#${cars.sakura.number}` },
            { k: "American SOV", v: "#1" },
            { k: "Race miles", v: "1,749.4" },
          ].map((d) => (
            <div key={d.k} className="px-3 py-3 sm:px-4">
              <dt className="eyebrow text-[0.65rem] text-ink/65">{d.k}</dt>
              <dd className="display mt-1 text-2xl sm:text-3xl tabular-nums text-ink">{d.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
