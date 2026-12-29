import { dateSortKey, requireContentDate } from "@/lib/dates";
import { imageSize } from "@/lib/image-size";
import { readMarkdownDir, requireString } from "@/lib/markdown";

export type GalleryPhoto = {
  slug: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  /** What the photo is from, e.g. "IROS 2023". */
  event: string;
  /** "YYYY", "YYYY-MM" or "YYYY-MM-DD", as written in the file. */
  date: string;
  /** Tiny blurred copy shown while the photo loads; added by the page. */
  blur?: string;
};

/** Photos that share an `event` and a `date`. */
export type GalleryGroup = {
  event: string;
  date: string;
  photos: GalleryPhoto[];
};

/**
 * One file per photo in content/gallery/, grouped by `event` + `date`. Groups
 * run newest first, a year-only group after the dated groups of its year;
 * photos inside a group run by file name.
 */
export function getGalleryGroups(): GalleryGroup[] {
  const groups = new Map<string, GalleryGroup>();

  for (const { slug, data, relPath } of readMarkdownDir("gallery")) {
    const image = requireString(data, "image", relPath);
    const photo: GalleryPhoto = {
      slug,
      image,
      alt: requireString(data, "alt", relPath),
      ...imageSize(image),
      event: requireString(data, "event", relPath).trim(),
      date: requireContentDate(data, relPath),
    };
    const key = `${photo.date}\u0000${photo.event}`;
    const group = groups.get(key) ?? { event: photo.event, date: photo.date, photos: [] };
    group.photos.push(photo);
    groups.set(key, group);
  }

  // readMarkdownDir returns files sorted by name, so each group is already in file order.
  return [...groups.values()].sort(
    (a, b) =>
      dateSortKey(b.date).localeCompare(dateSortKey(a.date)) || a.event.localeCompare(b.event),
  );
}

