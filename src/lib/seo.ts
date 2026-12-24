import type { Metadata } from "next";
import { SITE } from "@/data/site";

/** The link-preview image for every page. */
export const OG_IMAGE = {
  url: "/images/lab/lab-team-2026.jpg",
  width: 1705,
  height: 1364,
  alt: "Members of the Cognitive Assistive Robotics Lab in their Kingsbury Hall lab with a Boston Dynamics Spot and a Hello Robot Stretch",
};

/**
 * Open Graph fields every page shares. Next merges metadata shallowly, so a
 * page that sets `openGraph` replaces the layout's whole object; each page
 * spreads this to keep the image, type, site name and locale.
 */
export const OPEN_GRAPH_BASE = {
  siteName: `${SITE.name} (${SITE.shortName})`,
  type: "website" as const,
  locale: "en_US",
  images: [OG_IMAGE],
};

/** The home page's title, and the default for any page without its own. */
export const HOME_TITLE = `${SITE.name} (${SITE.shortName}) | UNH Robot Learning`;

/** The suffix the root layout's title template adds. */
export const TITLE_SUFFIX = ` | ${SITE.shortName} Lab, UNH`;

/**
 * Metadata for one page: title, description, canonical URL, and matching
 * Open Graph / X (Twitter) fields with the shared preview image.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title}${TITLE_SUFFIX}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...OPEN_GRAPH_BASE, title: fullTitle, description, url: path },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
