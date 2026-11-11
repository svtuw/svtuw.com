import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, TAGLINE, TEAM_NAME, UNIVERSITY, external, links } from "@/lib/site";
import { contact } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="on-night bg-night text-white">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-4 py-16 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="md:col-span-5">
          <Image
            src="/Main-logo-white.png"
            alt={`${TEAM_NAME} logo`}
            width={180}
            height={50}
            className="h-9 w-auto"
          />
          <p className="display mt-8 max-w-md text-2xl leading-[1.05]">{TAGLINE}</p>
          <p className="mt-5 max-w-xs leading-relaxed text-white/65">
            A student team at the {UNIVERSITY} that designs, builds, and races
            cars powered only by the sun.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="label text-white/50">Site</h2>
          <ul className="mt-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-10 items-center text-white/85 transition-colors hover:text-lilac"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="label text-white/50">Reach us</h2>
          <ul className="mt-4 space-y-1">
            {/* Address shown in full so it can be copied without a mail client. */}
            <li>
              <a
                href={`mailto:${links.email}`}
                className="inline-flex min-h-10 items-center text-white/85 transition-colors hover:text-lilac"
              >
                {links.email}
              </a>
            </li>
            <li>
              <a
                href={links.instagram}
                {...external}
                className="inline-flex min-h-10 items-center text-white/85 transition-colors hover:text-lilac"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={links.linkedin}
                {...external}
                className="inline-flex min-h-10 items-center text-white/85 transition-colors hover:text-lilac"
              >
                LinkedIn
              </a>
            </li>
          </ul>
          <p className="mt-4 text-sm text-white/60">{contact.location}, Seattle</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[90rem] flex-col justify-between gap-2 px-4 py-6 text-xs text-white/55 sm:flex-row sm:px-8 lg:px-12">
          <p>
            &copy; {new Date().getFullYear()} {TEAM_NAME}. All rights reserved.{" "}
            {/* Typographic flourish that is really the link to the lab branch. */}
            <a href={links.lab} {...external} aria-label="Lab" className="no-underline">
              &#9733;
            </a>
          </p>
          <p>A student organization at the {UNIVERSITY}.</p>
        </div>
      </div>
    </footer>
  );
}
