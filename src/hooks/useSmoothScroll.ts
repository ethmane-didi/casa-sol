"use client";

import { createContext, useContext } from "react";

export type ScrollTarget = HTMLElement | string | number;

export type SmoothScrollApi = {
  /** Smoothly scroll to an element, selector or offset, then move focus there. */
  scrollTo: (target: ScrollTarget, options?: { immediate?: boolean }) => void;
  /** Acquire a scroll lock (e.g. while a dialog is open). Must be balanced by `start`. */
  stop: () => void;
  /** Release a scroll lock; scrolling resumes when no locks remain. */
  start: () => void;
};

const noop = () => {};

export const SmoothScrollContext = createContext<SmoothScrollApi>({
  scrollTo: noop,
  stop: noop,
  start: noop,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
