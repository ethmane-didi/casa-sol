"use client";

import type { MouseEvent, ReactNode } from "react";

import type { SuiteSlug } from "@/lib/suites";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { useBooking } from "./BookingProvider";

type BookingTriggerProps = {
  children: ReactNode;
  /** Preselect a suite in the booking flow. */
  suite?: SuiteSlug;
  variant?: "button" | "link" | "plain";
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
  /** Runs before the dialog opens (e.g. to close the mobile menu). */
  onOpen?: () => void;
};

/**
 * Every "Book / Reserve" CTA on the site. Renders a real link to the booking
 * section (works without JavaScript) that opens the booking dialog when
 * JavaScript is available.
 */
export function BookingTrigger({
  children,
  suite,
  variant = "button",
  tone = "dark",
  size = "md",
  className,
  onOpen,
}: BookingTriggerProps) {
  const { open } = useBooking();

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onOpen?.();
    open({ suite });
  };

  const shared = {
    href: "/#booking",
    onClick,
    "aria-haspopup": "dialog" as const,
    "data-smooth-scroll": "off",
  };

  if (variant === "button") {
    return (
      <Button {...shared} tone={tone} size={size} className={className}>
        {children}
      </Button>
    );
  }
  if (variant === "link") {
    return (
      <TextLink {...shared} tone={tone} className={className}>
        {children}
      </TextLink>
    );
  }
  return (
    <a {...shared} className={className}>
      {children}
    </a>
  );
}
