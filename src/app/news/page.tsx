import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Rail } from "@/components/layout/rail";
import { NewsList } from "@/components/news/news-list";
import { JsonLd } from "@/components/shared/json-ld";
import { getNews, type NewsItem } from "@/data/news";
import { breadcrumbNode, graph } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "News: Papers and Lab Members",
  description:
    "Announcements from the Cognitive Assistive Robotics Lab at the University of New Hampshire, including accepted papers, preprints, new members and graduations.",
  path: "/news",
});

/** Items by year, newest year first; the items are already newest first. */
function byYear(items: NewsItem[]) {
  const years = new Map<string, NewsItem[]>();
  for (const item of items) {
    const year = item.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), item]);
  }
  return [...years];
}

export default function NewsPage() {
  const items = getNews();

  return (
    <>
      <JsonLd data={graph(breadcrumbNode("News", "/news"))} />
      <PageHeader title="News" bordered={false} />
      <Container>
        <div className="pb-section">
          {items.length > 0 ? (
            byYear(items).map(([year, yearItems]) => (
              <Rail
                key={year}
                id={year}
                labelledBy={`news-${year}`}
                className="border-t border-line"
                labelClassName="pt-5 lg:pt-6"
                label={
                  <h2
                    id={`news-${year}`}
                    className="font-mono text-sm font-medium tracking-[0.02em] text-ink-900"
                  >
                    {year}
                  </h2>
                }
              >
                <NewsList items={yearItems} monthOnly />
              </Rail>
            ))
          ) : (
            <p className="text-slate-600">No news yet.</p>
          )}
        </div>
      </Container>
    </>
  );
}
