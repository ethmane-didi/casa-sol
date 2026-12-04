/**
 * Calendar-date helpers. Dates are plain `YYYY-MM-DD` strings in local time —
 * no time zones, no hours — which keeps comparisons and serialization trivial.
 */
export type ISODate = string;

const pad = (n: number) => String(n).padStart(2, "0");

export function toISO(date: Date): ISODate {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromISO(iso: ISODate): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function todayISO(): ISODate {
  return toISO(new Date());
}

export function addDays(iso: ISODate, days: number): ISODate {
  const d = fromISO(iso);
  return toISO(new Date(d.getFullYear(), d.getMonth(), d.getDate() + days));
}

/** Whole days from `a` to `b` (positive when b is later). */
export function diffDays(a: ISODate, b: ISODate): number {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}

/** Every night of a stay: check-in up to (not including) check-out. */
export function eachNight(checkIn: ISODate, checkOut: ISODate): ISODate[] {
  const nights: ISODate[] = [];
  for (let d = checkIn; d < checkOut; d = addDays(d, 1)) nights.push(d);
  return nights;
}

export function monthOf(iso: ISODate) {
  const d = fromISO(iso);
  return { year: d.getFullYear(), month: d.getMonth() };
}

export function firstOfMonth(year: number, month: number): ISODate {
  return toISO(new Date(year, month, 1));
}

export function shiftMonth(year: number, month: number, delta: number) {
  const d = new Date(year, month + delta, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
}

/** Weeks (Monday-first) for a month grid; `null` pads days outside the month. */
export function monthGrid(year: number, month: number): (ISODate | null)[][] {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (ISODate | null)[] = Array.from({ length: lead }, () => null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(toISO(new Date(year, month, day)));
  while (cells.length % 7) cells.push(null);
  const weeks: (ISODate | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

const formatters = new Map<string, Intl.DateTimeFormat>();

export function formatDate(iso: ISODate, options: Intl.DateTimeFormatOptions): string {
  const key = JSON.stringify(options);
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", options);
    formatters.set(key, f);
  }
  return f.format(fromISO(iso));
}

export const formatShort = (iso: ISODate) =>
  formatDate(iso, { weekday: "short", day: "numeric", month: "short" });

export const formatLong = (iso: ISODate) =>
  formatDate(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
