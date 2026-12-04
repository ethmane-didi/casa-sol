import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { eur } from "@/lib/booking";
import { SUITE_SLUGS, suiteBySlug, suiteHref, suites, suiteTitle } from "@/lib/suites";
import { BookingTrigger } from "@/components/booking/BookingTrigger";
import { Gallery } from "@/components/gallery/Gallery";
import { Reveal } from "@/components/animations/Reveal";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";
import { PageTransition } from "@/components/animations/PageTransition";
import { SunMotif } from "@/components/animations/SunMotif";
import { SplitHero } from "@/components/sections/SplitHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function generateStaticParams() {
  return SUITE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/suites/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const suite = suiteBySlug(slug);
  if (!suite) return {};
  const title = suiteTitle(suite);
  return {
    title,
    description: `${suite.tagline} ${suite.specs.size} m² · ${suite.capacity.note}. From ${eur.format(suite.rate)} per night.`,
    alternates: { canonical: suiteHref(suite) },
    openGraph: { title: `${title} — Casa Sol`, description: suite.tagline, url: suiteHref(suite) },
  };
}

export default async function SuitePage({ params }: PageProps<"/suites/[slug]">) {
  const { slug } = await params;
  const suite = suiteBySlug(slug);
  if (!suite) notFound();

  const title = suiteTitle(suite);
  const others = suites.filter((s) => s.slug !== suite.slug);
  const specs = [
    { term: "Size", value: `${suite.specs.size} m²` },
    { term: "Bed", value: suite.specs.bed },
    { term: "View", value: suite.specs.view },
    { term: "Bathroom", value: suite.specs.bathroom },
    { term: "Setting", value: suite.specs.setting },
    { term: "Guests", value: suite.capacity.note },
  ];

  return (
    <PageTransition>
    <main id="main" tabIndex={-1} className="outline-none">
      <SplitHero
        image={suite.image}
        transitionName={`suite-photo-${suite.slug}`}
        eyebrow={`Suite ${suite.numeral} · Casa Sol`}
        lines={[suite.name, <em key="accent" className="italic">{suite.accent}</em>]}
        intro={suite.tagline}
        meta={[
          { label: "Size", value: `${suite.specs.size} m²` },
          { label: "Guests", value: `Up to ${suite.capacity.guests}` },
          { label: "From", value: `${eur.format(suite.rate)}` },
        ]}
      >
        <BookingTrigger tone="light" suite={suite.slug}>
          Reserve this suite
        </BookingTrigger>
        <TextLink href="#gallery" tone="light">
          View the gallery
        </TextLink>
      </SplitHero>

      {/* Story & specifications */}
      <section aria-labelledby="suite-story" className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading index={suite.numeral} label="The suite" aside={suite.specs.view} />
          <div className="grid-12 mt-[var(--space-head)] gap-y-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <RevealText
                id="suite-story"
                className="font-display text-[clamp(2.5rem,4.4vw,4.5rem)] leading-[0.96]"
                lines={[suite.headline[0], <em key="h" className="italic">{suite.headline[1]}</em>]}
              />
              <Reveal stagger={0.12} className="mt-8 max-w-[36rem] space-y-5 text-charcoal/85">
                {suite.story.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </Reveal>
            </div>

            <Reveal className="col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9">
              <div className="border border-charcoal/15 p-6 md:p-7">
                <p className="eyebrow text-charcoal/75">Specifications</p>
                <dl className="mt-5 divide-y divide-charcoal/12 border-y border-charcoal/12 text-small">
                  {specs.map((s) => (
                    <div key={s.term} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                      <dt className="text-charcoal/75">{s.term}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <p className="eyebrow text-charcoal/75">Nightly rate</p>
                  <p>
                    <span className="text-small text-charcoal/75">from </span>
                    <span className="font-display text-[2rem] leading-none lining-nums">{eur.format(suite.rate)}</span>
                  </p>
                </div>
                <p className="mt-2 text-right text-note text-charcoal/75">
                  Breakfast included · rates vary by season · illustrative pricing
                </p>
                <BookingTrigger suite={suite.slug} className="mt-6 w-full">
                  Check availability
                </BookingTrigger>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section aria-labelledby="suite-amenities" className="section-y bg-linen">
        <div className="container-x grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <SectionHeading label="In the suite" />
            <h2 id="suite-amenities" className="mt-7 font-display text-[clamp(2.125rem,3vw,2.875rem)] leading-[1.04]">
              Everything you need, <em className="italic">nothing you don&apos;t.</em>
            </h2>
          </div>
          <Reveal
            as="ul"
            stagger={0.06}
            className="col-span-4 grid border-t border-charcoal/15 sm:grid-cols-2 sm:gap-x-[var(--col-gap)] md:col-span-8 lg:col-span-7 lg:col-start-6"
          >
            {suite.amenities.map((a, i) => (
              <li key={a} className="flex items-baseline gap-4 border-b border-charcoal/15 py-3.5">
                <span className="eyebrow w-6 text-charcoal/70 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>{a}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" aria-labelledby="suite-gallery" className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading label="Gallery" aside={`${suite.gallery.length} photographs`} />
          <h2 id="suite-gallery" className="sr-only">
            {title} gallery
          </h2>
          <div className="mt-[var(--space-head)]">
            <Gallery images={suite.gallery} />
          </div>
        </div>
      </section>

      {/* Other suites */}
      <section aria-labelledby="other-suites" className="section-y bg-linen">
        <div className="container-x">
          <SectionHeading label="Also at Casa Sol" />
          <h2 id="other-suites" className="sr-only">
            Other suites
          </h2>
          <ul className="grid-12 mt-[var(--space-head)] gap-y-12">
            {others.map((other, i) => (
              <li key={other.slug} className={i === 0 ? "col-span-4 mr-[10%] md:mr-0 md:col-span-4 lg:col-span-4 lg:col-start-2" : "col-span-4 ml-[10%] md:ml-0 md:col-span-4 lg:col-span-4 lg:col-start-8 lg:mt-16"}>
                <Link href={suiteHref(other)} className="group block">
                  <RevealImage
                    image={other.image}
                    sizes="(min-width: 1024px) 29vw, (min-width: 768px) 46vw, 84vw"
                    className="aspect-[4/5] w-full"
                    mediaClassName="transition-transform duration-[1600ms] ease-silk group-hover:scale-[1.05]"
                  />
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-charcoal/15 pb-4">
                    <p className="font-display text-h3">
                      {other.name} <em className="italic">{other.accent}</em>
                    </p>
                    <p className="text-small whitespace-nowrap text-charcoal/80">From {eur.format(other.rate)} / night</p>
                  </div>
                  <p className="mt-3 inline-flex items-center gap-2.5 text-ui font-medium">
                    <span className="border-b border-charcoal/40 pb-0.5 transition-colors duration-500 group-hover:border-terracotta">View suite</span>
                    <span aria-hidden className="transition-transform duration-700 ease-silk group-hover:translate-x-1.5">→</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="suite-cta" className="on-dark section-y relative overflow-hidden bg-olive-deep text-ivory">
        <SunMotif className="top-[10%] -right-[20vw] w-[min(70vw,52rem)]" />
        <div className="container-x relative">
          <RevealText
            id="suite-cta"
            className="font-display text-[clamp(3rem,7vw,7rem)] leading-[0.92]"
            lines={["Reserve", <em key="t" className="italic">{title}.</em>]}
          />
          <Reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <BookingTrigger tone="light" size="lg" suite={suite.slug}>
              Check availability
            </BookingTrigger>
            <p className="eyebrow">Demonstration booking · no payment taken</p>
          </Reveal>
        </div>
      </section>
    </main>
    </PageTransition>
  );
}
