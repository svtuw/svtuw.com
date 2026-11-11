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
      strokeLinecap="square"
    >
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" />
    </svg>
  );
}

type Tone = "light" | "dark";

/** Display heading + optional lede, the opening of most sections. */
export function SectionHeading({
  title,
  lede,
  tone = "light",
  align = "left",
  as: H = "h2",
  size = "lg",
  className = "",
}: {
  title: React.ReactNode;
  lede?: React.ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-4xl ${className}`}>
      <H
        className={`display text-balance ${
          size === "lg"
            ? "text-[clamp(2.25rem,5vw,4.25rem)]"
            : "text-[clamp(1.75rem,3.4vw,2.75rem)]"
        } ${tone === "dark" ? "text-white" : "text-ink"}`}
      >
        {title}
      </H>
      {lede && (
        <p
          className={`mt-6 max-w-[62ch] text-lg leading-relaxed text-pretty ${
            center ? "mx-auto" : ""
          } ${tone === "dark" ? "text-white/72" : "text-ink/70"}`}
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
  // Outline beside a primary, on white.
  secondary: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white",
  // Solid white on night grounds.
  "on-dark": "bg-white text-ink hover:bg-lilac",
  // Outline on night grounds and over photography.
  "ghost-dark": "border border-white/45 text-white hover:border-white hover:bg-white hover:text-ink",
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
  const cls = `ui-caps group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-[0.8125rem] transition-colors duration-200 ${VARIANTS[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <Arrow className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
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

/** Text link with an arrow, for secondary actions inside prose sections. */
export function ArrowLink({
  href,
  children,
  tone = "light",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const cls = `ui-caps group inline-flex min-h-11 w-fit self-start items-center gap-3 text-[0.9375rem] ${
    tone === "dark" ? "text-lilac hover:text-white" : "text-purple hover:text-husky"
  } transition-colors ${className}`;
  const inner = (
    <>
      <span className="border-b border-current pb-1">{children}</span>
      <Arrow className="transition-transform duration-300 ease-out group-hover:translate-x-1" />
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

/** Max-width page container with the site gutter. */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[90rem] px-4 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}
