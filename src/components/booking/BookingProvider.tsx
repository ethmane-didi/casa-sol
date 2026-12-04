"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";

import type { SuiteSlug } from "@/lib/suites";
import { bookingReducer, initialBooking, type BookingAction, type BookingState } from "./state";

// The booking UI is only downloaded the first time someone opens it.
const BookingDialog = dynamic(() => import("./BookingDialog").then((m) => m.BookingDialog), {
  ssr: false,
});

type BookingContextValue = {
  state: BookingState;
  dispatch: Dispatch<BookingAction>;
  isOpen: boolean;
  open: (options?: { suite?: SuiteSlug }) => void;
  close: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

/**
 * Holds reservation progress for the whole visit (it survives closing the
 * dialog and navigating between pages) and exposes `open()` to every CTA.
 */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(bookingReducer, initialBooking);
  const [isOpen, setIsOpen] = useState(false);
  const [requested, setRequested] = useState(false);

  const open = useCallback((options?: { suite?: SuiteSlug }) => {
    dispatch({ type: "prefill", suite: options?.suite });
    setRequested(true);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ state, dispatch, isOpen, open, close }),
    [state, isOpen, open, close],
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      {requested ? <BookingDialog /> : null}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
