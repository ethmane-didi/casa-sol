import { addDays, diffDays, eachNight, fromISO, type ISODate } from "./dates";
import { suites, type Suite, type SuiteSlug } from "./suites";

/*
 * Mock reservation engine — DEMONSTRATION ONLY.
 * Availability is generated deterministically per suite and year, so every
 * visitor sees the same calendar. Prices are illustrative.
 */

export const SEASON = { openMonth: 3, closeMonth: 10 } as const; // April → November
export const MIN_NIGHTS = 2;
export const MAX_NIGHTS = 21;
export const MAX_ADULTS = 3;
export const MAX_CHILDREN = 2;
/** Balearic sustainable-tourism tax, per guest aged 16+ per night (illustrative). */
export const TOURIST_TAX = 4;
/** Supplement for a third adult, per night. */
export const EXTRA_ADULT_RATE = 95;

export const eur = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function isInSeason(night: ISODate) {
  const m = fromISO(night).getMonth();
  return m >= SEASON.openMonth && m <= SEASON.closeMonth;
}

/** Seasonal multiplier: high (Jul–Aug), shoulder (Jun, Sep), low otherwise. */
export function seasonFactor(night: ISODate) {
  const m = fromISO(night).getMonth();
  if (m === 6 || m === 7) return 1.3;
  if (m === 5 || m === 8) return 1.15;
  return 1;
}

export function seasonName(night: ISODate) {
  const f = seasonFactor(night);
  return f > 1.2 ? "High season" : f > 1 ? "Shoulder season" : "Low season";
}

/** Friday and Saturday nights carry a 10% supplement. */
export function weekendFactor(night: ISODate) {
  const day = fromISO(night).getDay();
  return day === 5 || day === 6 ? 1.1 : 1;
}

export function nightlyRate(suite: Suite, night: ISODate) {
  return Math.round((suite.rate * seasonFactor(night) * weekendFactor(night)) / 5) * 5;
}

/* ---------- Deterministic mock availability ---------- */

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const bookedCache = new Map<string, Set<ISODate>>();

/** Nights already "booked" for a suite in a given year. */
function bookedNights(slug: SuiteSlug, year: number): Set<ISODate> {
  const key = `${slug}:${year}`;
  const cached = bookedCache.get(key);
  if (cached) return cached;

  const rand = mulberry32(hash(key));
  const set = new Set<ISODate>();
  const pad = (n: number) => String(n).padStart(2, "0");
  let night = `${year}-${pad(SEASON.openMonth + 1)}-01`;
  const end = `${year}-${pad(SEASON.closeMonth + 1)}-30`;

  while (night <= end) {
    night = addDays(night, 2 + Math.floor(rand() * 7)); // free gap
    const length = 2 + Math.floor(rand() * 5); // booked stay
    for (let i = 0; i < length && night <= end; i++) {
      set.add(night);
      night = addDays(night, 1);
    }
  }
  bookedCache.set(key, set);
  return set;
}

export function isBooked(slug: SuiteSlug, night: ISODate) {
  return bookedNights(slug, fromISO(night).getFullYear()).has(night);
}

/** Can the night starting on `night` be sold — for one suite, or for any suite? */
export function isNightAvailable(night: ISODate, slug?: SuiteSlug) {
  if (!isInSeason(night)) return false;
  if (slug) return !isBooked(slug, night);
  return suites.some((s) => !isBooked(s.slug, night));
}

export function isSuiteAvailable(slug: SuiteSlug, checkIn: ISODate, checkOut: ISODate) {
  return eachNight(checkIn, checkOut).every((n) => isNightAvailable(n, slug));
}

/** True when the range can be booked in the given suite, or in at least one suite. */
export function isRangeAvailable(checkIn: ISODate, checkOut: ISODate, slug?: SuiteSlug) {
  if (slug) return isSuiteAvailable(slug, checkIn, checkOut);
  return suites.some((s) => isSuiteAvailable(s.slug, checkIn, checkOut));
}

export function firstUnavailableNight(slug: SuiteSlug, checkIn: ISODate, checkOut: ISODate) {
  return eachNight(checkIn, checkOut).find((n) => !isNightAvailable(n, slug));
}

