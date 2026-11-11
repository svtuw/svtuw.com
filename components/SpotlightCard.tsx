"use client";

import { useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/photos";

export default function SpotlightCard({
  title,
  description,
  photo,
}: {
  title: string;
  description: string;
  photo: Photo;
}) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-expanded={open}
      className="relative block w-full cursor-pointer text-left aspect-[4/5] overflow-hidden rounded-sm bg-ink"
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className={`object-cover transition-transform duration-500 ${open ? "scale-105" : ""}`}
        style={{ objectPosition: photo.position }}
      />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 px-4 py-4 sm:px-5 sm:py-5">
        <span aria-hidden="true" className={`mb-3 block h-0.5 bg-lilac transition-all duration-300 ${open ? "w-12" : "w-6"}`} />
        <h3 className="display text-2xl sm:text-3xl text-white">
          {title}
        </h3>
        <p
          className={`mt-2 text-sm leading-relaxed text-white/90 overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
            open ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {description}
        </p>
      </div>
    </button>
  );
}
