import type { Metadata } from "next";
import { Intro } from "@/components/home/intro";
import { News } from "@/components/home/news";
import { getNews } from "@/data/news";
import { SITE } from "@/data/site";
import { HOME_TITLE, OG_IMAGE, OPEN_GRAPH_BASE } from "@/lib/seo";

// Canonical and og:url live here, not in the layout, so other routes (the
// 404 page above all) never inherit "/".
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...OPEN_GRAPH_BASE, title: HOME_TITLE, description: SITE.description, url: "/" },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: SITE.description,
    images: [OG_IMAGE.url],
  },
};

export default function HomePage() {
  return (
    <>
      <Intro />
      <News items={getNews()} />
    </>
  );
}
