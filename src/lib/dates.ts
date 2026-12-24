/**
 * Content dates: "YYYY", "YYYY-MM" or "YYYY-MM-DD", as written in a markdown
 * file. Used by news items and gallery photos.
 */

const DATE_PATTERN = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * Required `date` frontmatter. YAML reads an unquoted 2026-12 as a string,
 * 2026-12-05 as a Date and 2023 as a number. Fails the build naming the file.
 */
export function requireContentDate(data: Record<string, unknown>, relPath: string): string {
  const raw = data.date;
  // A YAML timestamp with a time of day (2023-10-02T10:00) is not a date.
  const date =
    raw instanceof Date
      ? raw.toISOString().replace(/T00:00:00\.000Z$/, "")
      : typeof raw === "number" && Number.isInteger(raw)
        ? String(raw)
        : raw;
  if (date === undefined || date === null || date === "") {
    throw new Error(`Missing required frontmatter "date" in ${relPath}`);
  }
  if (typeof date !== "string" || !DATE_PATTERN.test(date)) {
    throw new Error(
      `Invalid "date" ${JSON.stringify(String(date))} in ${relPath}, expected YYYY, YYYY-MM or YYYY-MM-DD`,
    );
  }
  return date;
}

/**
 * Sort key: a year-only date sorts as month "00", after the dated entries of
 * the same year when sorting newest first.
 */
export function dateSortKey(date: string): string {
  return date.length === 4 ? `${date}-00` : date;
}

/** "2026-12" or "2026-12-05" as "Dec 2026"; "2023" as "2023". */
export function dateLabel(date: string): string {
  const [year, month] = date.split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

/** The newest of some content dates, as written; undefined when there are none. */
export function latestDate(dates: string[]): string | undefined {
  return dates.reduce<string | undefined>(
    (latest, date) =>
      latest === undefined || dateSortKey(date) > dateSortKey(latest) ? date : latest,
    undefined,
  );
}

/** "2026-12" or "2026-12-05" as "Dec"; a year-only date has no month: "". */
export function monthLabel(date: string): string {
  const month = date.split("-")[1];
  return month ? MONTHS[Number(month) - 1] : "";
}
