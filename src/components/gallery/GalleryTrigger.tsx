"use client";

import { useState } from "react";

import type { PhotoImage } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Lightbox } from "./Lightbox";

/** A quiet text button that opens a set of photographs in the lightbox. */
export function GalleryTrigger({
  images,
  children,
  tone = "dark",
  className,
}: {
  images: PhotoImage[];
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
        className={cn(
          "group relative inline-flex items-center gap-2.5 py-1.5 text-ui font-medium tracking-[0.01em]",
          tone === "light" ? "text-ivory" : "text-charcoal",
          className,
        )}
      >
        <span className="relative">
          {children}
          <span className="sr-only"> ({images.length} photographs)</span>
          <span aria-hidden className={cn("absolute -bottom-0.5 left-0 h-px w-full", tone === "light" ? "bg-ivory/50" : "bg-charcoal/40")} />
          <span
            aria-hidden
            className={cn(
              "absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-silk group-hover:scale-x-100 group-focus-visible:scale-x-100",
              tone === "light" ? "bg-ivory" : "bg-terracotta",
            )}
          />
        </span>
        <span aria-hidden className="eyebrow tabular-nums opacity-80">
          {String(images.length).padStart(2, "0")}
        </span>
      </button>
      <Lightbox images={images} index={index} open={open} onClose={() => setOpen(false)} onIndexChange={setIndex} />
    </>
  );
}
