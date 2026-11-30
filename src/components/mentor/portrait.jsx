import React from "react";
import { profile } from "./profile";

/**
 * The mentor's portrait, served as WebP with a JPEG fallback at two widths.
 * Plain <picture> rather than next/image: the sizes are fixed by the layout, so
 * there is nothing for the optimiser to decide, and this keeps the page static.
 */
export default function Portrait({
  sizes,
  className = "",
  priority = false,
  photo = profile.photo,
  widths = [400, 534],
  aspect = 600 / 534,
}) {
  const largest = widths[widths.length - 1];
  const srcSet = (ext) =>
    widths.map((w) => `${photo}-${w}.${ext} ${w}w`).join(", ");

  return (
    <picture>
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={`${photo}-${largest}.jpg`}
        srcSet={srcSet("jpg")}
        sizes={sizes}
        alt={profile.photoAlt}
        width={largest}
        height={Math.round(largest * aspect)}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
