export type NavLink = { label: string; href: string };

/** Primary navigation. Hash links are root-relative so they work from every route. */
export const primaryNav: NavLink[] = [
  { label: "The house", href: "/#philosophy" },
  { label: "Suites", href: "/#suites" },
  { label: "Dining", href: "/dining" },
  { label: "Experience", href: "/#experience" },
  { label: "Our island", href: "/#location" },
];

/** Extended navigation for the mobile menu & footer. */
export const fullNav: NavLink[] = [
  { label: "The house", href: "/#philosophy" },
  { label: "Suites", href: "/#suites" },
  { label: "Dining", href: "/dining" },
  { label: "Experience", href: "/#experience" },
  { label: "Our island", href: "/#location" },
];

/** Practical answers guests look for before booking (illustrative policies). */
export const goodToKnow = [
  {
    q: "Check-in and check-out",
    a: "Check-in is from 15:00 and check-out by 11:00. Early arrivals and late departures can be arranged, subject to availability.",
  },
  {
    q: "Getting here",
    a: "Palma airport is 35 minutes by car. We can arrange a private transfer (€85 each way), and there is free parking on site.",
  },
  {
    q: "Children",
    a: "Children are welcome in the Garden and Terrace suites, and under-12s stay free. The Sol Suite is reserved for adults.",
  },
  {
    q: "Cancellation",
    a: "Cancel free of charge up to 14 days before arrival. Within 14 days, the first night is charged.",
  },
  {
    q: "Accessibility",
    a: "The Garden Suite is on the ground floor with step-free access from the car park. Tell us about any requirements and we will prepare.",
  },
];

export const islandFacts = [
  { value: "35", unit: "min", label: "from Palma airport" },
  { value: "10", unit: "min", label: "to the nearest cove" },
  { value: "300", unit: "days", label: "of sunshine a year" },
];
