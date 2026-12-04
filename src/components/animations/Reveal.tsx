"use client";

import { useRef, type ElementType, type ReactNode } from "react";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

type RevealProps = {
  as?: "div" | "p" | "span" | "ul" | "ol" | "li" | "figure" | "figcaption" | "nav" | "header" | "footer";
  children: ReactNode;
  className?: string;
  trigger?: "load" | "scroll";
  delay?: number;
  /** When set, direct children reveal one after another with this stagger. */
  stagger?: number;
  y?: number;
  duration?: number;
  start?: string;
};

/** Soft fade-and-rise reveal for supporting copy, captions and UI. */
export function Reveal({
  as = "div",
  children,
  className,
  trigger = "scroll",
  delay = 0,
  stagger,
  y = 28,
  duration = 1.4,
  start = "top 88%",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;
  const staggered = typeof stagger === "number";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          staggered ? Array.from(el.children) : el,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            stagger: staggered ? stagger : 0,
            ease: "expo.out",
            scrollTrigger:
              trigger === "scroll" ? { trigger: el, start, once: true } : undefined,
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag
      ref={ref}
      className={className}
      data-anim={staggered ? undefined : ""}
      data-anim-children={staggered ? "" : undefined}
    >
      {children}
    </Tag>
  );
}
