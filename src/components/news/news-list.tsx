import type { NewsItem } from "@/data/news";
import { dateLabel, monthLabel } from "@/lib/dates";
import { cn } from "@/lib/utils";

/**
 * Dated one-line news items as rows with a rule under each: the date in mono,
 * then the sentence. An item with a paper links the whole sentence to that
 * paper on /publications. Under a year heading (`monthOnly`), the date cell
 * shows the month alone, and nothing for an item dated by year only.
 */
export function NewsList({ items, monthOnly = false }: { items: NewsItem[]; monthOnly?: boolean }) {
  return (
    <ul>
      {items.map((item) => {
        const label = monthOnly ? monthLabel(item.date) : dateLabel(item.date);
        return (
          <li
            key={item.slug}
            className={cn(
              "border-b border-line py-5 last:border-b-0 md:grid md:gap-x-8 lg:py-6",
              // A month alone ("Dec") needs less room than "Dec 2026".
              monthOnly ? "md:grid-cols-[3rem_minmax(0,1fr)]" : "md:grid-cols-[6.5rem_minmax(0,1fr)]",
            )}
          >
            <p className="label md:pt-0.5">
              {label && <time dateTime={item.date}>{label}</time>}
            </p>
            <p className="mt-1.5 max-w-[88ch] text-ink-900 md:mt-0">
              {item.paper ? (
                // A plain link, not next/link: a client-side jump does not set
                // :target, so the paper's highlight would never show.
                <a
                  href={`/publications#${item.paper}`}
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-ink-700 hover:decoration-ink-700"
                >
                  {item.text}
                </a>
              ) : (
                item.text
              )}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
