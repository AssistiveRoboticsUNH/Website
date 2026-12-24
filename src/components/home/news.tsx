import { Container } from "@/components/layout/container";
import { Rail } from "@/components/layout/rail";
import { Reveal } from "@/components/motion/reveal";
import { NewsList } from "@/components/news/news-list";
import { TextLink } from "@/components/ui/text-link";
import { HOME_NEWS_LIMIT, type NewsItem } from "@/data/news";

/**
 * The newest news items on the fog surface, hidden when there are none. The
 * "All news" link appears only once some items no longer fit.
 */
export function News({ items }: { items: NewsItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="bg-fog py-section">
      <Container>
        <Reveal>
          <Rail
            as="div"
            labelClassName="lg:pt-5"
            label={
              <div className="flex flex-wrap items-baseline justify-between gap-4 lg:flex-col lg:items-start lg:gap-3">
                <h2>News</h2>
                {items.length > HOME_NEWS_LIMIT && (
                  <TextLink href="/news" className="text-sm">
                    All news
                  </TextLink>
                )}
              </div>
            }
          >
            <div className="mt-heading border-t border-line lg:mt-0">
              <NewsList items={items.slice(0, HOME_NEWS_LIMIT)} />
            </div>
          </Rail>
        </Reveal>
      </Container>
    </section>
  );
}
