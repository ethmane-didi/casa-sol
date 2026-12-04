"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

import { gsap, ScrollTrigger, REDUCED_MOTION } from "@/lib/gsap";
import {
  SmoothScrollContext,
  type ScrollTarget,
  type SmoothScrollApi,
} from "@/hooks/useSmoothScroll";

/** Ease-out-expo: long, settling glide. */
const lenisEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

function resolveTarget(target: ScrollTarget): HTMLElement | number | null {
  if (typeof target === "number") return target;
  if (typeof target !== "string") return target;
  if (target === "#" || target === "#top") return 0;
  return document.getElementById(target.replace(/^#/, ""));
}

/** Move keyboard / screen-reader focus to the destination without re-scrolling. */
function focusTarget(el: HTMLElement) {
  if (!el.matches("a, button, input, select, textarea, [tabindex]")) {
    el.setAttribute("tabindex", "-1");
  }
  el.focus({ preventScroll: true });
}

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis
 * share a single animation frame. Disabled entirely for reduced motion (native
 * scroll); touch devices keep native momentum scrolling (Lenis default).
 *
 * Also intercepts in-page anchor clicks so every `href="#section"` link on the
 * site glides to its target and hands focus over for accessibility.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  // Scroll locks are reference-counted so overlapping overlays (menu, dialogs)
  // can't release each other's lock.
  const locks = useRef(0);

  const api = useMemo<SmoothScrollApi>(
    () => ({
      scrollTo(target, options) {
        const resolved = resolveTarget(target);
        if (resolved === null) return;
        const lenis = lenisRef.current;
        const done = () => {
          if (typeof resolved !== "number") focusTarget(resolved);
        };

        if (lenis) {
          lenis.scrollTo(resolved, {
            immediate: options?.immediate,
            duration: 1.6,
            easing: lenisEasing,
            onComplete: done,
          });
          return;
        }

        const reduce = window.matchMedia(REDUCED_MOTION).matches;
        const behavior: ScrollBehavior =
          options?.immediate || reduce ? "auto" : "smooth";
        if (typeof resolved === "number") {
          window.scrollTo({ top: resolved, behavior });
        } else {
          resolved.scrollIntoView({ behavior, block: "start" });
        }
        done();
      },
      stop: () => {
        locks.current += 1;
        if (locks.current === 1) {
          lenisRef.current?.stop();
          document.documentElement.style.overflow = "hidden";
        }
      },
      start: () => {
        if (locks.current === 0) return;
        locks.current -= 1;
        if (locks.current === 0) {
          lenisRef.current?.start();
          document.documentElement.style.overflow = "";
        }
      },
    }),
    [],
  );

  useEffect(() => {
    const root = document.documentElement;
    // Child components have already applied their GSAP start states in their
    // layout effects, so the CSS pre-hide can now be released safely.
    root.classList.add("anim-ready");

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!window.matchMedia(REDUCED_MOTION).matches) {
      lenis = new Lenis({ autoRaf: false, duration: 1.2, easing: lenisEasing });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const instance = lenis;
      tick = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Same-page hash links (including root-relative ones like "/#suites" when
    // already on "/") glide via Lenis. Captured before next/link's handler,
    // which skips navigation once the event is default-prevented.
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (
        !anchor ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        anchor.dataset.smoothScroll === "off"
      ) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      const here = window.location;
      if (url.origin !== here.origin || url.pathname !== here.pathname || url.search !== here.search) {
        return;
      }
      const hash = url.hash;
      if (!hash || resolveTarget(hash) === null) return;

      event.preventDefault();
      api.scrollTo(hash);
      const next = hash === "#top" ? here.pathname + here.search : hash;
      window.history.replaceState(window.history.state, "", next);
    };
    document.addEventListener("click", onClick, true);

    // Web fonts change line wrapping → recalculate trigger positions.
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick, true);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [api]);

  // Client-side navigations: reset Lenis to the new scroll position and let
  // ScrollTrigger measure the freshly mounted page.
  const pathname = usePathname();
  const firstPath = useRef(true);
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>
  );
}
