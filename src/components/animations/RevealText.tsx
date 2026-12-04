"use client";

import { Fragment, useRef, type ElementType, type ReactNode } from "react";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type RevealTextProps = {
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  /** Each entry is rendered on its own masked line. */
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  /** "load" plays on mount (above the fold); "scroll" waits for the viewport. */
  trigger?: "load" | "scroll";
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  id?: string;
};

/**
 * Masked, staggered line reveal. Lines are authored explicitly rather than
 * measured, so the server markup is final, there is no re-splitting on resize
 * and screen readers receive the heading as one continuous string.
 */
export function RevealText({
  as = "h2",
  lines,
  className,
  lineClassName,
  trigger = "scroll",
  delay = 0,
  stagger = 0.12,
  duration = 1.6,
  start = "top 85%",
  id,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = gsap.utils.toArray<HTMLElement>("[data-line]", ref.current);
        gsap.fromTo(
          targets,
          { yPercent: 118, rotate: 2.5, opacity: 1 },
          {
            yPercent: 0,
            rotate: 0,
            duration,
            delay,
            stagger,
            ease: "expo.out",
            scrollTrigger:
              trigger === "scroll"
                ? { trigger: ref.current, start, once: true }
                : undefined,
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          <span className="line-mask">
            <span
              data-anim
              data-line
              className={cn("block origin-[0%_100%] will-change-transform", lineClassName)}
            >
              {line}
            </span>
          </span>
          {i < lines.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
