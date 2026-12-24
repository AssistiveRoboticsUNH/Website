import fs from "node:fs";
import path from "node:path";
import { dateSortKey, requireContentDate } from "@/lib/dates";
import { optionalString, readMarkdownDir, requireString } from "@/lib/markdown";

/** How many news items the home page shows. Every item is listed on /news. */
export const HOME_NEWS_LIMIT = 7;

export type NewsItem = {
  slug: string;
  /** "YYYY", "YYYY-MM" or "YYYY-MM-DD", as written in the file. */
  date: string;
  /** The one sentence. */
  text: string;
  /** Slug of a file in content/publications/; the item links to that paper. */
  paper?: string;
};

function paperOf(data: Record<string, unknown>, relPath: string): string | undefined {
  const paper = optionalString(data, "paper");
  if (
    paper &&
    (paper.startsWith("_") ||
      !fs.existsSync(path.join(process.cwd(), "content", "publications", `${paper}.md`)))
  ) {
    throw new Error(
      `Unknown paper "${paper}" in ${relPath}, expected the name of a file in content/publications/ without ".md"`,
    );
  }
  return paper;
}

/** One file per item in content/news/, newest `date` first. */
export function getNews(): NewsItem[] {
  return readMarkdownDir("news")
    .map(({ slug, data, relPath }) => ({
      slug,
      date: requireContentDate(data, relPath),
      text: requireString(data, "text", relPath).trim(),
      paper: paperOf(data, relPath),
    }))
    .sort(
      (a, b) => dateSortKey(b.date).localeCompare(dateSortKey(a.date)) || a.slug.localeCompare(b.slug),
    );
}
