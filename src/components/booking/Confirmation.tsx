"use client";

import { eur, type Quote } from "@/lib/booking";
import { formatLong } from "@/lib/dates";
import type { Suite } from "@/lib/suites";
import { Button } from "@/components/ui/Button";
import { guestsLabel } from "./BookingSummary";
import type { BookingState } from "./state";

/** Final screen of the demo flow. */
export function Confirmation({
  state,
  suite,
  quote,
  headingRef,
  onClose,
  onRestart,
}: {
  state: BookingState;
  suite?: Suite;
  quote: Quote | null;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onClose: () => void;
  onRestart: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl py-6 md:py-12">
      <p className="eyebrow text-olive-deep">Reservation request received · Demonstration</p>
      <h3 ref={headingRef} tabIndex={-1} className="mt-6 font-display text-[clamp(2.75rem,5.6vw,5.5rem)] leading-[0.98] outline-none">
        See you under the sun,
        <br />
        <em className="italic">{state.guest.firstName || "friend"}.</em>
      </h3>
      <p className="mt-8 max-w-xl text-lead text-charcoal/85">
        Your reference is <strong className="font-semibold tracking-wider">{state.reference}</strong>. In a live
        booking system, a confirmation would now be on its way to{" "}
        <span className="font-medium">{state.guest.email}</span>.
      </p>

      <dl className="mt-10 grid gap-x-10 border-t border-charcoal/15 sm:grid-cols-2">
        {[
          ["Suite", suite ? `${suite.name} ${suite.accent}` : "—"],
          ["Guests", guestsLabel(state.adults, state.children)],
          ["Check-in", state.checkIn ? `${formatLong(state.checkIn)} · from 15:00` : "—"],
          ["Check-out", state.checkOut ? `${formatLong(state.checkOut)} · by 11:00` : "—"],
          ["Arrival", state.guest.arrival],
          ["Total", quote ? `${eur.format(quote.total)} · ${quote.nights} nights` : "—"],
        ].map(([term, value]) => (
          <div key={term} className="border-b border-charcoal/15 py-4">
            <dt className="eyebrow text-charcoal/75">{term}</dt>
            <dd className="mt-1.5">{value}</dd>
          </div>
        ))}
      </dl>

      <p role="note" className="mt-8 border border-charcoal/20 bg-linen p-4 text-small">
        This is a <strong className="font-semibold">demonstration</strong>. No reservation has been made, no
        payment has been taken and no email has been sent. Your details were never stored.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <Button onClick={onClose} size="lg">
          Return to the site
        </Button>
        <button
          type="button"
          onClick={onRestart}
          className="h-14 px-2 text-[0.875rem] font-medium underline underline-offset-4 hover:no-underline"
        >
          Make another reservation
        </button>
      </div>
    </div>
  );
}
