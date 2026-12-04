import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/cn";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  /** Opens in a new tab with the appropriate rel + screen-reader hint. */
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

/**
 * Quiet editorial link: a hairline that draws on hover and a drifting arrow.
 * Internal routes use next/link for client-side navigation.
 */
export function TextLink({ href, children, className, tone = "dark", external, ...rest }: TextLinkProps) {
  const classes = cn(
    "group relative inline-flex items-center gap-2.5 py-1.5 text-ui font-medium tracking-[0.01em]",
    tone === "light" ? "text-ivory" : "text-charcoal",
    className,
  );

  const inner = (
    <>
      <span className="relative">
        {children}
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
        <span
          aria-hidden
          className={cn(
            "absolute -bottom-0.5 left-0 h-px w-full",
            tone === "light" ? "bg-ivory/50" : "bg-charcoal/40",
          )}
        />
        <span
          aria-hidden
          className={cn(
            "absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-silk group-hover:scale-x-100 group-focus-visible:scale-x-100",
            tone === "light" ? "bg-ivory" : "bg-terracotta",
          )}
        />
      </span>
      <span
        aria-hidden
        className="inline-block transition-transform duration-700 ease-silk group-hover:translate-x-1.5"
      >
        {external ? "↗" : "→"}
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {inner}
      </a>
    );
  }

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {inner}
    </a>
  );
}
