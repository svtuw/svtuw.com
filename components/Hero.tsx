import Image from "next/image";
import { blurProps } from "@/lib/blur";
import { ButtonLink } from "./ui";
import CountUp from "./CountUp";
import { photos } from "@/lib/photos";
import { statStrip } from "@/lib/data";
import { TEAM_NAME, UNIVERSITY } from "@/lib/site";

/**
 * Home hero: one race photograph, full-bleed, filling the first viewport with
 * the stats band pinned to its foot. Sakura sits in the lower right of the
 * frame, so the headline and actions take the lower left over the road.
 */
export default function Hero() {
  const photo = photos.startLineup;

  return (
    <section id="site-hero" className="on-night relative isolate flex min-h-svh flex-col bg-night text-white">
      <div className="relative flex flex-1 items-end overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="100vw"
          {...blurProps(photo.src)}
          className="hero-settle -z-20 object-cover"
          style={{ objectPosition: photo.position }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(11_11_14/0.88)_0%,rgb(11_11_14/0.55)_42%,rgb(11_11_14/0)_75%),linear-gradient(to_top,rgb(11_11_14/0.7)_0%,rgb(11_11_14/0)_45%)]"
        />

        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/45 sm:hidden" />
        <div className="mx-auto w-full max-w-[90rem] px-4 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-12">
          <div className="max-w-[72rem]">
            {/* The team name leads while the rename settles in; the slogan is its tagline. */}
            <h1 className="rise-in display text-[clamp(1.875rem,9.2vw,7.5rem)] leading-[0.86]">
              {TEAM_NAME.split(" ").slice(0, -2).join(" ")}
              <br />
              {TEAM_NAME.split(" ").slice(-2).join(" ")}
            </h1>
            <p className="rise-in display mt-5 text-[clamp(1.375rem,3vw,2.5rem)] font-normal text-lilac [animation-delay:60ms]">
              Sun into speed.
            </p>
            <p className="rise-in mt-7 max-w-[46ch] text-lg leading-relaxed text-white/85 sm:text-xl [animation-delay:120ms]">
              We are the {UNIVERSITY}&apos;s student solar racing team. In 2026 we
              finished the American Solar Challenge as the top American team in the
              Single-Occupant Vehicle class.
            </p>
            <div className="rise-in mt-9 flex flex-col gap-3 sm:flex-row [animation-delay:220ms]">
              <ButtonLink href="/sponsors">Become a sponsor</ButtonLink>
              <ButtonLink href="/about" variant="ghost-dark">
                About us
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      {/* The season's verified figures, pinned to the foot of the viewport. */}
      <section aria-label="2026 season at a glance" className="relative bg-white text-ink">
        <dl className="mx-auto grid max-w-[90rem] grid-cols-2 lg:grid-cols-4">
          {statStrip.map((item, i) => (
            <div
              key={item.label}
              className={`flex flex-col-reverse justify-end gap-2 px-4 py-6 sm:px-8 sm:py-8 xl:px-12 border-line ${
                i % 2 === 1 ? "border-l" : ""
              } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="label text-ink/60">{item.label}</dt>
              <dd className="display tabular-nums text-[clamp(1.5rem,7.5vw,3.75rem)] leading-none lg:text-[clamp(1.75rem,3.6vw,3.75rem)]">
                <CountUp value={item.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </section>
  );
}
