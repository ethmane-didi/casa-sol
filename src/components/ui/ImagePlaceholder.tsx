import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/cn";

type ImagePlaceholderProps = {
  alt: string;
  required?: SiteImage["required"];
  tone?: "dark" | "stone";
  className?: string;
  labelClassName?: string;
};

/**
 * Intentional, on-brand stand-in for a photograph that has not been supplied.
 * Keeps the layout and art direction intact and names the missing asset.
 */
export function ImagePlaceholder({
  alt,
  required,
  tone = "stone",
  className,
  labelClassName,
}: ImagePlaceholderProps) {
  const dark = tone === "dark";

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "absolute inset-0 overflow-hidden",
        dark ? "bg-[#3b3d31] text-ivory" : "bg-stone text-charcoal",
        className,
      )}
    >
      <div aria-hidden className="grain absolute inset-0 opacity-70" />
      {/* The sun — Casa Sol's motif — as a faint architectural line. */}
      <div
        aria-hidden
        className={cn(
          "absolute top-1/2 left-1/2 aspect-square w-[min(70vmax,140%)] -translate-x-1/2 -translate-y-1/2 rounded-full border",
          dark ? "border-ivory/10" : "border-charcoal/10",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute top-1/2 left-1/2 aspect-square w-[min(44vmax,90%)] -translate-x-1/2 -translate-y-1/2 rounded-full",
          dark ? "bg-terracotta/15" : "bg-ivory/30",
        )}
      />
      {required ? (
        <p
          aria-hidden
          className={cn(
            "eyebrow absolute right-4 bottom-4 max-w-[18rem] text-right !text-[0.625rem] leading-relaxed",
            dark ? "text-ivory/70" : "text-charcoal/70",
            labelClassName,
          )}
        >
          Image pending · {required.file.replace("public/images/", "")}
          <br />
          {required.size}
        </p>
      ) : null}
    </div>
  );
}
