import Link from "next/link";

import { fullNav } from "@/lib/content";
import { suites, suiteHref, suiteTitle } from "@/lib/suites";
import { BookingTrigger } from "@/components/booking/BookingTrigger";
import { site } from "@/lib/site";
import { RevealText } from "@/components/animations/RevealText";
import { Reveal } from "@/components/animations/Reveal";
import { NewsletterForm } from "./NewsletterForm";

const linkClass =
  "text-ivory/80 transition-colors duration-500 hover:text-ivory focus-visible:text-ivory";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-charcoal pt-[calc(var(--space-section)*0.85)] text-ivory">
      <div className="container-x">
        <div className="grid-12 gap-y-12">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 className="font-display text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.02]">
              Letters from <em className="italic">the island.</em>
            </h2>
            <p className="mt-5 max-w-sm text-ivory/80">
              Seasonal notes on olive harvests, long tables and the quiet months in between.
            </p>
            <NewsletterForm />
          </Reveal>

          <Reveal
            as="div"
            stagger={0.1}
            className="col-span-4 grid grid-cols-2 gap-x-[var(--col-gap)] gap-y-12 md:col-span-8 md:grid-cols-3 lg:col-span-6 lg:col-start-7"
          >
            <nav aria-label="Footer">
              <h3 className="eyebrow text-ivory/65">Explore</h3>
              <ul className="mt-5 space-y-2.5 text-small">
                {fullNav.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <BookingTrigger variant="plain" className={linkClass}>
                    Reserve
                  </BookingTrigger>
                </li>
              </ul>
              <h3 className="eyebrow mt-10 text-ivory/65">Suites</h3>
              <ul className="mt-5 space-y-2.5 text-small">
                {suites.map((suite) => (
                  <li key={suite.slug}>
                    <Link href={suiteHref(suite)} className={linkClass}>
                      {suiteTitle(suite)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="eyebrow text-ivory/65">Visit</h3>
              <address className="mt-5 space-y-2.5 text-small not-italic">
                <p className="text-ivory/80">
                  {site.contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <p>
                  <a href={site.contact.phoneHref} className={linkClass}>
                    {site.contact.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${site.contact.email}`} className={linkClass}>
                    {site.contact.email}
                  </a>
                </p>
              </address>
            </div>

            <div>
              <h3 className="eyebrow text-ivory/65">Reception</h3>
              <p className="mt-5 max-w-[15rem] text-small text-ivory/80">
                Open around the clock from April to November. In winter, we answer email within a day.
              </p>
              <BookingTrigger variant="link" tone="light" className="mt-4">
                Reserve a stay
              </BookingTrigger>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Oversized wordmark — decorative, the brand signing off. */}
      <div aria-hidden className="mt-[clamp(3rem,6vw,5rem)] select-none">
        <RevealText
          as="p"
          lines={["Casa Sol"]}
          className="text-center font-serif text-[15vw] leading-[0.8] font-light tracking-[0.04em] whitespace-nowrap text-ivory uppercase"
          start="top 95%"
          duration={1.8}
        />
      </div>

      <div className="container-x mt-8 flex flex-col gap-4 border-t border-ivory/15 py-8 text-note text-ivory/70 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.year} {site.name}. A fictional hotel — design concept.
        </p>
        <p className="tabular-nums">{site.coordinates}</p>
        <a href="#top" className={`${linkClass} group inline-flex items-center gap-2 self-start sm:self-auto`}>
          Back to top
          <span aria-hidden className="inline-block transition-transform duration-500 group-hover:-translate-y-1">
            ↑
          </span>
        </a>
      </div>
    </footer>
  );
}
