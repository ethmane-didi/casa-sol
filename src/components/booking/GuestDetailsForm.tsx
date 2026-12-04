"use client";

import { useId, type ReactNode } from "react";

import type { GuestDetails, GuestErrors } from "@/lib/booking";
import { cn } from "@/lib/cn";

const ARRIVALS = ["14:00 – 16:00", "16:00 – 18:00", "18:00 – 20:00", "After 20:00", "Not sure yet"];

const inputClass =
  "mt-2 h-12 w-full rounded-none border-0 border-b bg-transparent px-0 text-charcoal outline-none transition-colors duration-300 focus:border-charcoal focus-visible:outline-none";

function Field({
  id,
  label,
  optional,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow block text-charcoal/80">
        {label}
        {optional ? <span className="ml-2 tracking-normal normal-case text-charcoal/70">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-small text-terracotta-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Guest contact details with inline, field-level validation messages. */
export function GuestDetailsForm({
  guest,
  errors,
  onChange,
}: {
  guest: GuestDetails;
  errors: GuestErrors;
  onChange: (patch: Partial<GuestDetails>) => void;
}) {
  const uid = useId();
  const id = (name: keyof GuestDetails) => `${uid}-${name}`;
  const a11y = (name: keyof GuestDetails) => ({
    id: id(name),
    name,
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });
  const border = (name: keyof GuestDetails) => (errors[name] ? "border-terracotta-deep" : "border-charcoal/30");

  return (
    <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <Field id={id("firstName")} label="First name" error={errors.firstName}>
        <input
          {...a11y("firstName")}
          autoComplete="given-name"
          value={guest.firstName}
          onChange={(e) => onChange({ firstName: e.target.value })}
          className={cn(inputClass, border("firstName"))}
        />
      </Field>
      <Field id={id("lastName")} label="Last name" error={errors.lastName}>
        <input
          {...a11y("lastName")}
          autoComplete="family-name"
          value={guest.lastName}
          onChange={(e) => onChange({ lastName: e.target.value })}
          className={cn(inputClass, border("lastName"))}
        />
      </Field>
      <Field id={id("email")} label="Email" error={errors.email}>
        <input
          {...a11y("email")}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={guest.email}
          onChange={(e) => onChange({ email: e.target.value })}
          className={cn(inputClass, border("email"))}
        />
      </Field>
      <Field id={id("phone")} label="Phone" optional error={errors.phone}>
        <input
          {...a11y("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={guest.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          className={cn(inputClass, border("phone"))}
        />
      </Field>
      <Field id={id("arrival")} label="Estimated arrival">
        <select
          {...a11y("arrival")}
          value={guest.arrival}
          onChange={(e) => onChange({ arrival: e.target.value })}
          className={cn(inputClass, border("arrival"))}
        >
          {ARRIVALS.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </Field>
      <Field id={id("requests")} label="Special requests" optional error={errors.requests} className="sm:col-span-2">
        <textarea
          {...a11y("requests")}
          rows={3}
          maxLength={600}
          value={guest.requests}
          onChange={(e) => onChange({ requests: e.target.value })}
          placeholder="Celebrations, dietary needs, a late check-out…"
          className={cn(inputClass, "h-auto resize-none py-3 placeholder:text-charcoal/55", border("requests"))}
        />
        <p className="mt-1 text-right text-note text-charcoal/70 tabular-nums">{guest.requests.length} / 500</p>
      </Field>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-4">
          <input
            {...a11y("acknowledge")}
            type="checkbox"
            checked={guest.acknowledge}
            onChange={(e) => onChange({ acknowledge: e.target.checked })}
            className="mt-1 size-5 shrink-0 accent-charcoal"
          />
          <span className="text-small text-charcoal/85">
            I understand this is a <strong className="font-semibold">demonstration</strong>: no reservation
            is made, no payment is taken and my details are not stored or sent.
          </span>
        </label>
        {errors.acknowledge ? (
          <p id={`${id("acknowledge")}-error`} className="mt-2 text-small text-terracotta-deep">
            {errors.acknowledge}
          </p>
        ) : null}
      </div>
    </div>
  );
}
