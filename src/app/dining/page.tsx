import type { Metadata } from "next";

import { diningGallery, images } from "@/lib/images";
import { menu } from "@/lib/menu";
import { site } from "@/lib/site";
import { BookingTrigger } from "@/components/booking/BookingTrigger";
import { DiningMenu } from "@/components/dining/DiningMenu";
import { Gallery } from "@/components/gallery/Gallery";
import { Reveal } from "@/components/animations/Reveal";
import { RevealImage } from "@/components/animations/RevealImage";
import { RevealText } from "@/components/animations/RevealText";
import { PageTransition } from "@/components/animations/PageTransition";
import { SplitHero } from "@/components/sections/SplitHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Breakfast in the garden, long lunches beneath the olive tree and dinner on the terrace — Mallorcan produce, seasonal and simple.",
  alternates: { canonical: "/dining" },
};

const pillars = [
  { title: "From the finca", body: "Olive oil pressed from our own grove, vegetables and herbs from the kitchen garden." },
  { title: "From the port", body: "Red prawns and the day's catch, brought up from Sóller each morning." },
  { title: "From the island", body: "Wines from Binissalem, Mahón cheese, almonds and honey from nearby farms." },
];

export default function DiningPage() {
  return (
    <PageTransition>
    <main id="main" tabIndex={-1} className="outline-none">
      <SplitHero
        image={images.diningTable}
        eyebrow="Dining · Sa Taula"
        lines={["A table under", <em key="o" className="italic">the olive tree.</em>]}
        intro="Mallorcan produce, cooked simply and served slowly — from the first coffee to the last glass on the rooftop."
        meta={[
          { label: "Breakfast", value: "08:00" },
          { label: "Lunch", value: "13:00" },
          { label: "Dinner", value: "19:30" },
        ]}
      >
        <TextLink href="#menu" tone="light">
          View the menus
        </TextLink>
      </SplitHero>

      {/* Philosophy */}
      <section aria-labelledby="dining-intro" className="section-y bg-ivory">
        <div className="container-x grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <SectionHeading index="01" label="Our kitchen" />
            <RevealText
              id="dining-intro"
              className="mt-[var(--space-head)] font-display text-h2"
              lines={["Seasonal, simple,", <em key="s" className="italic">and shared.</em>]}
            />
            <Reveal as="p" className="mt-7 max-w-[32rem] text-charcoal/85">
              Our menus are short and change with the market. Most of what reaches the table was grown,
              caught or made within a few kilometres of the house.
            </Reveal>
          </div>
          <figure className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9">
            <RevealImage image={images.diningPlate} sizes="(min-width: 1024px) 30vw, 60vw" className="aspect-[33/28] w-full" from="right" />
            <Reveal as="figcaption" className="eyebrow mt-4 text-charcoal/75">
              Burrata, grilled apricots, basil.
            </Reveal>
          </figure>
          <Reveal as="ul" stagger={0.1} className="col-span-4 grid border-t border-charcoal/15 md:col-span-8 md:grid-cols-3 lg:col-span-12">
            {pillars.map((p, i) => (
              <li key={p.title} className="border-b border-charcoal/15 py-6 md:border-b-0 md:pr-8">
                <p className="eyebrow text-charcoal/70 tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-h3">{p.title}</h3>
                <p className="mt-3 max-w-sm text-small text-charcoal/80">{p.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" aria-labelledby="menu-title" className="section-y scroll-mt-16 bg-linen">
        <div className="container-x">
          <SectionHeading index="02" label="The menus" aside="Illustrative prices · EUR" />
          <RevealText
            id="menu-title"
            className="mt-[var(--space-head)] mb-[clamp(2.25rem,4vw,3.5rem)] font-display text-h2"
            lines={[<span key="m">From morning <em className="italic">to</em></span>, "midnight."]}
          />
          <DiningMenu menu={menu} />
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="dining-gallery" className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading index="03" label="At the table" aside={`${diningGallery.length} photographs`} />
          <h2 id="dining-gallery" className="sr-only">
            Dining gallery
          </h2>
          <div className="mt-[var(--space-head)]">
            <Gallery images={diningGallery} />
          </div>
        </div>
      </section>

      {/* Reservations */}
      <section aria-labelledby="table-title" className="on-dark section-y relative overflow-hidden bg-olive-deep text-ivory">
        <div className="container-x grid-12 gap-y-10 lg:items-end">
          <RevealText
            id="table-title"
            className="col-span-4 font-display text-[clamp(2.75rem,5.4vw,5.5rem)] leading-[0.95] md:col-span-8 lg:col-span-7"
            lines={["Join us", <em key="t" className="italic">at the table.</em>]}
          />
          <Reveal stagger={0.1} className="col-span-4 space-y-6 md:col-span-6 lg:col-span-4 lg:col-start-9">
            <p className="text-ivory/90">
              Hotel guests can reserve a table at check-in. Non-residents are welcome for lunch and dinner — call{" "}
              <a href={site.contact.phoneHref} className="underline underline-offset-4 hover:no-underline">
                {site.contact.phone}
              </a>
              .
            </p>
            <BookingTrigger tone="light">Stay with us</BookingTrigger>
          </Reveal>
        </div>
      </section>
    </main>
    </PageTransition>
  );
}
