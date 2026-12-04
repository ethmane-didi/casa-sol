"use client";

import { eur, firstUnavailableNight, isSuiteAvailable, quote, suiteFits } from "@/lib/booking";
import { formatShort } from "@/lib/dates";
import { suites, type SuiteSlug } from "@/lib/suites";
import { cn } from "@/lib/cn";
import { Media } from "@/components/ui/Media";
import type { BookingState } from "./state";

/** Suite choice as a radio group, with live availability and stay pricing. */
export function SuiteOptions({
  state,
  onSelect,
}: {
  state: BookingState;
  onSelect: (slug: SuiteSlug) => void;
}) {
  const { checkIn, checkOut, adults, children } = state;

  return (
    <fieldset>
      <legend className="sr-only">Choose a suite</legend>
      <ul className="space-y-4">
        {suites.map((suite) => {
          const fits = suiteFits(suite, adults, children);
          const available = checkIn && checkOut ? isSuiteAvailable(suite.slug, checkIn, checkOut) : true;
          const blocked = checkIn && checkOut ? firstUnavailableNight(suite.slug, checkIn, checkOut) : undefined;
          const disabled = !fits || !available;
          const q = checkIn && checkOut ? quote(suite, checkIn, checkOut, adults) : null;
          const reason = !fits
            ? `Not suitable for your party · ${suite.capacity.note.toLowerCase()}`
            : !available && blocked
              ? `Already booked on ${formatShort(blocked)}`
              : null;
          const checked = state.suite === suite.slug;

          return (
            <li key={suite.slug}>
              <label
                className={cn(
                  "group relative flex gap-4 border p-3 transition-colors duration-300 sm:gap-6 sm:p-4",
                  "has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-terracotta",
                  checked ? "border-charcoal bg-linen" : "border-charcoal/15",
                  disabled ? "cursor-not-allowed" : "cursor-pointer hover:border-charcoal/50",
                )}
              >
                <input
                  type="radio"
                  name="suite"
                  value={suite.slug}
                  checked={checked}
                  disabled={disabled}
                  onChange={() => onSelect(suite.slug)}
                  aria-describedby={`${suite.slug}-status`}
                  className="sr-only"
                />
                <div className={cn("relative aspect-[4/5] w-24 shrink-0 overflow-hidden sm:w-32", disabled && "opacity-50 grayscale")}>
                  <Media image={suite.image} sizes="128px" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-display text-[1.5rem] leading-tight sm:text-[1.75rem]">
                      {suite.name} <em className="italic">{suite.accent}</em>
                    </p>
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1.5 flex size-5 shrink-0 items-center justify-center rounded-full border",
                        checked ? "border-charcoal" : "border-charcoal/35",
                      )}
                    >
                      {checked ? <span className="size-2.5 rounded-full bg-charcoal" /> : null}
                    </span>
                  </div>
                  <p className="mt-1 hidden text-small text-charcoal/80 sm:block">{suite.summary}</p>
                  <p className="eyebrow mt-2 text-charcoal/75">{suite.highlights.join(" · ")}</p>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1 pt-3">
                    <p
                      id={`${suite.slug}-status`}
                      className={cn("text-small", disabled ? "text-terracotta-deep" : "text-charcoal/85")}
                    >
                      {reason ?? (q ? "Available for your dates" : `Up to ${suite.capacity.guests} guests`)}
                    </p>
                    <p className="text-right">
                      {q ? (
                        <>
                          <span className="font-medium">{eur.format(q.total)}</span>
                          <span className="text-small text-charcoal/75"> · {q.nights} nights</span>
                        </>
                      ) : (
                        <span className="text-small">From {eur.format(suite.rate)} / night</span>
                      )}
                    </p>
                  </div>
                </div>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
