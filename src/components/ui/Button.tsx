import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/cn";

type Tone = "light" | "dark";

type BaseProps = {
  children: ReactNode;
  tone?: Tone;
  size?: "md" | "lg";
  className?: string;
};

type ButtonAsLink = BaseProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "className" | "children">;
type ButtonAsButton = BaseProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

const toneClasses: Record<Tone, { root: string; fill: string }> = {
  light: {
    // A faint frosted backing keeps the label legible over bright photography.
    root: "border-ivory/85 bg-charcoal/20 text-ivory backdrop-blur-[3px] hover:text-charcoal focus-visible:text-charcoal hover:border-ivory",
    fill: "bg-ivory",
  },
  dark: {
    root: "border-charcoal/55 text-charcoal hover:text-ivory focus-visible:text-ivory hover:border-charcoal",
    fill: "bg-charcoal",
  },
};

/**
 * Hairline-bordered button with a rising fill and a rolling label.
 * Renders an anchor when `href` is supplied.
 */
export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { children, tone = "dark", size = "md", className, ...rest } = props;
  const t = toneClasses[tone];

  const classes = cn(
    "group relative isolate inline-flex items-center justify-center overflow-hidden border font-sans font-medium tracking-[0.02em] whitespace-nowrap",
    "transition-[color,border-color] duration-700 ease-silk",
    size === "lg" ? "h-14 px-9 text-[0.9375rem]" : "h-12 px-6 text-ui md:h-[3.375rem]",
    t.root,
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 translate-y-[101%] transition-transform duration-700 ease-silk group-hover:translate-y-0 group-focus-visible:translate-y-0",
          t.fill,
        )}
      />
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-700 ease-silk group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-700 ease-silk group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as Omit<ButtonAsLink, keyof BaseProps>;
    if (href.startsWith("/")) {
      return (
        <Link href={href} {...anchorProps} className={classes}>
          {inner}
        </Link>
      );
    }
    return (
      <a href={href} {...anchorProps} className={classes}>
        {inner}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof BaseProps>;
  return (
    <button type="button" {...buttonProps} className={classes}>
      {inner}
    </button>
  );
}
