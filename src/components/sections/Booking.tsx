import { goodToKnow } from "@/lib/content";
import { site } from "@/lib/site";
import { QuickAvailability } from "@/components/booking/QuickAvailability";
import { Reveal } from "@/components/animations/Reveal";
import { RevealText } from "@/components/animations/RevealText";
import { SunMotif } from "@/components/animations/SunMotif";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Booking() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="on-dark section-y relative overflow-hidden bg-olive-deep text-ivory"
    >
      <SunMotif className="top-[6%] -right-[18vw] w-[min(70vw,58rem)] md:-right-[10vw]" />

      <div className="container-x relative">
        <SectionHeading index="06" label="Reservations" aside="Season · April to November" tone="light" />

        <RevealText
          id="booking-title"
          className="mt-[var(--space-head)] font-display text-[clamp(3.5rem,9.4vw,9.75rem)] leading-[0.88]"
          lines={["Your escape", <em key="awaits" className="pl-[0.6em] italic md:pl-[1.4em]">awaits.</em>]}
          stagger={0.16}
          duration={1.9}
        />

        <Reveal className="mt-[clamp(2.5rem,4.5vw,4rem)]">
          <QuickAvailability />
          <p className="eyebrow mt-4">Demonstration booking · live mock availability · no payment taken</p>
        </Reveal>

        <div className="grid-12 mt-[var(--space-block)] gap-y-10">
          <Reveal stagger={0.1} className="col-span-4 space-y-6 md:col-span-6 lg:col-span-4">
            <h3 className="font-display text-h3">Good to know</h3>
            <p className="text-ivory/90">
              Anything else? Call{" "}
              <a href={site.contact.phoneHref} className="underline underline-offset-4 hover:no-underline">
                {site.contact.phone}
              </a>{" "}
              or write to{" "}
              <a href={`mailto:${site.contact.email}`} className="underline underline-offset-4 hover:no-underline">
                {site.contact.email}
              </a>
              . We reply within a day.
            </p>
          </Reveal>

          <Reveal as="div" stagger={0.06} className="col-span-4 border-t border-ivory/30 md:col-span-8 lg:col-span-7 lg:col-start-6">
            {goodToKnow.map((item) => (
              <details key={item.q} className="faq group border-b border-ivory/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-[clamp(1.3125rem,1.8vw,1.625rem)] leading-tight">{item.q}</span>
                  <span aria-hidden className="relative block size-3.5 shrink-0">
                    <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
                    <span className="absolute top-0 left-1/2 h-full w-px bg-current transition-transform duration-500 ease-silk group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-xl pb-5 text-ivory/90">{item.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
