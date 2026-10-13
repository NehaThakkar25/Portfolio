import { OG_SIZE, OG_ALT, defaultOgImage } from "@/lib/og-card";

// Default Twitter/X card image for every page that does not define its own.
export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return defaultOgImage();
}
