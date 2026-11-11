"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SunIcon from "./SunIcon";
import { APPLY_PATH, NAV_LINKS, TEAM_NAME, external, links } from "@/lib/site";


/**
 * Sticky light bar. Sticky rather than fixed, so it takes its own space and no
 * page has to pad its top to clear it. A hairline appears once the page scrolls.
 */
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the menu on navigation, during render rather than in an effect.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/90 backdrop-blur-md border-b transition-colors duration-300 ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${TEAM_NAME} home`}>
          <Image
            src="/main-logo-black.png"
            alt=""
            width={160}
            height={44}
            className="h-7 w-auto sm:h-8"
            priority
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const current = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`relative px-3.5 py-2 font-display text-lg font-semibold uppercase tracking-wide transition-colors ${
                  current ? "text-purple" : "text-ink/70 hover:text-ink"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3.5 bottom-1 h-0.5 bg-purple transition-transform duration-200 origin-left ${
                    current ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={links.donate}
            {...external}
            className="hidden sm:inline-flex min-h-10 items-center rounded-sm border border-ink/20 px-4 font-display text-base font-semibold uppercase tracking-wide text-ink transition-colors hover:border-purple hover:text-purple"
          >
            Donate
          </a>
          <Link
            href={APPLY_PATH}
            className="inline-flex min-h-10 items-center rounded-sm bg-purple px-4 font-display text-base font-semibold uppercase tracking-wide text-white transition-colors hover:bg-husky"
          >
            Join the Team
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden grid h-11 w-11 place-items-center -mr-2 text-ink cursor-pointer"
          >
            <SunIcon open={open} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="lg:hidden border-t border-line bg-paper px-4 pb-8 pt-2"
      >
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => {
            const current = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-14 items-center justify-between border-b border-line display text-4xl ${
                    current ? "text-purple" : "text-ink"
                  }`}
                >
                  {link.label}
                  {current && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-purple" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <a
          href={links.donate}
          {...external}
          className="mt-6 flex min-h-12 items-center justify-center rounded-sm border border-ink/20 font-display text-lg font-semibold uppercase tracking-wide text-ink sm:hidden"
        >
          Donate
        </a>
      </nav>
    </header>
  );
}
