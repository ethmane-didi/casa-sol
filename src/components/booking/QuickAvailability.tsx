"use client";

import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/cn";
import { useBooking } from "./BookingProvider";
import { guestsLabel } from "./BookingSummary";

const day = (iso?: string) => (iso ? formatDate(iso, { weekday: "short", day: "numeric", month: "short" }) : null);

/**
 * Hotel-style availability bar. Each field opens the booking flow at the dates
 * step and reflects anything the guest has already chosen during this visit.
 */
export function QuickAvailability({ className }: { className?: string }) {
  const { state, open } = useBooking();

  const fields = [
    { label: "Arrival", value: day(state.checkIn) ?? "Add date" },
    { label: "Departure", value: day(state.checkOut) ?? "Add date" },
    { label: "Guests", value: guestsLabel(state.adults, state.children) },
  ];

  return (
    <div className={cn("grid border border-ivory/35 sm:grid-cols-[repeat(3,minmax(0,1fr))_auto]", className)}>
      {fields.map((f) => (
        <button
          key={f.label}
          type="button"
          aria-haspopup="dialog"
          onClick={() => open()}
          className="group border-b border-ivory/35 px-5 py-4 text-left transition-colors duration-500 hover:bg-ivory/[0.06] sm:border-r sm:border-b-0"
        >
          <span className="eyebrow block text-ivory/85">{f.label}</span>
          <span className="mt-1.5 block font-display text-[1.5rem] leading-tight lining-nums">{f.value}</span>
        </button>
      ))}
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => open()}
        className="group relative isolate overflow-hidden bg-ivory px-7 py-5 text-[0.875rem] font-medium text-charcoal"
      >
        <span aria-hidden className="absolute inset-0 -z-10 translate-y-full bg-stone transition-transform duration-700 ease-silk group-hover:translate-y-0" />
        Check availability <span aria-hidden className="ml-1.5 inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
      </button>
    </div>
  );
}
