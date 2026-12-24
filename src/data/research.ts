import { imageSize } from "@/lib/image-size";
import {
  optionalPublicFile,
  optionalString,
  readMarkdownDir,
  requireString,
  stringArray,
} from "@/lib/markdown";
import { getPublications, type Publication } from "@/data/publications";

/** The lab's statement at the top of /research. */
export const RESEARCH_VISION =
  "Imitation learning promises to let lay users teach robots new skills by demonstrating them. Most of its progress has been shown in controlled laboratory settings, on policies trained from high-quality expert demonstrations. We work on extending imitation learning into the field, a direction we call field imitation learning. There, demonstrations come from end-users and contain inadvertent errors, and a learned policy should roll out only when it can execute the task the way it was learned from demonstrations.";

/**
 * Order of the areas on /research and in the home page list, by file name.
 * Areas not listed here follow, newest paper first, then by title.
 */
export const RESEARCH_AREA_ORDER = [
  "imitation-learning",
  "visuomotor-control",
  "safety-monitoring",
  "demonstration-generation",
];

/** Papers listed under each area on /research, newest first. */
export const RESEARCH_PAPERS_SHOWN = 4;

export type ResearchFigure = {
  /** The paper the figure comes from, credited under it. */
  paper: Publication;
  image: string;
  alt: string;
  /** Optional caption, from the paper's own figure caption. */
  caption?: string;
  width: number;
  height: number;
};

export type ResearchArea = {
  slug: string;
  title: string;
  topics: string[];
  /** Paragraphs of plain text. */
  paragraphs: string[];
  /** Every paper with one of the area's topics, newest first. */
  papers: Publication[];
  figure?: ResearchFigure;
  /** Optional external link shown under the area text. */
  link?: ResearchLink;
};

export type ResearchLink = { label: string; url: string };

/** Optional `link: { label, url }` frontmatter. The url must be https. */
function optionalLink(data: Record<string, unknown>, relPath: string): ResearchLink | undefined {
  const value = data.link;
  if (value === undefined || value === null) return undefined;
  const invalid = () =>
    new Error(
      `Invalid "link" in ${relPath}, expected link: { label: "Visit ...", url: "https://..." }`,
    );
  if (typeof value !== "object" || Array.isArray(value)) throw invalid();
  const { label, url } = value as Record<string, unknown>;
  if (typeof label !== "string" || label.trim() === "") throw invalid();
  if (typeof url !== "string") throw invalid();
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw invalid();
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`"link.url" in ${relPath} must start with https://, got "${url}"`);
  }
  return { label: label.trim(), url };
}

/**
 * One file per area in content/research/. An area's papers are computed: every
 * publication whose `topics` include one of the area's `topics`, in the
 * publication order (newest first).
 */
export function getResearchAreas(): ResearchArea[] {
  const publications = getPublications();
  const knownTopics = new Set(publications.flatMap((p) => p.topics));

  const areas = readMarkdownDir("research").map(({ slug, data, body, relPath }) => {
    const topics = stringArray(data, "topics");
    if (topics.length === 0) {
      throw new Error(`Missing "topics" list in ${relPath}`);
    }
    for (const topic of topics) {
      if (!knownTopics.has(topic)) {
        throw new Error(
          `Unknown topic "${topic}" in ${relPath}, expected a "topics" value used in content/publications/`,
        );
      }
    }

    const paragraphs = body
      .split(/\n\s*\n/)
      .map((p) => p.replace(/\s+/g, " ").trim())
      .filter(Boolean);
    if (paragraphs.length === 0) {
      throw new Error(`Missing the area text below the frontmatter in ${relPath}`);
    }

    const papers = publications.filter((p) => p.topics.some((t) => topics.includes(t)));

    let figure: ResearchFigure | undefined;
    const figureSlug = optionalString(data, "figure");
    const image = optionalPublicFile(data, "image", relPath);
    if (image && !figureSlug) {
      throw new Error(
        `"image" in ${relPath} needs "figure": the paper the diagram comes from, so it can be credited`,
      );
    }
    if (figureSlug) {
      const paper = publications.find((p) => p.slug === figureSlug);
      if (!paper) {
        throw new Error(
          `Unknown paper "${figureSlug}" for "figure" in ${relPath}, expected the name of a file in content/publications/ without ".md"`,
        );
      }
      // The area's own diagram when it has one, otherwise the paper's figure.
      const src = image ?? paper.image;
      if (!src) {
        throw new Error(
          `"figure" in ${relPath} names ${figureSlug}, which has no "image"; set "image" in ${relPath} or pick a paper with a figure`,
        );
      }
      const alt = image ? optionalString(data, "imageAlt") : paper.imageAlt;
      if (image && !alt) {
        throw new Error(`Missing "imageAlt" in ${relPath}: describe the diagram in "image"`);
      }
      figure = {
        paper,
        image: src,
        alt: alt ?? "",
        caption: optionalString(data, "caption")?.trim(),
        ...imageSize(src),
      };
    }

    return {
      slug,
      title: requireString(data, "title", relPath),
      topics,
      paragraphs,
      papers,
      figure,
      link: optionalLink(data, relPath),
    };
  });

  const rank = (slug: string) => {
    const i = RESEARCH_AREA_ORDER.indexOf(slug);
    return i === -1 ? RESEARCH_AREA_ORDER.length : i;
  };
  const newest = (area: ResearchArea) => publications.indexOf(area.papers[0]);

  return areas.sort(
    (a, b) =>
      rank(a.slug) - rank(b.slug) || newest(a) - newest(b) || a.title.localeCompare(b.title),
  );
}
