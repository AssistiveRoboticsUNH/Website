import {
  optionalPublicFile,
  optionalString,
  readMarkdownDir,
  requireNumber,
  requireString,
  stringArray,
} from "@/lib/markdown";

import {
  PUBLICATION_KINDS,
  type Publication,
  type PublicationKind,
} from "@/lib/publications";

export type { Publication } from "@/lib/publications";
export { publicationLinks, publicationUrl } from "@/lib/publications";

/** `type:` in frontmatter wins; otherwise inferred from the venue. */
function kindOf(data: Record<string, unknown>, venue: string, relPath: string): PublicationKind {
  const explicit = optionalString(data, "type");
  if (explicit) {
    if (!(PUBLICATION_KINDS as readonly string[]).includes(explicit)) {
      throw new Error(
        `Unknown type "${explicit}" in ${relPath}, expected ${PUBLICATION_KINDS.join(", ")}`,
      );
    }
    return explicit as PublicationKind;
  }
  if (/workshop/i.test(venue)) return "workshop";
  if (/^arxiv$/i.test(venue)) return "preprint";
  return "published";
}

/**
 * One file per paper in content/publications/. Order is computed: newest year
 * first; within a year published, then preprints, then workshop papers; then
 * `month` (if set), then title.
 */
export function getPublications(): Publication[] {
  return readMarkdownDir("publications")
    .map(({ slug, data, body, relPath }) => {
      const authors = stringArray(data, "authors");
      if (authors.length === 0) {
        throw new Error(`Missing "authors" list in ${relPath}`);
      }
      const month = data.month;
      const venue = requireString(data, "venue", relPath);
      const image = optionalPublicFile(data, "image", relPath);
      if (image && !optionalString(data, "imageAlt")) {
        throw new Error(`${relPath} sets "image" without "imageAlt"`);
      }
      return {
        slug,
        title: requireString(data, "title", relPath),
        authors,
        year: requireNumber(data, "year", relPath),
        month: typeof month === "number" ? month : undefined,
        venue,
        kind: kindOf(data, venue, relPath),
        image,
        imageAlt: optionalString(data, "imageAlt"),
        venueFull: optionalString(data, "venueFull"),
        arxiv: optionalString(data, "arxiv"),
        doi: optionalString(data, "doi"),
        url: optionalString(data, "url"),
        video: optionalString(data, "video"),
        topics: stringArray(data, "topics"),
        summary: body,
      };
    })
    .sort(
      (a, b) =>
        b.year - a.year ||
        PUBLICATION_KINDS.indexOf(a.kind) - PUBLICATION_KINDS.indexOf(b.kind) ||
        (b.month ?? 0) - (a.month ?? 0) ||
        a.title.localeCompare(b.title),
    );
}

export function publicationYears(pubs: Publication[]): number[] {
  return [...new Set(pubs.map((p) => p.year))].sort((a, b) => b - a);
}

