import { islandFacts } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal } from "@/components/animations/Reveal";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Valldemossa%2C%20Mallorca";

export function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="section-y bg-linen">
      <div className="container-x">
        <SectionHeading index="05" label="Our corner of Mallorca" aside="The Balearic Islands, Spain" />

        <div className="grid-12 mt-[var(--space-head)] gap-y-12">
          <figure className="col-span-4 md:col-span-8 lg:col-span-7">
            <RevealImage
              image={images.location}
              sizes="(min-width: 1024px) 52vw, 92vw"
              className="aspect-[3/2] w-full"
              from="right"
              parallax={8}
            />
            <Reveal as="figcaption" className="eyebrow mt-4 text-charcoal/75">
              Between mountains and the Mediterranean.
            </Reveal>
          </figure>

          <div className="col-span-4 self-center md:col-span-6 md:col-start-2 lg:col-span-4 lg:col-start-9">
            <RevealText
              id="location-title"
              className="font-display text-h2"
              lines={["An island", <em key="apart" className="italic">apart.</em>]}
            />
            <Reveal stagger={0.12} className="mt-7 space-y-6 text-charcoal/85 md:mt-8">
              <p>
                Hidden coves. Ancient olive terraces. Villages that still move to their own rhythm.
                This is the Mallorca we love — and the one we invite you to discover.
              </p>
              <div>
                <TextLink href={MAP_URL} external>
                  Explore the island
                </TextLink>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal
          as="ul"
          stagger={0.1}
          className="mt-[var(--space-block)] grid grid-cols-1 border-t border-charcoal/15 sm:grid-cols-3"
        >
          {islandFacts.map((fact) => (
            <li
              key={fact.label}
              className="flex items-baseline gap-4 border-b border-charcoal/15 py-5 sm:block sm:border-b-0 sm:py-7 sm:pr-6"
            >
              <p className="font-display text-[clamp(2.5rem,3.8vw,3.5rem)] leading-none lining-nums">
                {fact.value}
                {fact.unit ? <span className="ml-1.5 text-[0.45em] italic">{fact.unit}</span> : null}
              </p>
              <p className="eyebrow text-charcoal/75 sm:mt-3">{fact.label}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
