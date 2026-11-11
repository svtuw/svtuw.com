import Image from "next/image";
import type { Photo } from "@/lib/photos";
import { Eyebrow } from "./ui";

/** Opening block for every inner page. Optional wide photo beneath. */
export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  photo,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  photo?: Photo;
}) {
  return (
    <header className="grid-lines border-b border-line bg-paper">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
          <h1 className="display text-[clamp(4rem,12vw,9rem)] leading-[0.82] text-ink">
            {title}
          </h1>
        </div>
        {subtitle && (
          <p className="max-w-xl text-lg leading-relaxed text-ink/70 sm:text-xl lg:col-span-5 lg:pb-3">
            {subtitle}
          </p>
        )}
      </div>
      {photo && (
        <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-8 sm:pb-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-sm sm:aspect-[21/8]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
        </div>
      )}
    </header>
  );
}
