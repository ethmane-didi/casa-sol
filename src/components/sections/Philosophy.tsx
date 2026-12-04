import { images } from "@/lib/images";
import { Reveal } from "@/components/animations/Reveal";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="bg-ivory py-[calc(var(--space-section)*0.8)]">
      <div className="container-x">
        <SectionHeading index="01" label="The Casa Sol way" aside="Less, but better." />

        <div className="grid-12 mt-[var(--space-head)] gap-y-12">
          <figure className="col-span-4 mr-[16%] md:col-span-4 md:mr-0 lg:col-span-4 lg:col-start-2">
            <RevealImage
              image={images.philosophy}
              sizes="(min-width: 1024px) 29vw, (min-width: 768px) 46vw, 84vw"
              className="aspect-[4/5] w-full"
              parallax={6}
            />
            <Reveal as="figcaption" className="eyebrow mt-4 text-charcoal/75">
              A house. A garden. A different pace.
            </Reveal>
          </figure>

          <div className="col-span-4 self-center md:col-span-4 md:pl-[8%] lg:col-span-5 lg:col-start-7 lg:pl-0">
            <RevealText
              id="philosophy-title"
              className="font-display text-h2"
              lines={["A slower", <em key="live" className="italic">way to live.</em>]}
            />
            <Reveal stagger={0.12} className="mt-7 max-w-[35rem] space-y-5 text-charcoal/85 md:mt-8">
              <p>
                Beyond the olive groves, a quieter Mallorca awaits. A sun-warmed house, thoughtfully
                restored. A place to do less, and feel a little more.
              </p>
              <p>
                Here, days follow the light. Mornings linger, the table is always set, and there is
                nowhere else you need to be.
              </p>
              <div className="pt-3">
                <TextLink href="#suites">Explore the suites</TextLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
