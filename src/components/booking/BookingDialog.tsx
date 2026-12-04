"use client";

import { useEffect, useId, useRef, useState } from "react";

import {
  MAX_ADULTS,
  MAX_CHILDREN,
  MIN_NIGHTS,
  datesError,
  guestErrors,
  guestsError,
  makeReference,
  quote as makeQuote,
  suiteError,
  eur,
  type GuestErrors,
} from "@/lib/booking";
import { diffDays, formatLong, todayISO } from "@/lib/dates";
import { suiteBySlug } from "@/lib/suites";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { CloseButton, Modal } from "@/components/ui/Modal";
import { useBooking } from "./BookingProvider";
import { BookingSummary, guestsLabel } from "./BookingSummary";
import { Confirmation } from "./Confirmation";
import { DateRangeCalendar } from "./DateRangeCalendar";
import { GuestCounter } from "./GuestCounter";
import { GuestDetailsForm } from "./GuestDetailsForm";
import { SuiteOptions } from "./SuiteOptions";
import { STEPS, type Step } from "./state";

type Errors = { stay?: string; suite?: string; guest?: GuestErrors };

const CONTINUE_LABEL: Record<Exclude<Step, "confirmed">, string> = {
  stay: "Choose your suite",
  suite: "Your details",
  details: "Review reservation",
  review: "Confirm reservation",
};

/**
 * Four-step demo reservation flow: dates & guests → suite → details → review,
 * then a confirmation screen. Every step is validated before moving on, and the
 * final submit re-validates the whole reservation.
 */
