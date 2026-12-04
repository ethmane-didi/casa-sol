"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import {
  MAX_NIGHTS,
  MIN_NIGHTS,
  isInSeason,
  isNightAvailable,
  isRangeAvailable,
  nextOpenDate,
} from "@/lib/booking";
import {
  addDays,
  diffDays,
  firstOfMonth,
  formatDate,
  formatLong,
  fromISO,
  monthGrid,
  monthOf,
  shiftMonth,
  type ISODate,
} from "@/lib/dates";
import type { SuiteSlug } from "@/lib/suites";
import { cn } from "@/lib/cn";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type Range = { checkIn?: ISODate; checkOut?: ISODate };

type DateRangeCalendarProps = Range & {
  today: ISODate;
  /** When set, availability reflects this suite only. */
  suite?: SuiteSlug;
  onChange: (range: Range) => void;
};

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const WEEKDAYS_LONG = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const BOOKING_WINDOW_DAYS = 540;

type Month = { year: number; month: number };
const monthKey = (m: Month) => m.year * 12 + m.month;

/**
 * Accessible date-range picker (ARIA grid pattern).
 * - Click / Enter: first selection sets check-in, second sets check-out.
 * - Arrows move by day/week, Home/End to week edges, PageUp/PageDown by month.
 * - Past dates, closed season and fully booked nights cannot be chosen.
 */
