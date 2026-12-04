export const site = {
  name: "Casa Sol",
  title: "Casa Sol — A Mediterranean sanctuary in Mallorca",
  description:
    "A secluded boutique hotel in the heart of Mallorca. Sun-warmed limestone, olive groves, three suites and a slower way to live.",
  locale: "en_GB",
  year: 2026,
  coordinates: "39°45′N  2°37′E",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  // Fictional contact details — replace before launch.
  contact: {
    address: ["Camí de Sa Font, s/n", "07170 Valldemossa", "Mallorca, Spain"],
    phone: "+34 971 000 000",
    phoneHref: "tel:+34971000000",
    email: "hello@casasol.example",
  },
} as const;
