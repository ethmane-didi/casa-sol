"use client";

import { useRef } from "react";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** A hairline sun that slowly sets as its section scrolls past. Decorative. */
export function SunMotif({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current,
          { yPercent: -18 },
          {
            yPercent: 22,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current?.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute aspect-square rounded-full border border-ivory/20", className)}
    >
      <div className="absolute inset-[12%] rounded-full border border-ivory/10" />
    </div>
  );
}
