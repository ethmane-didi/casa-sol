"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { gsap, REDUCED_MOTION } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

type Variant = "panel" | "center" | "full";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** id of the element that names the dialog. */
  labelledBy?: string;
  label?: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

const panelClasses: Record<Variant, string> = {
  panel:
    "relative ml-auto flex h-full w-full max-w-[76rem] flex-col overflow-hidden bg-ivory text-charcoal",
  center:
    "relative m-auto max-h-[92dvh] w-[min(94vw,60rem)] overflow-y-auto overscroll-contain bg-ivory text-charcoal",
  full: "relative h-full w-full bg-charcoal text-ivory",
};

const enterFrom: Record<Variant, gsap.TweenVars> = {
  panel: { xPercent: 100 },
  center: { opacity: 0, y: 40 },
  full: { opacity: 0 },
};
const enterTo: Record<Variant, gsap.TweenVars> = {
  panel: { xPercent: 0 },
  center: { opacity: 1, y: 0 },
  full: { opacity: 1 },
};

/**
 * Accessible modal built on the native <dialog>: top-layer rendering, inert
 * background, focus containment and focus return come from the platform.
 * Escape and backdrop clicks route through `onClose` so the exit animation
 * always plays. Smooth scrolling pauses while open.
 */
export function Modal({
  open,
  onClose,
  labelledBy,
  label,
  variant = "panel",
  className,
  children,
}: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const locked = useRef(false);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Escape → animated close instead of the instant native one.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onCancel = (event: Event) => {
      event.preventDefault();
      onCloseRef.current();
    };
    el.addEventListener("cancel", onCancel);
    return () => el.removeEventListener("cancel", onCancel);
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const reduce = window.matchMedia(REDUCED_MOTION).matches;

    if (open) {
      if (!el.open) el.showModal();
      if (!locked.current) {
        locked.current = true;
        stop();
      }
      if (!reduce) {
        gsap.fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" });
        gsap.fromTo(panel.current, enterFrom[variant], {
          ...enterTo[variant],
          duration: variant === "panel" ? 1 : 0.8,
          ease: "expo.out",
        });
      }
      return;
    }

    if (!open && el.open) {
      const finish = () => {
        el.close();
        if (locked.current) {
          locked.current = false;
          start();
        }
      };
      if (reduce) {
        finish();
        return;
      }
      gsap.to(backdrop.current, { opacity: 0, duration: 0.45, ease: "power2.in" });
      const tween = gsap.to(panel.current, {
        ...enterFrom[variant],
        duration: 0.55,
        ease: "power3.in",
        onComplete: finish,
      });
      return () => {
        // If reopened mid-exit, abandon the close.
        tween.kill();
      };
    }
  }, [open, variant, start, stop]);

  // Safety net: never leave the page locked if unmounted while open.
  useEffect(() => {
    const el = dialog.current;
    return () => {
      if (el?.open) el.close();
      if (locked.current) {
        locked.current = false;
        start();
      }
    };
  }, [start]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={labelledBy}
      aria-label={label}
      data-lenis-prevent
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent open:flex"
    >
      <div
        ref={backdrop}
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-[2px]"
      />
      <div ref={panel} className={cn(panelClasses[variant], className)}>
        {children}
      </div>
    </dialog>
  );
}

/** Hairline close button used by every modal. */
export function CloseButton({
  onClick,
  label = "Close",
  tone = "dark",
  className,
}: {
  onClick: () => void;
  label?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group inline-flex h-11 items-center gap-3 px-1 text-ui font-medium",
        tone === "light" ? "text-ivory" : "text-charcoal",
        className,
      )}
    >
      <span>{label}</span>
      <span aria-hidden className="relative block size-4">
        <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current transition-transform duration-500 group-hover:rotate-[135deg]" />
        <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current transition-transform duration-500 group-hover:rotate-45" />
      </span>
    </button>
  );
}
