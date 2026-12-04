import { ViewTransition, type ReactNode } from "react";

import type { SiteImage } from "@/lib/images";
import { Reveal } from "@/components/animations/Reveal";
import { RevealText } from "@/components/animations/RevealText";
import { HeroBackdrop } from "./HeroBackdrop";

type SplitHeroProps = {
  image: SiteImage;
  eyebrow: string;
  lines: ReactNode[];
  intro?: string;
  /** Facts row under the intro, e.g. size / guests / rate. */
  meta?: { label: string; value: string }[];
  children?: ReactNode;
  /** Shared-element name so a matching card image can morph into this hero. */
  transitionName?: string;
};

/**
 * Hero for inner pages: a dark editorial panel beside a photograph. Keeps the
 * transparent navigation legible and avoids over-enlarging smaller photos.
 */
export function SplitHero({ image, eyebrow, lines, intro, meta, children, transitionName }: SplitHeroProps) {
  return (
    <section className="on-dark relative grid bg-charcoal text-ivory lg:min-h-[max(80svh,42rem)] lg:grid-cols-2">
      <div className="relative h-[48svh] min-h-[20rem] overflow-hidden md:h-[52svh] lg:order-2 lg:h-auto">
        {transitionName ? (
          <ViewTransition name={transitionName} share="morph" default="none">
            <div className="absolute inset-0">
              <HeroBackdrop image={image} overlay={false} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </ViewTransition>
        ) : (
          <HeroBackdrop image={image} overlay={false} sizes="(min-width: 1024px) 50vw, 100vw" />
        )}
        {/* Keeps the transparent navigation legible over bright photographs. */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-charcoal/60 to-transparent lg:h-44" />
      </div>

      <div className="relative flex flex-col justify-end px-[var(--gutter)] pt-10 pb-[clamp(2.75rem,7vh,5rem)] md:pt-12 lg:pt-[calc(var(--nav-height)+2.5rem)] lg:pr-[clamp(2rem,5vw,5rem)]">
        <Reveal trigger="load" delay={0.4} as="p" className="eyebrow mb-5 text-ivory/90">
          {eyebrow}
        </Reveal>
        <RevealText as="h1" trigger="load" delay={0.5} className="font-display text-[clamp(3rem,5.4vw,5.75rem)] leading-[0.94]" lines={lines} />
        {intro ? (
          <Reveal trigger="load" delay={0.95} as="p" className="mt-6 max-w-md text-lead text-ivory/95">
            {intro}
          </Reveal>
        ) : null}
        {meta ? (
          <Reveal trigger="load" delay={1.05} as="ul" stagger={0.08} className="mt-8 grid max-w-xl grid-cols-3 border-t border-ivory/25">
            {meta.map((m) => (
              <li key={m.label} className="border-r border-ivory/25 py-3.5 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4">
                <p className="eyebrow text-ivory/80">{m.label}</p>
                <p className="mt-1.5 font-display text-[1.375rem] leading-tight lining-nums">{m.value}</p>
              </li>
            ))}
          </Reveal>
        ) : null}
        {children ? (
          <Reveal trigger="load" delay={1.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {children}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
