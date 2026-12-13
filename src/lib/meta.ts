import type { Metadata } from "next";

/**
 * Title, description and share preview (Open Graph + X/Twitter card) for a page,
 * so links shared in WhatsApp, Slack, iMessage etc. show a photo and a line of text.
 */
export function pageMeta(title: string, description: string, image: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
