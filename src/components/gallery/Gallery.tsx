"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { PhotoImage } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Lightbox } from "./Lightbox";

/** Editorial rhythm: rows of 7/5 then 5/7 columns on desktop. */
const desktopSpan = [
  "md:col-span-7 md:aspect-[3/2]",
  "md:col-span-5 md:aspect-auto md:min-h-[14rem]",
  "md:col-span-5 md:aspect-auto md:min-h-[14rem]",
  "md:col-span-7 md:aspect-[3/2]",
];

/** Asymmetric, accessible photo grid that opens a fullscreen lightbox. */
export function Gallery({ images, className }: { images: PhotoImage[]; className?: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-tile]", list.current).forEach((tile, i) => {
          gsap.fromTo(
            tile,
            { clipPath: "inset(100% 0% 0% 0%)", opacity: 1 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.6,
              delay: (i % 2) * 0.12,
              ease: "expo.inOut",
              scrollTrigger: { trigger: tile, start: "top 90%", once: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: list },
  );

  return (
    <>
      <ul ref={list} className={cn("grid grid-cols-2 gap-[var(--col-gap)] md:grid-cols-12", className)}>
        {images.map((image, i) => (
          <li
            key={`${image.src.src}-${i}`}
            data-tile
            data-anim
            className={cn(
              "relative",
              i % 3 === 0 ? "col-span-2 aspect-[3/2]" : "aspect-square",
              desktopSpan[i % 4],
            )}
          >
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
              aria-label={`Open image ${i + 1} of ${images.length}: ${image.caption ?? image.alt}`}
              className="group absolute inset-0 block overflow-hidden"
            >
              <Image
                src={image.src}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover transition-transform duration-[1600ms] ease-silk group-hover:scale-[1.05]"
              />
              <span
                aria-hidden
                className="eyebrow absolute bottom-4 left-4 translate-y-2 text-ivory opacity-0 transition-[opacity,translate] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                View · {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        images={images}
        index={index}
        open={open}
        onClose={() => setOpen(false)}
        onIndexChange={setIndex}
      />
    </>
  );
}
