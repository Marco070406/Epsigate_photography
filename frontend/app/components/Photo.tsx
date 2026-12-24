"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";
import { PREPARED_PHOTOS } from "@/lib/photos";

/** Address of the lightest prepared copy that is wide enough. */
function preparedLoader({ src, width }: ImageLoaderProps): string {
  const photo = PREPARED_PHOTOS[src];
  if (!photo) return src;
  const best = photo.widths.find((candidate) => candidate >= width) ?? photo.widths.at(-1);
  return `/photos/${photo.base}-${best}.webp`;
}

/**
 * next/image, served from the copies made by scripts/build-photos.mjs when the
 * photo has some; photos uploaded in the admin are optimized on demand.
 */
export default function Photo({ alt, ...props }: ImageProps) {
  const photo = typeof props.src === "string" ? PREPARED_PHOTOS[props.src] : undefined;
  if (!photo) return <Image alt={alt} {...props} />;
  // decoding="sync": the photo replaces its blurred preview without a blank in between
  return (
    <Image
      alt={alt}
      decoding="sync"
      {...props}
      loader={preparedLoader}
      placeholder="blur"
      blurDataURL={photo.blur}
    />
  );
}
