"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Lets content drift up and dissolve as its section scrolls away — the hero's
 * quiet exit, so the next chapter takes over instead of the page simply moving.
 */
export function ScrollFade({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.to(ref.current, {
          yPercent: -18,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current?.closest("section") ?? ref.current,
            start: "top top",
            end: "bottom 15%",
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
