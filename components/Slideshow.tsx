"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "@/lib/gallery";

/** How long each photo holds before the next one fades in. */
const HOLD_MS = 6000;
/** Crossfade length. Reduced motion swaps instantly instead. */
const FADE_MS = 1200;
/** Controls and cursor hide after this long without pointer or key input. */
const IDLE_MS = 2500;

/**
 * Full-screen photo slideshow at /slideshow, meant for a laptop or TV at a
 * booth or event: open it, press F (or the fullscreen button), and leave it.
 *
 * It covers the site chrome with a fixed overlay rather than opting out of the
 * root layout, so the Nav and Footer stay untouched for every other page.
 *
 * Two image layers are kept mounted and the incoming photo fades in over the
 * outgoing one. The next photo's layer gets its src one slide ahead so the fade never
 * starts on a half-loaded file.
 *
 * Keys: ← / → step, Space pauses, F toggles fullscreen, Esc leaves
 * fullscreen (browser default) or, outside fullscreen, returns to /team.
 */
export default function Slideshow({ photos }: { photos: GalleryPhoto[] }) {
  const count = photos.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [idle, setIdle] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (delta: number) => setIndex((i) => (i + delta + count) % count),
    [count]
  );

  // Autoplay. Restarting the timer on every index change means a manual step
  // gives the new photo its full hold rather than whatever was left.
  useEffect(() => {
    if (!playing || count < 2) return;
    const t = setTimeout(() => go(1), HOLD_MS);
    return () => clearTimeout(t);
  }, [playing, index, go, count]);

  const wake = useCallback(() => {
    setIdle(false);
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), IDLE_MS);
  }, []);

  // Start the first idle countdown; `idle` already starts false.
  useEffect(() => {
    idleTimer.current = setTimeout(() => setIdle(true), IDLE_MS);
    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [wake]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      rootRef.current?.requestFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      wake();
      switch (e.key) {
        case "ArrowRight":
          go(1);
          break;
        case "ArrowLeft":
          go(-1);
          break;
        case " ":
          // Let a focused button handle its own Space press.
          if (e.target instanceof HTMLButtonElement) return;
          e.preventDefault();
          setPlaying((p) => !p);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "Escape":
          if (!document.fullscreenElement) window.location.assign("/team");
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, toggleFullscreen, wake]);

  // Hide page scroll under the overlay.
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, []);

  if (count === 0) return null;

  const controlsHidden = idle && playing;

  return (
    <div
      ref={rootRef}
      onPointerMove={wake}
      onPointerDown={wake}
      className={`fixed inset-0 z-[100] bg-night text-cream ${controlsHidden ? "cursor-none" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="2026 season photo slideshow"
    >
      {/* Every photo is mounted so the fade is a pure opacity transition, but
          only the previous, current and next get a src; the rest cost nothing. */}
      {photos.map((photo, i) => {
        const current = i === index;
        const previous = i === (index - 1 + count) % count;
        const next = i === (index + 1) % count;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={photo.full}
            src={current || previous || next ? photo.full : undefined}
            alt={current ? photo.alt : ""}
            aria-hidden={!current}
            className="absolute inset-0 h-full w-full object-contain transition-opacity ease-in-out motion-reduce:transition-none"
            style={{ opacity: current ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}
          />
        );
      })}

      {/* Large invisible click zones: left half back, right half forward. */}
      <button
        type="button"
        aria-label="Previous photo"
        onClick={() => go(-1)}
        className="absolute inset-y-0 left-0 w-1/3 focus-visible:outline-none"
        tabIndex={-1}
      />
      <button
        type="button"
        aria-label="Next photo"
        onClick={() => go(1)}
        className="absolute inset-y-0 right-0 w-1/3 focus-visible:outline-none"
        tabIndex={-1}
      />

      {/* Controls bar. */}
      <div
        className={`absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-night/80 to-transparent px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-16 transition-opacity duration-500 sm:px-8 ${
          controlsHidden ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <Link
          href="/team"
          className="ui-caps inline-flex min-h-11 items-center text-[0.8125rem] text-cream/80 hover:text-cream"
        >
          Exit
        </Link>

        <div className="flex items-center gap-1">
          <ControlButton label="Previous photo" onClick={() => go(-1)}>
            <path d="M15 5l-7 7 7 7" />
          </ControlButton>
          <ControlButton
            label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <path d="M9 5v14M15 5v14" /> : <path d="M7 4.5l12 7.5-12 7.5z" />}
          </ControlButton>
          <ControlButton label="Next photo" onClick={() => go(1)}>
            <path d="M9 5l7 7-7 7" />
          </ControlButton>
        </div>

        <div className="flex items-center gap-4">
          <span className="label tabular-nums text-cream/70" aria-live="polite">
            {index + 1} / {count}
          </span>
          <ControlButton
            label={fullscreen ? "Exit full screen" : "Full screen"}
            onClick={toggleFullscreen}
          >
            {fullscreen ? (
              <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
            ) : (
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            )}
          </ControlButton>
        </div>
      </div>
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-12 w-12 place-items-center text-cream/80 transition-colors hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </button>
  );
}
