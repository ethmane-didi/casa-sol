/** Tiny className joiner — avoids pulling in a dependency for one helper. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
