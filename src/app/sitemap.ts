import type { MetadataRoute } from "next";
import { getGalleryGroups } from "@/data/gallery";
import { NAV_LINKS } from "@/data/nav";
import { getNews } from "@/data/news";
import { SITE } from "@/data/site";
import { latestDate } from "@/lib/dates";

/**
 * Every page once. `lastModified` comes from the content's own dates (a news
 * item, a paper's news item, a gallery group), written as YYYY, YYYY-MM or
 * YYYY-MM-DD, all valid sitemap dates; a page with nothing dated has none.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const news = getNews();
  const latestNews = latestDate(news.map((item) => item.date));
  const latestPaper = latestDate(news.filter((item) => item.paper).map((item) => item.date));
  const latestPhoto = latestDate(getGalleryGroups().map((group) => group.date));

  const lastModified: Record<string, string | undefined> = {
    "/": latestNews,
    "/news": latestNews,
    "/publications": latestPaper,
    "/research": latestPaper,
    "/gallery": latestPhoto,
  };
  const paths = [...new Set(["/", ...NAV_LINKS.map((link) => link.href)])];

  return paths.map((path) => ({
    url: path === "/" ? SITE.url : `${SITE.url}${path}`,
    ...(lastModified[path] ? { lastModified: lastModified[path] } : {}),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : path === "/publications" ? 0.9 : 0.7,
  }));
}
