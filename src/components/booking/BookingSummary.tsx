import { eur, EXTRA_ADULT_RATE, TOURIST_TAX, type Quote } from "@/lib/booking";
import { formatShort } from "@/lib/dates";
import type { Suite } from "@/lib/suites";
import { Media } from "@/components/ui/Media";
import type { BookingState } from "./state";

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function guestsLabel(adults: number, children: number) {
  return [plural(adults, "adult"), children ? plural(children, "child", "children") : ""].filter(Boolean).join(", ");
}

/** Running reservation summary — sidebar on desktop, collapsible sheet on mobile. */
export function BookingSummary({
  state,
  suite,
  quote,
}: {
  state: BookingState;
  suite?: Suite;
  quote: Quote | null;
}) {
  return (
    <div className="p-6 md:p-8">
      <p className="eyebrow text-charcoal/75">Your stay</p>

      {suite ? (
        <div className="mt-5 flex gap-4">
          <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden">
            <Media image={suite.image} sizes="80px" />
          </div>
          <div>
            <p className="font-display text-[1.5rem] leading-tight">
              {suite.name} <em className="italic">{suite.accent}</em>
            </p>
            <p className="mt-1 text-small text-charcoal/75">{suite.highlights.join(" · ")}</p>
          </div>
        </div>
      ) : (
        <p className="mt-5 text-small text-charcoal/75">No suite selected yet.</p>
      )}

      <dl className="mt-6 divide-y divide-charcoal/12 border-y border-charcoal/12 text-small">
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-charcoal/75">Check-in</dt>
          <dd>{state.checkIn ? formatShort(state.checkIn) : "—"}</dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-charcoal/75">Check-out</dt>
          <dd>{state.checkOut ? formatShort(state.checkOut) : "—"}</dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-charcoal/75">Guests</dt>
          <dd>{guestsLabel(state.adults, state.children)}</dd>
        </div>
      </dl>

      {quote ? (
        <dl className="mt-6 space-y-2.5 text-small">
          <div className="flex justify-between gap-4">
            <dt>
              {plural(quote.nights, "night")} · avg {eur.format(quote.average)}
            </dt>
            <dd className="tabular-nums">{eur.format(quote.room)}</dd>
          </div>
          {quote.extraAdults ? (
            <div className="flex justify-between gap-4">
              <dt>Third adult · {eur.format(EXTRA_ADULT_RATE)} / night</dt>
              <dd className="tabular-nums">{eur.format(quote.extraAdults)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between gap-4">
            <dt>Tourist tax · {eur.format(TOURIST_TAX)} pp / night</dt>
            <dd className="tabular-nums">{eur.format(quote.tax)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-charcoal/20 pt-4">
            <dt className="font-medium">Total</dt>
            <dd className="font-display text-[2rem] leading-none tabular-nums">{eur.format(quote.total)}</dd>
          </div>
          <p className="pt-1 text-note text-charcoal/75">
            Breakfast included. Children under 12 stay free. Rates vary by season and weekend.
          </p>
        </dl>
      ) : (
        <p className="mt-6 text-small text-charcoal/75">
          {suite ? "Choose dates to see your price." : "Choose dates and a suite to see your price."}
        </p>
      )}

      <p className="eyebrow mt-8 border border-charcoal/15 p-3 text-center text-charcoal/80">
        Demonstration · no payment is taken
      </p>
    </div>
  );
}
