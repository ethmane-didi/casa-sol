"use client";

import { useRef } from "react";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import type { SiteImage } from "@/lib/images";
import { Media } from "@/components/ui/Media";

type RevealImageProps = {
  image: SiteImage;
  sizes: string;
  /** Outer frame classes — set the aspect ratio / size here. */
  className?: string;
  /** Classes for the image itself (e.g. hover scale via a parent `group`). */
  mediaClassName?: string;
  /** Vertical parallax travel as a percentage of the frame height. */
  parallax?: number;
  /** Direction the mask opens from. */
  from?: "bottom" | "top" | "left" | "right";
  delay?: number;
  preload?: boolean;
  placeholderTone?: "dark" | "stone";
};

const CLIP_FROM = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
} as const;

/**
 * Image-mask reveal: the frame's clip-path opens while the photograph settles
 * from a gentle over-scale. Optional scroll-scrubbed parallax on the inner layer.
 */
export function RevealImage({
  image,
  sizes,
  className,
  mediaClassName,
  parallax = 0,
  from = "bottom",
  delay = 0,
  preload,
  placeholderTone = "stone",
}: RevealImageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const trigger = { trigger: frame.current, start: "top 88%", once: true };

        gsap.fromTo(
          frame.current,
          { clipPath: CLIP_FROM[from], opacity: 1 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.8,
            delay,
            ease: "expo.inOut",
            scrollTrigger: trigger,
          },
        );
        gsap.fromTo(
          inner.current,
          { scale: 1.28 },
          { scale: 1, duration: 2.4, delay, ease: "expo.out", scrollTrigger: trigger },
        );

        if (parallax) {
          const travel = () => ((frame.current?.offsetHeight ?? 0) * parallax) / 100;
          gsap.fromTo(
            inner.current,
            { y: () => -travel() },
            {
              y: () => travel(),
              ease: "none",
              scrollTrigger: {
                trigger: frame.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: frame },
  );

  return (
    <div ref={frame} data-anim className={cn("relative overflow-hidden", className)}>
      <div
        ref={inner}
        className="absolute inset-x-0 will-change-transform"
        style={{ top: `-${parallax}%`, bottom: `-${parallax}%` }}
      >
        <Media
          image={image}
          sizes={sizes}
          preload={preload}
          tone={placeholderTone}
          className={mediaClassName}
        />
      </div>
    </div>
  );
}
