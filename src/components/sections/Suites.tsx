import Link from "next/link";
import { ViewTransition } from "react";

import { eur } from "@/lib/booking";
import { suiteHref, suites, suiteTitle } from "@/lib/suites";
import { cn } from "@/lib/cn";
import { BookingTrigger } from "@/components/booking/BookingTrigger";
import { Reveal } from "@/components/animations/Reveal";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

/** Editorial stagger: each suite sits at its own height on the grid. */
const placement = [
  "md:col-span-4 lg:col-span-4",
  "ml-[14%] md:ml-0 md:col-span-4 md:mt-[16%] lg:col-span-4 lg:mt-[18%]",
  "md:col-span-4 md:col-start-3 lg:col-span-4 lg:col-start-auto lg:mt-[7%]",
];

export function Suites() {
  return (
    <section id="suites" aria-labelledby="suites-title" className="section-y bg-linen">
      <div className="container-x">
        <SectionHeading index="02" label="Rooms & suites" aside="Three suites. One pace." />

        <div className="grid-12 mt-[var(--space-head)] gap-y-8 lg:items-end">
          <RevealText
            id="suites-title"
            className="col-span-4 font-display text-h2 md:col-span-6 lg:col-span-7"
            lines={["Stay a little", <em key="longer" className="pl-[1.35em] italic">longer.</em>]}
          />
          <Reveal
            stagger={0.12}
            className="col-span-4 space-y-6 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:pb-3"
          >
            <p className="text-charcoal/85">
              Three suites, each with its own light and its own view. Linen, limestone and nothing
              you don&apos;t need.
            </p>
            <div>
              <BookingTrigger variant="link">Check availability</BookingTrigger>
            </div>
          </Reveal>
        </div>

        <ul className="dim-siblings grid-12 mt-[var(--space-block)] gap-y-14 md:gap-y-16">
          {suites.map((suite, i) => (
            <li key={suite.slug} className={cn("col-span-4", placement[i])}>
              <article className="group" aria-labelledby={`suite-${suite.slug}`}>
                <Link href={suiteHref(suite)} tabIndex={-1} aria-hidden className="relative block">
                  {/* Shares its identity with the suite page hero: the photo morphs on navigation. */}
                  <ViewTransition name={`suite-photo-${suite.slug}`} share="morph" default="none">
                    <RevealImage
                      image={suite.image}
                      sizes="(min-width: 1024px) 29vw, (min-width: 768px) 46vw, 88vw"
                      className="aspect-[4/5] w-full"
                      delay={i * 0.12}
                      mediaClassName="transition-[scale,filter] duration-[1600ms] ease-silk brightness-[0.97] group-hover:scale-[1.06] group-hover:brightness-100"
                    />
                  </ViewTransition>
                  <Reveal
                    as="span"
                    delay={0.9 + i * 0.12}
                    className="eyebrow pointer-events-none absolute top-4 left-4 text-ivory"
                  >
                    <span aria-hidden>{suite.numeral}</span>
                  </Reveal>
                  <span
                    aria-hidden
                    className="eyebrow absolute right-4 bottom-4 translate-y-2 bg-ivory px-3 py-2 text-charcoal opacity-0 transition-[opacity,translate] duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    View suite
                  </span>
                </Link>

                <Reveal className="mt-5 md:mt-6">
                  <div className="flex items-baseline justify-between gap-4 border-b border-charcoal/15 pb-4">
                    <h3 id={`suite-${suite.slug}`} className="font-display text-h3">
                      <Link href={suiteHref(suite)} className="transition-colors duration-500 hover:text-charcoal/75">
                        {suite.name} <em className="italic">{suite.accent}</em>
                      </Link>
                    </h3>
                    <p className="text-small whitespace-nowrap text-charcoal/80">
                      From {eur.format(suite.rate)}
                      <span className="sr-only"> per night</span>
                      <span aria-hidden className="text-charcoal/70"> / night</span>
                    </p>
                  </div>
                  <p className="mt-4 max-w-[26rem] text-small text-charcoal/80">{suite.summary}</p>
                  <ul className="eyebrow mt-4 flex flex-wrap gap-x-2 text-charcoal/75">
                    {suite.highlights.map((d, j) => (
                      <li key={d} className="flex gap-2">
                        {j > 0 ? <span aria-hidden>·</span> : null}
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
                    <TextLink href={suiteHref(suite)}>
                      View suite<span className="sr-only"> — {suiteTitle(suite)}</span>
                    </TextLink>
                    <BookingTrigger variant="link" suite={suite.slug}>
                      Reserve<span className="sr-only"> {suiteTitle(suite)}</span>
                    </BookingTrigger>
                  </div>
                </Reveal>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
