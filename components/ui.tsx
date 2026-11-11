import Link from "next/link";
import { external } from "@/lib/site";

/** Right arrow used on every call to action. Decorative. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

type Tone = "light" | "dark";

/**
 * Small mono label above a heading. `tone` is the ground it sits on: purple on
 * light grounds, lilac (the lightened purple) on the charcoal bands.
 */
export function Eyebrow({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p
      className={`eyebrow flex items-center gap-3 ${
        tone === "dark" ? "text-lilac" : "text-purple"
      } ${className}`}
    >
      <span className="ray" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Eyebrow + display heading + optional lede, the opening of most sections. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  tone = "light",
  align = "left",
  as: H = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <Eyebrow tone={tone} className={`mb-4 ${center ? "justify-center" : ""}`}>
          {eyebrow}
        </Eyebrow>
      )}
      <H
        className={`display text-4xl sm:text-5xl lg:text-6xl text-balance ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </H>
      {lede && (
        <p
          className={`mt-5 text-lg leading-relaxed text-pretty ${
            tone === "dark" ? "text-white/70" : "text-ink/65"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}

type Variant = "primary" | "secondary" | "on-dark" | "ghost-dark";

const VARIANTS: Record<Variant, string> = {
  // Purple fill: the one main action in a section.
  primary: "bg-purple text-white hover:bg-husky",
  // Neutral outline beside a primary, on light grounds.
  secondary: "border border-ink/20 text-ink hover:border-purple hover:text-purple",
  // Main action on a charcoal band: white fill, purple text.
  "on-dark": "bg-white text-purple hover:bg-lilac hover:text-husky",
  // Outline on a charcoal band.
  "ghost-dark": "border border-white/30 text-white hover:border-lilac hover:text-lilac",
};

/**
 * Every button-styled link on the site. External hrefs (http/mailto) open
 * correctly without the caller having to remember `external`.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3 font-display text-lg font-semibold uppercase tracking-wide rounded-sm transition-colors duration-200 cursor-pointer ${VARIANTS[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href.startsWith("http")) {
    return (
      <a href={href} {...external} className={cls}>
        {inner}
      </a>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Large number + mono label. Used in stat bands and spec grids. */
export function Stat({
  value,
  label,
  tone = "dark",
  size = "lg",
}: {
  value: string;
  label: string;
  tone?: Tone;
  size?: "md" | "lg";
}) {
  return (
    <div>
      <div
        className={`display tabular-nums ${
          size === "lg" ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"
        } ${tone === "dark" ? "text-white" : "text-purple"}`}
      >
        {value}
      </div>
      <div
        className={`eyebrow mt-2 ${tone === "dark" ? "text-white/60" : "text-ink/65"}`}
      >
        {label}
      </div>
    </div>
  );
}
