import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Chapter number, e.g. "01". Omit on inner pages. */
  index?: string;
  label: string;
  aside?: string;
  tone?: "light" | "dark";
  className?: string;
};

/** The editorial running header that opens each section: "01 / The Casa Sol way". */
export function SectionHeading({ index, label, aside, tone = "dark", className }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "eyebrow flex items-baseline justify-between gap-6",
        tone === "light" ? "text-ivory" : "text-charcoal/80",
        className,
      )}
      stagger={0.1}
    >
      <p>
        {index ? (
          <>
            <span className="tabular-nums">{index}</span>
            <span aria-hidden className="mx-1.5">/</span>
          </>
        ) : null}
        {label}
      </p>
      {aside ? <p className="hidden text-right sm:block">{aside}</p> : null}
    </Reveal>
  );
}
