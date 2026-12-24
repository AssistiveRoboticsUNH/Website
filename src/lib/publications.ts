/** Publication type and link helpers. No fs, so client components can import it. */
/** Published papers come first within a year, then preprints, then workshop papers. */
export const PUBLICATION_KINDS = ["published", "preprint", "workshop"] as const;
export type PublicationKind = (typeof PUBLICATION_KINDS)[number];

export type Publication = {
  slug: string;
  title: string;
  authors: string[];
  year: number;
  month?: number;
  /** Short venue, e.g. "ICRA". "arXiv" for preprints. */
  venue: string;
  /** Full proceedings or journal name, shown on hover. */
  venueFull?: string;
  arxiv?: string;
  doi?: string;
  /** Any other link: proceedings PDF, project page. Labelled "PDF" or "Website". */
  url?: string;
  video?: string;
  topics: string[];
  kind: PublicationKind;
  /** Teaser figure, e.g. /images/publications/<file>.png */
  image?: string;
  imageAlt?: string;
  /** One sentence: what the paper does. */
  summary: string;
};

/** "PDF" for a direct PDF link (a .pdf file or an OpenReview PDF), otherwise "Website". */
function urlLabel(url: string): string {
  const bare = url.split(/[?#]/)[0].toLowerCase();
  return bare.endsWith(".pdf") || /^https?:\/\/(www\.)?openreview\.net\/pdf\b/.test(bare)
    ? "PDF"
    : "Website";
}

/** Links for a paper, published version first. */
export function publicationLinks(p: Publication): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  if (p.doi) links.push({ label: "Paper", href: `https://doi.org/${p.doi}` });
  if (p.url) links.push({ label: urlLabel(p.url), href: p.url });
  if (p.arxiv) links.push({ label: "arXiv", href: `https://arxiv.org/abs/${p.arxiv}` });
  return links;
}

/** The single best link for a paper's title. */
export function publicationUrl(p: Publication): string | undefined {
  return publicationLinks(p)[0]?.href;
}
