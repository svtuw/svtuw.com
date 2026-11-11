"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Direction = "up" | "left" | "right" | "none";

/**
 * Eases content a short distance into place the first time it scrolls into view.
 *
 * Plays once and never reverses: the previous version reversed on scroll-up,
 * which left sections at opacity 0 whenever someone jumped back up the page.
 * Under prefers-reduced-motion nothing animates and content renders in its
 * final state. Server markup is fully visible, so no-JS readers see everything.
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
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // No fade: content is fully visible from the first frame and only eases a
    // short distance into place, so a fast scroll never lands on blank space.
    const from: gsap.TweenVars = {};
    if (direction === "up") from.y = 14;
    if (direction === "left") from.x = -14;
    if (direction === "right") from.x = 14;
    if (direction === "none") return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        ...from,
        duration: 0.7,
        delay,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, ref);

    return () => ctx.revert();
  }, [direction, delay]);

  const Comp = Tag as React.ElementType;
  return (
    <Comp ref={ref} className={className}>
      {children}
    </Comp>
  );
}
