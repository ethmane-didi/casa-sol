import Image from "next/image";

import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/cn";
import { ImagePlaceholder } from "./ImagePlaceholder";

type MediaProps = {
  image: SiteImage;
  sizes: string;
  className?: string;
  preload?: boolean;
  tone?: "dark" | "stone";
  labelClassName?: string;
};

/**
 * Fills its positioned parent with a photograph — or, when the photograph is
 * not yet available, a tonal placeholder that documents what is required.
 */
export function Media({ image, sizes, className, preload, tone, labelClassName }: MediaProps) {
  if (!image.src) {
    return (
      <ImagePlaceholder
        alt={image.alt}
        required={image.required}
        tone={tone}
        className={className}
        labelClassName={labelClassName}
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      preload={preload}
      placeholder="blur"
      className={cn("object-cover", className)}
    />
  );
}