/** First date on or after `from` that is inside the season. */
export function nextOpenDate(from: ISODate): ISODate {
  let d = from;
  for (let i = 0; i < 400 && !isInSeason(d); i++) d = addDays(d, 1);
  return d;
}

export function suiteFits(suite: Suite, adults: number, children: number) {
  return (
    adults <= suite.capacity.adults &&
    children <= suite.capacity.children &&
    adults + children <= suite.capacity.guests
  );
}

/* ---------- Pricing ---------- */

export type Quote = {
  nights: number;
  nightly: { night: ISODate; rate: number }[];
  room: number;
  extraAdults: number;
  tax: number;
  total: number;
  average: number;
};

export function quote(
  suite: Suite,
  checkIn: ISODate,
  checkOut: ISODate,
  adults: number,
): Quote {
  const nightly = eachNight(checkIn, checkOut).map((night) => ({
    night,
    rate: nightlyRate(suite, night),
  }));
  const nights = nightly.length;
  const room = nightly.reduce((sum, n) => sum + n.rate, 0);
  const extraAdults = Math.max(0, adults - 2) * EXTRA_ADULT_RATE * nights;
  const tax = adults * TOURIST_TAX * nights;
  return {
    nights,
    nightly,
    room,
    extraAdults,
    tax,
    total: room + extraAdults + tax,
    average: nights ? Math.round(room / nights) : 0,
  };
}

/* ---------- Validation ---------- */

export type StayInput = {
  checkIn?: ISODate;
  checkOut?: ISODate;
  adults: number;
  children: number;
  suite?: SuiteSlug;
};

export function datesError(input: StayInput, today: ISODate): string | null {
  const { checkIn, checkOut } = input;
  if (!checkIn) return "Choose your check-in date.";
  if (!checkOut) return "Choose your check-out date.";
  if (checkIn < today) return "Check-in can't be in the past.";
  const nights = diffDays(checkIn, checkOut);
  if (nights < 1) return "Check-out must be after check-in.";
  if (nights < MIN_NIGHTS) return `Our minimum stay is ${MIN_NIGHTS} nights.`;
  if (nights > MAX_NIGHTS) return `Stays of more than ${MAX_NIGHTS} nights are arranged by request.`;
  if (!eachNight(checkIn, checkOut).every(isInSeason))
    return "We're open from April to November — please choose dates within the season.";
  if (!isRangeAvailable(checkIn, checkOut)) return "No suite is available for every night of these dates.";
  return null;
}

export function guestsError(input: StayInput): string | null {
  if (input.adults < 1) return "At least one adult is required.";
  if (input.adults > MAX_ADULTS || input.children > MAX_CHILDREN)
    return "For larger groups, please contact us directly.";
  if (!suites.some((s) => suiteFits(s, input.adults, input.children)))
    return "No single suite fits this party — please contact us to combine suites.";
  return null;
}

export function suiteError(input: StayInput): string | null {
  if (!input.suite) return "Choose a suite to continue.";
  const suite = suites.find((s) => s.slug === input.suite);
  if (!suite) return "Choose a suite to continue.";
  if (!suiteFits(suite, input.adults, input.children))
    return `${suite.name} ${suite.accent} is not suitable for your party (${suite.capacity.note.toLowerCase()}).`;
  if (input.checkIn && input.checkOut && !isSuiteAvailable(suite.slug, input.checkIn, input.checkOut))
    return `${suite.name} ${suite.accent} is not available for every night of your stay.`;
  return null;
}

export type GuestDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  arrival: string;
  requests: string;
  acknowledge: boolean;
};

export type GuestErrors = Partial<Record<keyof GuestDetails, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9 ()-]{7,20}$/;

export function guestErrors(g: GuestDetails): GuestErrors {
  const e: GuestErrors = {};
  if (!g.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!g.lastName.trim()) e.lastName = "Please enter your last name.";
  if (!g.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL.test(g.email.trim())) e.email = "Please enter a valid email address.";
  if (g.phone.trim() && !PHONE.test(g.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (g.requests.length > 500) e.requests = "Please keep requests under 500 characters.";
  if (!g.acknowledge) e.acknowledge = "Please confirm you understand this is a demonstration.";
  return e;
}

/** Human-friendly reference, e.g. "CS-7KQ2XM". */
export function makeReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return `CS-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}
