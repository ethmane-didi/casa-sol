import { amenities } from "@/lib/amenities";
import { experienceGallery } from "@/lib/images";
import { GalleryTrigger } from "@/components/gallery/GalleryTrigger";
import { Reveal } from "@/components/animations/Reveal";
import { RevealText } from "@/components/animations/RevealText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AmenitiesGrid } from "./AmenitiesGrid";

/**
 * The dark chapter of the page: the promise ("Make time for yourself") and
 * the six ways to keep it — pool, spa, rooftop, table, terrace, suite.
 */
export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="on-dark section-y relative overflow-hidden bg-charcoal text-ivory"
    >
      <div className="container-x">
        <SectionHeading index="03" label="The art of doing nothing" aside="Six ways to slow down" tone="light" />

        <div className="mx-auto mt-[var(--space-head)] max-w-4xl text-center">
          <RevealText
            id="experience-title"
            className="font-display text-h1"
            lines={["Make time", <em key="self" className="italic">for yourself.</em>]}
          />
          <Reveal as="p" delay={0.25} className="mx-auto mt-6 max-w-md text-lead text-ivory/85">
            Unhurried swims. Olive-scented air. The luxury of simply being.
          </Reveal>
        </div>

        <div className="mt-[clamp(3rem,5vw,4.5rem)]">
          <AmenitiesGrid amenities={amenities} />
        </div>

        <Reveal className="mt-[clamp(3rem,5.5vw,4.75rem)] flex justify-center border-t border-ivory/15 pt-8">
          <GalleryTrigger images={experienceGallery} tone="light">
            View the gallery
          </GalleryTrigger>
        </Reveal>
      </div>
    </section>
  );
}
