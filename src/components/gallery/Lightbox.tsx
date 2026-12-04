"use client";

import Image from "next/image";
import { useId, useRef, type KeyboardEvent, type PointerEvent } from "react";

import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { PhotoImage } from "@/lib/images";
import { CloseButton, Modal } from "@/components/ui/Modal";

type LightboxProps = {
  images: PhotoImage[];
  index: number;
  open: boolean;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

const pad = (n: number) => String(n).padStart(2, "0");
const SWIPE_THRESHOLD = 50;

/**
 * Fullscreen photo viewer: arrow keys, Home/End, swipe gestures, Escape to
 * close (native dialog), and focus returns to the opener on close.
 */
export function Lightbox({ images, index, open, onClose, onIndexChange }: LightboxProps) {
  const titleId = useId();
  const stage = useRef<HTMLDivElement>(null);
  const direction = useRef(1);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const count = images.length;
  const current = images[index];

  const go = (delta: number) => {
    direction.current = delta >= 0 ? 1 : -1;
    onIndexChange((index + delta + count) % count);
  };

  useGSAP(
    () => {
      if (!open) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-slide]",
          { opacity: 0, x: direction.current * 56, scale: 1.015 },
          { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "expo.out" },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [index, open], scope: stage },
  );

  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => go(1),
      ArrowLeft: () => go(-1),
      Home: () => onIndexChange(0),
      End: () => onIndexChange(count - 1),
    };
    const action = keys[event.key];
    if (action && count > 1) {
      event.preventDefault();
      action();
    }
  };

  const onPointerDown = (event: PointerEvent) => {
    pointer.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: PointerEvent) => {
    const start = pointer.current;
    pointer.current = null;
    if (!start || count < 2) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  if (!current) return null;

  return (
    <Modal open={open} onClose={onClose} variant="full" labelledBy={titleId}>
      <div className="on-dark flex h-full flex-col" onKeyDown={onKeyDown}>
        <div className="container-x flex h-20 shrink-0 items-center justify-between">
          <h2 id={titleId} className="eyebrow text-ivory">
            <span className="sr-only">Photo gallery — image </span>
            <span className="tabular-nums">{pad(index + 1)}</span>
            <span aria-hidden className="mx-2 text-ivory/70">/</span>
            <span className="sr-only"> of </span>
            <span className="tabular-nums text-ivory/80">{pad(count)}</span>
          </h2>
          <CloseButton onClick={onClose} tone="light" />
        </div>

        <div
          ref={stage}
          className="relative flex-1 touch-pan-y select-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (pointer.current = null)}
          onDragStart={(e) => e.preventDefault()}
        >
          <figure key={index} data-slide className="absolute inset-0 mx-[var(--gutter)] md:mx-28">
            {/* Mounted only while open, so a closed lightbox never downloads full-size photos. */}
            {open ? (
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(min-width: 768px) calc(100vw - 14rem), 92vw"
                placeholder="blur"
                loading="eager"
                draggable={false}
                className="pointer-events-none object-contain"
              />
            ) : null}
          </figure>

          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="group absolute top-1/2 left-2 hidden size-14 -translate-y-1/2 items-center justify-center border border-ivory/30 text-ivory transition-colors duration-500 hover:border-ivory hover:bg-ivory hover:text-charcoal md:left-8 md:flex"
              >
                <span aria-hidden className="transition-transform duration-500 group-hover:-translate-x-1">←</span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="group absolute top-1/2 right-2 hidden size-14 -translate-y-1/2 items-center justify-center border border-ivory/30 text-ivory transition-colors duration-500 hover:border-ivory hover:bg-ivory hover:text-charcoal md:right-8 md:flex"
              >
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </button>
            </>
          ) : null}
        </div>

        <div className="container-x flex shrink-0 items-center justify-between gap-6 py-6">
          <p className="text-small text-ivory/90" aria-live="polite">
            {current.caption ?? current.alt}
          </p>
          {count > 1 ? (
            <div className="flex gap-2 md:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="flex size-11 items-center justify-center border border-ivory/30">
                <span aria-hidden>←</span>
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="flex size-11 items-center justify-center border border-ivory/30">
                <span aria-hidden>→</span>
              </button>
            </div>
          ) : null}
          <p className="eyebrow hidden text-ivory/70 md:block">← → to browse · Esc to close</p>
        </div>
      </div>
    </Modal>
  );
}
