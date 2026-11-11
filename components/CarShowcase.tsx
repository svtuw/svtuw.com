import Image from "next/image";
import type { Photo } from "@/lib/photos";

export default function CarShowcase({
  photo,
  name,
  priority,
}: {
  /** Omit when no photo of this car exists yet — a placeholder renders instead
   *  of borrowing a shot of the other car, which would mislabel it. */
  photo?: Photo;
  name: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-[3/2] overflow-hidden bg-carbon">
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover"
          style={{ objectPosition: photo.position }}
          priority={priority}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center px-6">
          <p className="border border-dashed border-white/30 px-4 py-3 text-center text-sm text-white/65">
            [{name} photo to come]
          </p>
        </div>
      )}
    </div>
  );
}
