import Image from "next/image";
import { blurProps } from "@/lib/blur";
import type { Photo } from "@/lib/photos";

/**
 * Opening block for every inner page: a night header, full-bleed photograph
 * behind it when there is one, title set low and left. Pads itself to clear
 * the fixed nav.
 */
export default function PageHeader({
  title,
  subtitle,
  photo,
  children,
}: {
  title: string;
  subtitle?: string;
  photo?: Photo;
  /** Optional actions under the subtitle. */
  children?: React.ReactNode;
}) {
  return (
    <header
      className={`on-night relative isolate overflow-hidden bg-night text-white ${
        photo ? "min-h-[min(78svh,780px)]" : ""
      } flex items-end`}
    >
      {photo && (
        <>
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
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_11_14/0.9)_0%,rgb(11_11_14/0.68)_30%,rgb(11_11_14/0)_60%)]"
          />
        </>
      )}
      <div className="mx-auto w-full max-w-[90rem] px-4 pb-14 pt-36 sm:px-8 sm:pb-20 sm:pt-44 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="rise-in display text-[clamp(3rem,7vw,6.75rem)] leading-[0.86] text-balance lg:col-span-7">
            {title}
          </h1>
          {(subtitle || children) && (
            <div className="rise-in lg:col-span-5 lg:pb-2 [animation-delay:120ms]">
              {subtitle && (
                <p className="max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl text-pretty">
                  {subtitle}
                </p>
              )}
              {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
