import { cn } from "@/lib/cn";

/** CASA SOL wordmark — light Cormorant capitals with generous tracking. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-serif text-[1.625rem] leading-none font-light tracking-[0.14em] whitespace-nowrap uppercase md:text-[2.125rem]",
        className,
      )}
    >
      Casa Sol
    </span>
  );
}
