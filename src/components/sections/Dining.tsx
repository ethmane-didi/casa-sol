import { images } from "@/lib/images";
import { Reveal } from "@/components/animations/Reveal";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export function Dining() {
  return (
    <section id="dining" aria-labelledby="dining-title" className="bg-ivory py-[calc(var(--space-section)*0.8)]">
      <div className="container-x grid-12 gap-y-14">
        <div className="col-span-4 md:col-span-6 lg:col-span-5">
          <SectionHeading index="04" label="At our table" />
          <RevealText
            id="dining-title"
            className="mt-[var(--space-head)] font-display text-[clamp(2.625rem,4.8vw,4.75rem)] leading-[0.98]"
            lines={[<span key="r">Rooted <em className="italic">in the</em></span>, "Mediterranean."]}
          />
          <Reveal stagger={0.12} className="mt-7 max-w-[30rem] space-y-6 text-charcoal/85 md:mt-8">
            <p>
              From the first pressed olive oil to the last glass of local wine, every flavour belongs
              to this island. Seasonal, simple, and made to be shared.
            </p>
            <div>
              <TextLink href="/dining">A taste of Casa Sol</TextLink>
            </div>
          </Reveal>

          <figure className="mt-[clamp(2.5rem,4vw,3.25rem)] ml-auto w-[58%] md:ml-0 md:w-[48%] lg:w-[50%]">
            <RevealImage
              image={images.diningPlate}
              sizes="(min-width: 1024px) 20vw, (min-width: 768px) 38vw, 55vw"
              className="aspect-[33/28] w-full"
              from="left"
              delay={0.15}
            />
            <Reveal as="figcaption" className="eyebrow mt-4 text-charcoal/75">
              Fresh from the finca.
            </Reveal>
          </figure>
        </div>

        <figure className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-8">
          <RevealImage
            image={images.diningTable}
            sizes="(min-width: 1024px) 37vw, (min-width: 768px) 70vw, 90vw"
            className="aspect-[4/5] w-full"
            parallax={7}
          />
          <Reveal as="figcaption" className="eyebrow mt-4 text-charcoal/75">
            Long lunches. Late conversations.
          </Reveal>
        </figure>
      </div>
    </section>
  );
}
