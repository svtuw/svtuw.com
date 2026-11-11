"use client";

import { useEffect, useRef } from "react";

/**
 * A verified figure that counts up once, the first time it enters view.
 *
 * The server renders the final value, so no-JS readers, crawlers and reduced-
 * motion visitors only ever see the real number. Only the digits animate; any
 * prefix or suffix ("#", "th", "~", " kWh") holds still, and the decimal places
 * and thousands separator of the source string are preserved throughout.
 */
export default function CountUp({
  value,
  className,
  duration = 1600,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Clock times ("58:41:43", "3:44") and ordinals ("4th") are not
    // quantities; counting through them shows nonsense like "3th".
    if (value.includes(":") || /\d(st|nd|rd|th)\b/i.test(value)) return;
    const match = value.match(/^(\D*)([\d,]*\.?\d+)(.*)$/);
    if (!match) return;
    const [, prefix, digits, suffix] = match;
    const target = parseFloat(digits.replace(/,/g, ""));
    if (!Number.isFinite(target) || target < 2) return;
    const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
    const grouped = digits.includes(",");
    const fmt = (n: number) =>
      prefix +
      n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: grouped,
      }) +
      suffix;

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        // Exponential ease-out: fast off the line, long settle into the figure.
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        el.textContent = fmt(target * eased);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