export function DateRangeCalendar({ checkIn, checkOut, today, suite, onChange }: DateRangeCalendarProps) {
  const twoUp = useMediaQuery("(min-width: 48rem)");
  const firstOpen = nextOpenDate(today);
  const minMonth = monthOf(today);
  const maxDate = addDays(today, BOOKING_WINDOW_DAYS);
  const maxMonth = monthOf(maxDate);

  const [view, setView] = useState<Month>(() => monthOf(checkIn ?? firstOpen));
  const [focusDate, setFocusDate] = useState<ISODate>(checkIn ?? firstOpen);
  const [hover, setHover] = useState<ISODate | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  const visible: Month[] = twoUp ? [view, shiftMonth(view.year, view.month, 1)] : [view];
  const isVisible = (d: ISODate) => visible.some((m) => monthKey(m) === monthKey(monthOf(d)));
  const tabbable = isVisible(focusDate) ? focusDate : firstOfMonth(view.year, view.month);

  const selectingOut = Boolean(checkIn && !checkOut);

  const canStart = (d: ISODate) => d >= today && d <= maxDate && isNightAvailable(d, suite);
  const canEnd = (d: ISODate) => {
    if (!selectingOut || !checkIn || d <= checkIn) return false;
    const nights = diffDays(checkIn, d);
    return nights >= MIN_NIGHTS && nights <= MAX_NIGHTS && isRangeAvailable(checkIn, d, suite);
  };
  const selectable = (d: ISODate) => canEnd(d) || canStart(d);

  const previewEnd = checkOut ?? (selectingOut && hover && canEnd(hover) ? hover : undefined);

  const select = (d: ISODate) => {
    if (canEnd(d)) onChange({ checkIn, checkOut: d });
    else if (canStart(d)) onChange({ checkIn: d, checkOut: undefined });
  };

  const ensureVisible = (d: ISODate) => {
    if (isVisible(d)) return;
    const m = monthOf(d);
    if (monthKey(m) < monthKey(view)) setView(m);
    else setView(twoUp ? shiftMonth(m.year, m.month, -1) : m);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const current = target.dataset.date;
    if (!current) return;

    const weekday = (fromISO(current).getDay() + 6) % 7;
    const moves: Record<string, () => ISODate> = {
      ArrowLeft: () => addDays(current, -1),
      ArrowRight: () => addDays(current, 1),
      ArrowUp: () => addDays(current, -7),
      ArrowDown: () => addDays(current, 7),
      Home: () => addDays(current, -weekday),
      End: () => addDays(current, 6 - weekday),
      PageUp: () => addDays(current, -28),
      PageDown: () => addDays(current, 28),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();

    let next = move();
    if (next < firstOfMonth(minMonth.year, minMonth.month)) next = firstOfMonth(minMonth.year, minMonth.month);
    if (next > maxDate) next = maxDate;
    moveFocus.current = true;
    setFocusDate(next);
    ensureVisible(next);
  };

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    root.current?.querySelector<HTMLElement>(`[data-date="${focusDate}"]`)?.focus();
  }, [focusDate, view]);

  const canPrev = monthKey(view) > monthKey(minMonth);
  const canNext = monthKey(visible[visible.length - 1]) < monthKey(maxMonth);

  const status = !checkIn
    ? "Select your check-in date."
    : !checkOut
      ? `Check-in ${formatLong(checkIn)}. Now select your check-out date — minimum ${MIN_NIGHTS} nights.`
      : `${formatLong(checkIn)} to ${formatLong(checkOut)}.`;

  return (
    <div ref={root}>
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setView(shiftMonth(view.year, view.month, -1))}
          disabled={!canPrev}
          aria-label="Previous month"
          className="flex size-11 items-center justify-center border border-charcoal/20 transition-colors hover:border-charcoal disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span aria-hidden>←</span>
        </button>
        <p className="sr-only" aria-live="polite">
          Showing {visible.map((m) => formatDate(firstOfMonth(m.year, m.month), { month: "long", year: "numeric" })).join(" and ")}
        </p>
        <button
          type="button"
          onClick={() => setView(shiftMonth(view.year, view.month, 1))}
          disabled={!canNext}
          aria-label="Next month"
          className="flex size-11 items-center justify-center border border-charcoal/20 transition-colors hover:border-charcoal disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span aria-hidden>→</span>
        </button>
      </div>

      <div
        className="grid gap-x-10 gap-y-8 md:grid-cols-2"
        onKeyDown={onKeyDown}
        onMouseLeave={() => setHover(null)}
      >
        {visible.map((m) => {
          const title = formatDate(firstOfMonth(m.year, m.month), { month: "long", year: "numeric" });
          const weeks = monthGrid(m.year, m.month);
          const monthClosed = weeks.flat().every((d) => !d || !isInSeason(d));
          return (
            <div key={monthKey(m)}>
              <div className="mb-3 flex items-baseline justify-between">
                <h4 className="font-display text-[1.625rem] leading-none">{title}</h4>
                {monthClosed ? <span className="eyebrow text-charcoal/70">Closed for winter</span> : null}
              </div>
              <table role="grid" aria-label={title} className="w-full table-fixed border-collapse">
                <thead>
                  <tr>
                    {WEEKDAYS.map((d, i) => (
                      <th key={d} scope="col" abbr={WEEKDAYS_LONG[i]} className="eyebrow pb-2 text-center font-medium text-charcoal/70">
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {weeks.map((week, wi) => (
                    <tr key={wi}>
                      {week.map((d, di) => {
                        if (!d) return <td key={di} />;
                        const isStart = d === checkIn;
                        const isEnd = d === (checkOut ?? undefined);
                        const inRange = Boolean(checkIn && previewEnd && d > checkIn && d < previewEnd);
                        const isPreviewEnd = !checkOut && d === previewEnd;
                        const ok = selectable(d);
                        const past = d < today;
                        const label = [
                          formatLong(d),
                          isStart ? "check-in" : "",
                          isEnd ? "check-out" : "",
                          d === today ? "today" : "",
                          !ok ? (past ? "unavailable, in the past" : isInSeason(d) ? "unavailable" : "closed for the season") : "",
                        ]
                          .filter(Boolean)
                          .join(", ");

                        return (
                          <td
                            key={d}
                            role="gridcell"
                            aria-selected={isStart || isEnd || inRange}
                            className={cn(
                              "p-0 text-center",
                              (inRange || isPreviewEnd) && "bg-stone/45",
                              isStart && previewEnd && "bg-linear-to-r from-transparent from-50% to-stone/45 to-50%",
                              (isEnd || isPreviewEnd) && "bg-linear-to-r from-stone/45 from-50% to-transparent to-50%",
                            )}
                          >
                            <button
                              type="button"
                              data-date={d}
                              tabIndex={d === tabbable ? 0 : -1}
                              aria-label={label}
                              aria-disabled={!ok}
                              onClick={() => {
                                setFocusDate(d);
                                select(d);
                              }}
                              onMouseEnter={() => setHover(d)}
                              onFocus={() => setHover(d)}
                              className={cn(
                                "relative mx-auto flex aspect-square w-full max-w-11 items-center justify-center text-[0.875rem] tabular-nums transition-colors duration-300",
                                ok ? "cursor-pointer hover:bg-charcoal/10" : "cursor-not-allowed text-charcoal/30",
                                !ok && !past && isInSeason(d) && "line-through decoration-charcoal/40",
                                (isStart || isEnd) && "bg-charcoal text-ivory hover:bg-charcoal",
                                isPreviewEnd && "outline outline-1 -outline-offset-1 outline-charcoal",
                              )}
                            >
                              {fromISO(d).getDate()}
                              {d === today ? (
                                <span aria-hidden className="absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-terracotta" />
                              ) : null}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {status}
      </p>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-note text-charcoal/75" aria-label="Calendar legend">
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-3 bg-charcoal" /> Selected
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-3 bg-stone/60" /> Your stay
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="text-charcoal/40 line-through">14</span> Unavailable
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-1.5 rounded-full bg-terracotta" /> Today
        </li>
      </ul>
    </div>
  );
}
