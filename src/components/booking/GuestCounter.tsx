"use client";

import { useId } from "react";

type GuestCounterProps = {
  label: string;
  /** Singular noun for button labels, e.g. "child". */
  singular: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

/** Stepper for a guest count, announced to assistive technology. */
export function GuestCounter({ label, singular, hint, value, min, max, onChange }: GuestCounterProps) {
  const id = useId();
  const noun = label.toLowerCase();

  return (
    <div className="flex items-center justify-between gap-6 border-b border-charcoal/12 py-4">
      <div>
        <p id={id} className="font-medium">
          {label}
        </p>
        {hint ? <p className="text-small text-charcoal/75">{hint}</p> : null}
      </div>
      <div role="group" aria-labelledby={id} className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => onChange(value - 1)}
          disabled={value <= min}
          aria-label={`Remove one ${singular}`}
          className="flex size-10 items-center justify-center border border-charcoal/25 text-lg transition-colors hover:border-charcoal disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span aria-hidden>−</span>
        </button>
        <output aria-live="polite" aria-label={`${value} ${noun}`} className="w-5 text-center text-lg tabular-nums">
          {value}
        </output>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          disabled={value >= max}
          aria-label={`Add one ${singular}`}
          className="flex size-10 items-center justify-center border border-charcoal/25 text-lg transition-colors hover:border-charcoal disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span aria-hidden>+</span>
        </button>
      </div>
    </div>
  );
}
