import type { ImageMetadata } from "astro";

import { galleryImages, type GalleryKey } from "./gallery";
import { images, type ImageKey } from "./images";

/**
 * One namespace over both photo sets, so content can point at an establishing
 * shot (`images`) or a trip snapshot (`gallery`) with a single key. The two
 * sets never share a key; `picture()` would return the establishing shot if
 * they ever did.
 */
export type PictureKey = ImageKey | GalleryKey;

export function picture(key: PictureKey): ImageMetadata {
  return key in images ? images[key as ImageKey] : galleryImages[key as GalleryKey];
}
