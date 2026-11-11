import Image from "next/image";
import type { Photo } from "@/lib/photos";

export default function CarShowcase({
  photo,
  name,
  number,
  tagline,
  priority,
}: {
  /** Omit when no photo of this car exists yet — a placeholder renders instead
   *  of borrowing a shot of the other car, which would mislabel it. */
  photo?: Photo;
  name: string;
  number?: string;
  tagline?: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-mist">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 900px, 100vw"
            className="object-cover"
            style={{ objectPosition: photo.position }}
            priority={priority}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center px-6">
            <p className="border border-dashed border-ink/30 px-4 py-3 text-center text-sm text-ink/65">
              [{name} photo to come]
            </p>
          </div>
        )}
        {number && (
          <span className="display absolute left-4 top-4 rounded-sm bg-white/95 px-3 py-1 text-2xl text-ink">
            #{number}
          </span>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="display text-4xl text-ink sm:text-5xl">{name}</span>
        {tagline && <span className="eyebrow text-ink/65">{tagline}</span>}
      </figcaption>
    </figure>
  );
}
