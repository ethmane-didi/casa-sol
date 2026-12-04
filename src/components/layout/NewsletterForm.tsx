"use client";

import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";

/** Demo newsletter sign-up — validates locally; nothing is sent anywhere. */
export function NewsletterForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "done">("idle");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;
    event.currentTarget.reset();
    setStatus("done");
  };

  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-md" aria-describedby={`${id}-note`}>
      <label htmlFor={`${id}-email`} className="eyebrow text-ivory/75">
        Email address
      </label>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          onChange={() => status === "done" && setStatus("idle")}
          className="h-12 w-full flex-1 rounded-none border-0 border-b border-ivory/40 bg-transparent px-0 text-ivory transition-colors duration-500 outline-none focus:border-ivory focus-visible:outline-none"
        />
        <Button type="submit" tone="light">
          Subscribe
        </Button>
      </div>
      <p id={`${id}-note`} className="mt-4 text-small text-ivory/70" aria-live="polite">
        {status === "done"
          ? "Thank you — you're on the list. (Demo only: no email was sent or stored.)"
          : "A few letters a year. Demo form — no data is collected."}
      </p>
    </form>
  );
}
