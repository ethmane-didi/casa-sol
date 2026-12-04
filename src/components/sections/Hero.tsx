import { images } from "@/lib/images";
import { site } from "@/lib/site";
import { Reveal } from "@/components/animations/Reveal";
import { ScrollFade } from "@/components/animations/ScrollFade";
import { RevealText } from "@/components/animations/RevealText";
import { BookingTrigger } from "@/components/booking/BookingTrigger";
import { TextLink } from "@/components/ui/TextLink";
import { HeroBackdrop } from "./HeroBackdrop";

/**
 * A framed opening rather than a full-bleed wall: ~80% of the viewport so the
 * next chapter is already visible beneath the fold. The headline holds the left
 * of the frame; the invitation answers it from the right, on the same baseline.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative flex h-[86svh] min-h-[36rem] flex-col overflow-hidden bg-charcoal text-ivory md:h-[76svh] md:min-h-[40rem] lg:h-[80svh] lg:max-h-[60rem]"
    >
      <HeroBackdrop image={images.hero} imageClassName="object-[50%_62%] md:object-[50%_68%]" />
      {/* A soft veil behind the navigation, and a deeper lower third for the headline;
          the middle of the photograph keeps its full light. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-charcoal/50 to-transparent md:h-56" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-charcoal/55 to-transparent" />

      <ScrollFade className="container-x relative flex flex-1 flex-col justify-end pb-[clamp(5rem,11vh,7.25rem)] [text-shadow:0_1px_30px_rgb(37_40_34/0.4)]">
        <div className="grid-12 gap-y-8 lg:items-end">
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <Reveal trigger="load" delay={0.5} as="p" className="eyebrow mb-[clamp(1.25rem,2.6vh,2rem)] text-ivory/90">
              Mallorca, Balearic Islands
            </Reveal>
            <RevealText
              as="h1"
              id="hero-title"
              trigger="load"
              delay={0.6}
              stagger={0.14}
              duration={1.8}
              className="font-display text-display"
              lines={["Somewhere", <em key="sun" className="italic">under the sun.</em>]}
            />
          </div>

          <Reveal
            trigger="load"
            delay={1.15}
            stagger={0.12}
            className="col-span-4 flex flex-col items-start gap-6 md:col-span-5 lg:col-span-4 lg:col-start-9 lg:pb-[0.6vw]"
          >
            <p className="max-w-[22rem] text-[clamp(1.125rem,0.95rem+0.5vw,1.375rem)] leading-[1.55] text-ivory/95">
              A secluded Mediterranean sanctuary in the heart of Mallorca.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <BookingTrigger tone="light">Reserve your stay</BookingTrigger>
              <TextLink href="#philosophy" tone="light">
                Discover Casa Sol
              </TextLink>
            </div>
          </Reveal>
        </div>
      </ScrollFade>

      <Reveal
        trigger="load"
        delay={1.6}
        className="container-x eyebrow absolute inset-x-0 bottom-[clamp(1rem,2.6vh,2rem)] flex items-center justify-between !text-[0.6875rem] text-ivory/90"
      >
        <a href="#philosophy" className="group flex items-center gap-3 py-2">
          <span>Scroll to slow down</span>
          <span aria-hidden className="relative block h-6 w-px overflow-hidden bg-ivory/25">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2.4s_var(--ease-drift)_infinite] bg-ivory" />
          </span>
        </a>
        <p className="tabular-nums">{site.coordinates}</p>
      </Reveal>
    </section>
  );
}
