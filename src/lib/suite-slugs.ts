/**
 * Suite URL slugs, kept dependency-free so edge-light code (the proxy) can
 * import them without pulling in image modules.
 */
export const SUITE_SLUGS = ["garden-suite", "sol-suite", "terrace-suite"] as const;
export type SuiteSlug = (typeof SUITE_SLUGS)[number];

export const isSuiteSlug = (value: string): value is SuiteSlug =>
  (SUITE_SLUGS as readonly string[]).includes(value);
