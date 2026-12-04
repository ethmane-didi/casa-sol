"use client";

import { useRef } from "react";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { SiteImage } from "@/lib/images";
import { Media } from "@/components/ui/Media";

/** Hero photograph: a slow settle on load, then a gentle drift as you scroll away. */
export function HeroBackdrop({
  image,
  overlay = true,
  sizes = "100vw",
  imageClassName,
}: {
  image: SiteImage;
  overlay?: boolean;
  sizes?: string;
  /** Crop control for the photograph, e.g. an object-position utility. */
  imageClassName?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(inner.current, { scale: 1.16 }, { scale: 1, duration: 3.2, ease: "power2.out" });
        gsap.to(inner.current, {
          yPercent: 16,
          ease: "none",
          scrollTrigger: { trigger: frame.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className="absolute inset-0 overflow-hidden">
      <div ref={inner} className="absolute inset-0 will-change-transform">
        <Media
          image={image}
          sizes={sizes}
          preload
          tone="dark"
          className={imageClassName}
          labelClassName="bottom-auto top-[calc(var(--nav-height)+0.75rem)] right-[var(--gutter)]"
        />
      </div>
      {/* Even, cinematic wash for text legibility over photography. */}
      {overlay ? <div aria-hidden className="absolute inset-0 bg-charcoal/30" /> : null}
    </div>
  );
}