export function BookingDialog() {
  const { state, dispatch, isOpen, close } = useBooking();
  const [today] = useState(todayISO);
  const [errors, setErrors] = useState<Errors>({});
  const [summaryOpen, setSummaryOpen] = useState(false);
  const titleId = useId();
  const scroller = useRef<HTMLDivElement>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const confirmHeading = useRef<HTMLHeadingElement>(null);
  const stepChanged = useRef(false);

  const suite = state.suite ? suiteBySlug(state.suite) : undefined;
  const hasRange = Boolean(state.checkIn && state.checkOut && diffDays(state.checkIn, state.checkOut) > 0);
  const quote = suite && hasRange ? makeQuote(suite, state.checkIn!, state.checkOut!, state.adults) : null;
  const stepIndex = STEPS.findIndex((s) => s.id === state.step);

  const goTo = (step: Step) => {
    stepChanged.current = true;
    setErrors({});
    setSummaryOpen(false);
    dispatch({ type: "step", step });
  };

  // Move focus to the new step's heading and reset scroll.
  useEffect(() => {
    if (!stepChanged.current) return;
    stepChanged.current = false;
    scroller.current?.scrollTo({ top: 0 });
    const target = state.step === "confirmed" ? confirmHeading.current : stepHeading.current;
    target?.focus({ preventScroll: true });
  }, [state.step]);

  // Gentle step transition.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-step]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out" });
      });
      return () => mm.revert();
    },
    { dependencies: [state.step], scope: scroller },
  );

  const focusFirstInvalid = () =>
    requestAnimationFrame(() => {
      scroller.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    });

  const next = () => {
    switch (state.step) {
      case "stay": {
        const error = datesError(state, today) ?? guestsError(state);
        if (error) return setErrors({ stay: error });
        return goTo("suite");
      }
      case "suite": {
        const error = suiteError(state);
        if (error) return setErrors({ suite: error });
        return goTo("details");
      }
      case "details": {
        const e = guestErrors(state.guest);
        if (Object.keys(e).length) {
          setErrors({ guest: e });
          focusFirstInvalid();
          return;
        }
        return goTo("review");
      }
      case "review": {
        // Re-validate everything: nothing incomplete or stale can be submitted.
        const stay = datesError(state, today) ?? guestsError(state);
        if (stay) {
          goTo("stay");
          return setErrors({ stay });
        }
        const s = suiteError(state);
        if (s) {
          goTo("suite");
          return setErrors({ suite: s });
        }
        const g = guestErrors(state.guest);
        if (Object.keys(g).length) {
          goTo("details");
          return setErrors({ guest: g });
        }
        stepChanged.current = true;
        dispatch({ type: "confirm", reference: makeReference() });
        return;
      }
    }
  };

  const back = () => {
    if (stepIndex > 0) goTo(STEPS[stepIndex - 1].id);
  };

  const restart = () => {
    stepChanged.current = true;
    setErrors({});
    dispatch({ type: "reset" });
  };

  const nights = hasRange ? diffDays(state.checkIn!, state.checkOut!) : 0;
  const confirmed = state.step === "confirmed";

  return (
    <Modal open={isOpen} onClose={close} labelledBy={titleId} variant="panel">
      {/* Header */}
      <header className="flex h-20 shrink-0 items-center justify-between gap-4 border-b border-charcoal/12 px-5 md:h-24 md:px-10">
        <div>
          <p className="eyebrow text-charcoal/75">Casa Sol · Demonstration booking</p>
          <h2 id={titleId} className="mt-1 font-display text-[1.75rem] leading-none md:text-[2.125rem]">
            Reserve <em className="italic">your stay</em>
          </h2>
        </div>
        <CloseButton onClick={close} />
      </header>

      {/* Progress */}
      {!confirmed ? (
        <nav aria-label="Booking progress" className="shrink-0 border-b border-charcoal/12 px-5 md:px-10">
          <ol className="flex gap-5 overflow-x-auto py-3.5 md:gap-10">
            {STEPS.map((s, i) => {
              const done = i < stepIndex;
              const current = i === stepIndex;
              return (
                <li key={s.id} className="shrink-0">
                  <button
                    type="button"
                    disabled={!done}
                    onClick={() => goTo(s.id)}
                    aria-current={current ? "step" : undefined}
                    className={cn(
                      "eyebrow flex items-center gap-2.5 py-1",
                      current ? "text-charcoal" : done ? "text-charcoal/80 hover:text-charcoal" : "text-charcoal/50",
                      done && "cursor-pointer",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-6 items-center justify-center rounded-full border text-[0.6875rem] tracking-normal",
                        current ? "border-charcoal bg-charcoal text-ivory" : "border-current",
                      )}
                    >
                      {done ? <span aria-hidden>✓</span> : i + 1}
                    </span>
                    {s.label}
                    {done ? <span className="sr-only"> (completed — edit)</span> : null}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      ) : null}

      <div className="flex min-h-0 flex-1">
        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-8 md:px-10 md:py-10">
            <div data-step key={state.step}>
              {state.step === "stay" ? (
                <section aria-labelledby="step-stay">
                  <h3 id="step-stay" ref={stepHeading} tabIndex={-1} className="font-display text-h3 outline-none">
                    When would you like to stay?
                  </h3>
                  <p className="mt-2 text-small text-charcoal/80">
                    Open April to November · minimum {MIN_NIGHTS} nights · check-in from 15:00
                  </p>

                  {suite ? (
                    <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-terracotta pl-3 text-small">
                      Showing availability for {suite.name} {suite.accent}.
                      <button
                        type="button"
                        onClick={() => dispatch({ type: "suite", suite: undefined })}
                        className="font-medium underline underline-offset-4 hover:no-underline"
                      >
                        Show all suites
                      </button>
                    </p>
                  ) : null}

                  <div className="mt-8">
                    <DateRangeCalendar
                      checkIn={state.checkIn}
                      checkOut={state.checkOut}
                      today={today}
                      suite={state.suite}
                      onChange={(range) => {
                        dispatch({ type: "dates", ...range });
                        if (errors.stay) setErrors({});
                      }}
                    />
                  </div>

                  <dl className="mt-8 grid grid-cols-3 border-y border-charcoal/12 text-small" aria-live="polite">
                    <div className="py-4 pr-3">
                      <dt className="eyebrow text-charcoal/75">Check-in</dt>
                      <dd className="mt-1">{state.checkIn ? formatLong(state.checkIn) : "Select a date"}</dd>
                    </div>
                    <div className="border-l border-charcoal/12 px-3 py-4">
                      <dt className="eyebrow text-charcoal/75">Check-out</dt>
                      <dd className="mt-1">{state.checkOut ? formatLong(state.checkOut) : "Select a date"}</dd>
                    </div>
                    <div className="border-l border-charcoal/12 py-4 pl-3">
                      <dt className="eyebrow text-charcoal/75">Nights</dt>
                      <dd className="mt-1 font-display text-[1.75rem] leading-none tabular-nums">{nights || "—"}</dd>
                    </div>
                  </dl>

                  <fieldset className="mt-10">
                    <legend className="eyebrow text-charcoal/80">Guests</legend>
                    <div className="mt-2">
                      <GuestCounter
                        label="Adults"
                        singular="adult"
                        hint="Ages 12 and over"
                        value={state.adults}
                        min={1}
                        max={MAX_ADULTS}
                        onChange={(adults) => dispatch({ type: "guests", adults })}
                      />
                      <GuestCounter
                        label="Children"
                        singular="child"
                        hint="Under 12 · stay free"
                        value={state.children}
                        min={0}
                        max={MAX_CHILDREN}
                        onChange={(children) => dispatch({ type: "guests", children })}
                      />
                    </div>
                  </fieldset>

                  {errors.stay ? (
                    <p role="alert" className="mt-6 text-small text-terracotta-deep">
                      {errors.stay}
                    </p>
                  ) : null}
                </section>
              ) : null}

              {state.step === "suite" ? (
                <section aria-labelledby="step-suite">
                  <h3 id="step-suite" ref={stepHeading} tabIndex={-1} className="font-display text-h3 outline-none">
                    Choose your suite
                  </h3>
                  <p className="mt-2 text-small text-charcoal/80">
                    {state.checkIn && state.checkOut
                      ? `${formatLong(state.checkIn)} – ${formatLong(state.checkOut)} · ${guestsLabel(state.adults, state.children)}`
                      : null}
                  </p>
                  <div className="mt-8">
                    <SuiteOptions
                      state={state}
                      onSelect={(slug) => {
                        dispatch({ type: "suite", suite: slug });
                        if (errors.suite) setErrors({});
                      }}
                    />
                  </div>
                  {errors.suite ? (
                    <p role="alert" className="mt-6 text-small text-terracotta-deep">
                      {errors.suite}
                    </p>
                  ) : null}
                </section>
              ) : null}

              {state.step === "details" ? (
                <section aria-labelledby="step-details">
                  <h3 id="step-details" ref={stepHeading} tabIndex={-1} className="font-display text-h3 outline-none">
                    Your details
                  </h3>
                  <p className="mt-2 mb-8 text-small text-charcoal/80">
                    So we can prepare for your arrival. Fields marked optional can be left blank.
                  </p>
                  <GuestDetailsForm
                    guest={state.guest}
                    errors={errors.guest ?? {}}
                    onChange={(patch) => {
                      dispatch({ type: "guest", patch });
                      // Clear a field's error as soon as the guest edits it.
                      const field = Object.keys(patch)[0] as keyof GuestErrors;
                      if (errors.guest?.[field]) {
                        const rest = { ...errors.guest };
                        delete rest[field];
                        setErrors({ guest: rest });
                      }
                    }}
                  />
                  {errors.guest && Object.keys(errors.guest).length ? (
                    <p role="alert" className="mt-6 text-small text-terracotta-deep">
                      Please review the highlighted fields.
                    </p>
                  ) : null}
                </section>
              ) : null}

              {state.step === "review" ? (
                <section aria-labelledby="step-review">
                  <h3 id="step-review" ref={stepHeading} tabIndex={-1} className="font-display text-h3 outline-none">
                    Review your reservation
                  </h3>
                  <p className="mt-2 text-small text-charcoal/80">Nothing is charged — this is a demonstration.</p>

                  <dl className="mt-8 divide-y divide-charcoal/12 border-y border-charcoal/12">
                    {[
                      {
                        term: "Dates",
                        value: `${formatLong(state.checkIn!)} → ${formatLong(state.checkOut!)} · ${nights} nights`,
                        step: "stay" as const,
                      },
                      { term: "Guests", value: guestsLabel(state.adults, state.children), step: "stay" as const },
                      { term: "Suite", value: suite ? `${suite.name} ${suite.accent}` : "—", step: "suite" as const },
                      {
                        term: "Guest",
                        value: `${state.guest.firstName} ${state.guest.lastName} · ${state.guest.email}${
                          state.guest.phone ? ` · ${state.guest.phone}` : ""
                        }`,
                        step: "details" as const,
                      },
                      { term: "Arrival", value: state.guest.arrival, step: "details" as const },
                      ...(state.guest.requests
                        ? [{ term: "Requests", value: state.guest.requests, step: "details" as const }]
                        : []),
                    ].map((row) => (
                      <div key={row.term} className="grid grid-cols-[6.5rem_1fr_auto] items-baseline gap-4 py-4 text-small">
                        <dt className="eyebrow text-charcoal/75">{row.term}</dt>
                        <dd className="break-words">{row.value}</dd>
                        <dd>
                          <button
                            type="button"
                            onClick={() => goTo(row.step)}
                            className="text-ui font-medium underline underline-offset-4 hover:no-underline"
                          >
                            Edit<span className="sr-only"> {row.term.toLowerCase()}</span>
                          </button>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {quote ? (
                    <div className="mt-8 flex items-baseline justify-between border-b border-charcoal/12 pb-6">
                      <p className="eyebrow text-charcoal/80">Total for your stay</p>
                      <p className="font-display text-[2.5rem] leading-none tabular-nums">{eur.format(quote.total)}</p>
                    </div>
                  ) : null}

                  <div className="mt-8 space-y-2 text-small text-charcoal/80">
                    <p>
                      <strong className="font-semibold text-charcoal">Cancellation:</strong> free until 14 days before
                      arrival (illustrative policy).
                    </p>
                    <p>
                      <strong className="font-semibold text-charcoal">Payment:</strong> none — this demonstration does
                      not collect card details.
                    </p>
                  </div>
                </section>
              ) : null}

              {confirmed ? (
                <Confirmation
                  state={state}
                  suite={suite}
                  quote={quote}
                  headingRef={confirmHeading}
                  onClose={close}
                  onRestart={restart}
                />
              ) : null}
            </div>
          </div>

          {/* Mobile summary sheet */}
          {!confirmed && summaryOpen ? (
            <div id="booking-summary-sheet" className="max-h-[50dvh] shrink-0 overflow-y-auto border-t border-charcoal/12 bg-linen lg:hidden">
              <BookingSummary state={state} suite={suite} quote={quote} />
            </div>
          ) : null}

          {/* Action bar */}
          {!confirmed ? (
            <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-charcoal/12 bg-ivory px-5 py-3.5 md:px-10 md:py-5">
              <button
                type="button"
                onClick={() => setSummaryOpen((v) => !v)}
                aria-expanded={summaryOpen}
                aria-controls="booking-summary-sheet"
                className="flex flex-col items-start text-left lg:hidden"
              >
                <span className="eyebrow text-charcoal/75">{summaryOpen ? "Hide summary" : "View summary"}</span>
                <span className="font-display text-[1.5rem] leading-tight tabular-nums">
                  {quote ? eur.format(quote.total) : "—"}
                </span>
              </button>
              <p className="eyebrow hidden text-charcoal/75 lg:block">Demonstration · no payment is taken</p>

              <div className="flex items-center gap-2 sm:gap-4">
                {stepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={back}
                    className="h-12 px-3 text-ui font-medium underline-offset-4 hover:underline"
                  >
                    Back
                  </button>
                ) : null}
                <Button onClick={next} className="px-5 sm:px-7">
                  <span className="sm:hidden">{state.step === "review" ? "Confirm" : "Continue"}</span>
                  <span className="hidden sm:inline">{CONTINUE_LABEL[state.step as Exclude<Step, "confirmed">]}</span>
                </Button>
              </div>
            </footer>
          ) : null}
        </div>

        {/* Desktop summary */}
        {!confirmed ? (
          <aside aria-label="Reservation summary" className="hidden w-[23rem] shrink-0 overflow-y-auto border-l border-charcoal/12 bg-linen lg:block">
            <BookingSummary state={state} suite={suite} quote={quote} />
          </aside>
        ) : null}
      </div>
    </Modal>
  );
}
