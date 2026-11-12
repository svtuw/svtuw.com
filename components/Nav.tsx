"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { APPLY_PATH, NAV_LINKS, TEAM_NAME, external, links } from "@/lib/site";

/**
 * Fixed bar over every page's night header. Transparent while the header
 * photograph is behind it, solid night once the page scrolls, so it never sits
 * on a white section without a ground of its own. Every page opens on a night
 * header (PageHeader or the home Hero), which pads itself to clear this bar.
 */
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the menu on navigation, during render rather than in an effect.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      // Focus may be on a link inside the sheet that is about to be hidden.
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // The open sheet covers the page, so the page behind it leaves the tab
    // order and the accessibility tree until the sheet closes.
    const behind = document.querySelectorAll<HTMLElement>("body > main, body > footer");
    behind.forEach((el) => (el.inert = true));
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`on-night fixed inset-x-0 top-0 z-50 text-white transition-[background-color,border-color] duration-300 ${
        solid
          ? "border-b border-white/10 bg-night/95 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-night/90 via-night/60 to-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-4 sm:h-20 sm:px-8 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${TEAM_NAME} home`}>
          <Image
            src="/Main-logo-white.png"
            alt=""
            width={180}
            height={50}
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
                className={`ui-caps relative px-4 py-3 text-[0.8125rem] transition-colors ${
                  current ? "text-white" : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-4 bottom-1.5 h-0.5 bg-lilac transition-transform duration-300 origin-left ${
                    current ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={APPLY_PATH}
            className="ui-caps hidden min-h-11 items-center px-4 text-[0.8125rem] text-white/85 transition-colors hover:text-white xl:inline-flex"
          >
            Join the team
          </Link>
          <a
            href={links.donate}
            {...external}
            className="ui-caps hidden min-h-11 items-center border border-white/40 px-4 text-[0.8125rem] text-white transition-colors hover:border-white hover:bg-white hover:text-ink sm:inline-flex"
          >
            Donate
          </a>
          <Link
            href="/sponsors"
            className="ui-caps inline-flex min-h-11 items-center bg-purple px-4 text-[0.8125rem] text-white transition-colors hover:bg-husky"
          >
            Sponsor us
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden -mr-2 grid h-11 w-11 cursor-pointer place-items-center text-white"
          >
            {/* Standard three-bar menu icon; the outer bars rotate into an X when open. */}
            <span aria-hidden="true" className="relative block h-4 w-6">
              <span
                className={`absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300 ease-out ${
                  open ? "top-[7px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-6 bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300 ease-out ${
                  open ? "top-[7px] -rotate-45" : "top-[14px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="lg:hidden h-[calc(100svh-4rem)] overflow-y-auto sm:h-[calc(100svh-5rem)] border-t border-white/10 bg-night px-4 pb-10 pt-4 sm:px-8"
      >
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => {
            const current = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`display flex min-h-16 items-center justify-between border-b border-white/10 text-4xl ${
                    current ? "text-lilac" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 grid gap-3">
          <Link
            href={APPLY_PATH}
            className="ui-caps flex min-h-12 items-center justify-center border border-white/40 text-[0.8125rem] text-white"
          >
            Join the team
          </Link>
          <a
            href={links.donate}
            {...external}
            className="ui-caps flex min-h-12 items-center justify-center border border-white/40 text-[0.8125rem] text-white"
          >
            Donate
          </a>
        </div>
      </nav>
    </header>
  );
}
