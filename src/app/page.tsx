import { site } from "@/lib/site";
import { PageTransition } from "@/components/animations/PageTransition";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Suites } from "@/components/sections/Suites";
import { Experience } from "@/components/sections/Experience";
import { Dining } from "@/components/sections/Dining";
import { Location } from "@/components/sections/Location";
import { Booking } from "@/components/sections/Booking";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.contact.email,
  telephone: site.contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.address[0],
    postalCode: "07170",
    addressLocality: "Valldemossa",
    addressRegion: "Illes Balears",
    addressCountry: "ES",
  },
  numberOfRooms: 3,
};

export default function Home() {
  return (
    <PageTransition>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Philosophy />
        <Suites />
        <Experience />
        <Dining />
        <Location />
        <Booking />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </PageTransition>
  );
}
