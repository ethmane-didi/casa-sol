"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";

import type { Amenity } from "@/lib/amenities";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { BookingTrigger } from "@/components/booking/BookingTrigger";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { CloseButton, Modal } from "@/components/ui/Modal";

/** Title with its final word set in italic, e.g. "Rooftop *Bar*". */
function AmenityTitle({ title }: { title: string }) {
  const i = title.lastIndexOf(" ");
  return (
    <>
      {title.slice(0, i)} <em className="italic">{title.slice(i + 1)}</em>
    </>
  );
}

/** Arch-topped photograph framed by two concentric hairline arches. */
function Arch({ amenity, sizes }: { amenity: Amenity; sizes: string }) {
  return (
    <div className="relative px-2.5 pt-2.5">
      <span
        aria-hidden
        data-arch-line
        className="absolute inset-0 rounded-t-full border border-ivory/25 transition-[inset,border-color] duration-700 ease-silk group-hover:-inset-1.5 group-hover:border-ivory/50"
      />
      <span
        aria-hidden
        data-arch-line
        className="absolute -inset-2.5 rounded-t-full border border-ivory/12 opacity-0 transition-[opacity,inset] duration-700 ease-silk group-hover:-inset-4 group-hover:opacity-100"
      />
      <div data-arch className="relative aspect-[3/4] overflow-hidden rounded-t-full">
        <Media
          image={amenity.image}
          sizes={sizes}
          tone="dark"
          labelClassName="!left-3 !right-3 bottom-3 !max-w-none !text-center"
          className="transition-transform duration-[1600ms] ease-silk group-hover:scale-[1.06]"
        />
      </div>
    </div>
  );
}

function ItemBody({ amenity, index }: { amenity: Amenity; index: number }) {
  const label = amenity.action.type === "link" ? amenity.action.label : "Discover";
  return (
    <div className="mt-6 text-center">
      <span aria-hidden className="mx-auto block h-6 w-px bg-ivory/25" />
      <p className="eyebrow mt-3 text-ivory/70 tabular-nums">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="mt-2 font-display text-[1.625rem] leading-[1.1] md:text-[1.75rem]">
        <AmenityTitle title={amenity.title} />
      </h3>
      <p className="mx-auto mt-3 max-w-[18rem] text-small text-ivory/75">{amenity.description}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-ui font-medium">
        <span className="border-b border-ivory/50 pb-0.5 transition-colors duration-500 group-hover:border-ivory">
          {label}
        </span>
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
          →
        </span>
      </span>
    </div>
  );
}

const SIZES = "(min-width: 1280px) 15vw, (min-width: 768px) 30vw, 46vw";

export function AmenitiesGrid({ amenities }: { amenities: Amenity[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<Amenity | null>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-amenity]", list.current);
        const tl = gsap.timeline({ scrollTrigger: { trigger: list.current, start: "top 82%", once: true } });
        tl.fromTo(items, { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.1, ease: "expo.out" })
          .fromTo(
            items.map((el) => el.querySelector("[data-arch]")),
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, stagger: 0.1, ease: "expo.inOut" },
            0,
          )
          .fromTo(
            items.map((el) => el.querySelector("[data-arch-line]")),
            { scale: 0.92, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.6, stagger: 0.1, ease: "expo.out" },
            0.35,
          );
      });
      return () => mm.revert();
    },
    { scope: list },
  );

  const detail = active?.action.type === "detail" ? active.action : null;

  return (
    <>
      <ul
        ref={list}
        className="grid grid-cols-2 gap-x-[var(--col-gap)] gap-y-12 md:grid-cols-3 md:gap-y-16 xl:grid-cols-6"
      >
        {amenities.map((amenity, i) => (
          <li key={amenity.id} data-amenity data-anim className={cn(i % 2 === 1 && "xl:mt-16")}>
            {amenity.action.type === "link" ? (
              <Link href={amenity.action.href} className="group block text-ivory">
                <Arch amenity={amenity} sizes={SIZES} />
                <ItemBody amenity={amenity} index={i} />
              </Link>
            ) : (
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setActive(amenity);
                  setOpen(true);
                }}
                className="group block w-full text-ivory"
              >
                <Arch amenity={amenity} sizes={SIZES} />
                <ItemBody amenity={amenity} index={i} />
              </button>
            )}
          </li>
        ))}
      </ul>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy={titleId} variant="center">
        {active && detail ? (
          <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div className="bg-linen p-6 md:p-10">
              <div className="relative mx-auto aspect-[3/4] max-w-[17rem] overflow-hidden rounded-t-full md:max-w-none">
                <Media image={active.image} sizes="(min-width: 768px) 24rem, 70vw" labelClassName="!left-3 !right-3 !max-w-none !text-center" />
              </div>
            </div>
            <div className="flex flex-col p-6 md:p-10">
              <div className="flex justify-end">
                <CloseButton onClick={() => setOpen(false)} />
              </div>
              <p className="eyebrow mt-2 text-charcoal/75">At Casa Sol</p>
              <h2 id={titleId} className="mt-3 font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.02]">
                <AmenityTitle title={active.title} />
              </h2>
              <p className="mt-5 text-charcoal/85">{active.description}</p>
              <p className="eyebrow mt-6 text-charcoal/80">{detail.hours}</p>
              <ul className="mt-6 divide-y divide-charcoal/12 border-y border-charcoal/12 text-small">
                {detail.highlights.map((h) => (
                  <li key={h} className="py-3">
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                {detail.cta.kind === "booking" ? (
                  <BookingTrigger onOpen={() => setOpen(false)}>{detail.cta.label}</BookingTrigger>
                ) : (
                  <Button href={detail.cta.href} onClick={() => setOpen(false)}>
                    {detail.cta.label}
                  </Button>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
