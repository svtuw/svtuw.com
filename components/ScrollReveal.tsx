"use client";

import { useEffect, useRef } from "react";

type Direction = "up" | "left" | "right" | "none";

const OFFSET: Record<Exclude<Direction, "none">, string> = {
  up: "translate3d(0, 14px, 0)",
  left: "translate3d(-14px, 0, 0)",
  right: "translate3d(14px, 0, 0)",
};

/**
 * Eases content a short distance into place the first time it scrolls into view.
 *
 * Plays once and never reverses. There is no fade: content is fully visible
 * from the first frame and only moves 14px, so a fast scroll never lands on
 * blank space. Under prefers-reduced-motion nothing moves. Server markup has no
 * offset, so no-JS readers see everything in its final place.
 *
 * Plain IntersectionObserver plus a CSS transition: the effect is one short
 * transform, which does not need an animation library on every page.
 */
export default function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || direction === "none") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Offset now, so the element is already in its start position when it
    // enters view and the motion reads as a settle rather than a jump.
    el.style.transform = OFFSET[direction];

    const clear = () => {
      el.style.transition = "";
      el.style.transform = "";
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        el.style.transition = `transform 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`;
        el.style.transform = "";
        el.addEventListener("transitionend", clear, { once: true });
      },
      // Matches the old trigger point: once the top passes 88% of the viewport.
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      el.removeEventListener("transitionend", clear);
      clear();
    };
  }, [direction, delay]);

  const Comp = Tag as React.ElementType;
  return (
    <Comp ref={ref} className={className}>
      {children}
    </Comp>
  );
}
