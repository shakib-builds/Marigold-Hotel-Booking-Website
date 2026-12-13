import NextImage, { type ImageProps } from "next/image";
import blur from "@/lib/blur.json";

const previews = blur as Record<string, string>;

/**
 * next/image with a blurred preview for photos in public/images (from scripts/blur-placeholders.mjs),
 * so a photo fades in from a soft version of itself instead of popping in on a blank box.
 */
export default function Image(props: ImageProps) {
  const preview = typeof props.src === "string" ? previews[props.src] : undefined;
  return <NextImage {...(preview ? { placeholder: "blur" as const, blurDataURL: preview } : {})} {...props} />;
}
