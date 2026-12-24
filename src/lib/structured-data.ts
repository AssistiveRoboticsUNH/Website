import type { GalleryPhoto } from "@/data/gallery";
import { SITE } from "@/data/site";
import type { TeamMember } from "@/data/team";
import { publicationLinks, type Publication } from "@/lib/publications";

/**
 * schema.org JSON-LD builders. Every page emits one `@graph`; nodes refer to
 * the lab and the site by `@id` so search engines join them into one entity.
 */
type Node = Record<string, unknown>;

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;
const absolute = (path: string) => (path.startsWith("http") ? path : `${SITE.url}${path}`);

/** A person's card on /team, which is also their node's @id. */
const personUrl = (slug: string) => `${SITE.url}/team#${slug}`;

const UNH = {
  "@type": "CollegeOrUniversity",
  name: SITE.address.university,
  url: "https://www.unh.edu/",
} as const;

/** schema.org jobTitle by group. The PI keeps her own role. */
const JOB_TITLE: Partial<Record<TeamMember["group"], string>> = {
  phd: "Doctor of Philosophy student",
  masters: "Masters student",
  undergrad: "Undergraduate student",
  researcher: "Researcher",
};

export function graph(...nodes: Node[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function organizationNode(): Node {
  return {
    "@type": "ResearchOrganization",
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: `${SITE.shortName} Lab`,
    description: SITE.description,
    url: SITE.url,
    email: SITE.email,
    logo: absolute("/images/brand/carl-logo.png"),
    image: absolute("/images/lab/lab-team-2026.jpg"),
    sameAs: [SITE.github],
    knowsAbout: [
      "Imitation learning",
      "Learning from demonstration",
      "Visuomotor control",
      "Visuomotor policies",
      "Run-time safety monitoring",
      "Robot policy failure detection",
      "Synthetic demonstration generation",
      "Demonstration data quality",
    ],
    parentOrganization: {
      ...UNH,
      department: { "@type": "Organization", name: SITE.address.department },
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.address.building}, ${SITE.address.room}`,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: "US",
    },
  };
}

export function webSiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: SITE.url,
    name: SITE.name,
    alternateName: SITE.shortName,
    inLanguage: "en-US",
    publisher: { "@id": ORG_ID },
  };
}

/** Home → page trail, for the breadcrumb shown in search results. */
export function breadcrumbNode(name: string, path: string): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name, item: absolute(path) },
    ],
  };
}

/**
 * The month a paper came out, for `datePublished`. A paper dated to a future
 * year (an accepted paper whose venue has not happened yet) is only public as
 * its arXiv post, so it takes the arXiv id's YYMM.
 */
function publishedDate(paper: Publication): string {
  const arxivMonth = paper.arxiv?.match(/^(\d{2})(\d{2})\./);
  if (paper.year > new Date().getFullYear() && arxivMonth) {
    return `20${arxivMonth[1]}-${arxivMonth[2]}`;
  }
  return paper.month ? `${paper.year}-${String(paper.month).padStart(2, "0")}` : String(paper.year);
}

/** A paper; authors who are on /team link to their Person node by @id. */
export function scholarlyArticleNode(paper: Publication, team: TeamMember[] = []): Node {
  const links = publicationLinks(paper).map((l) => l.href);
  const byName = new Map(team.map((member) => [member.name, member.slug]));
  return {
    "@type": "ScholarlyArticle",
    headline: paper.title,
    name: paper.title,
    abstract: paper.summary || undefined,
    author: paper.authors.map((name) => {
      const slug = byName.get(name);
      return slug ? { "@type": "Person", "@id": personUrl(slug), name } : { "@type": "Person", name };
    }),
    datePublished: publishedDate(paper),
    ...(paper.kind === "preprint"
      ? { publisher: { "@type": "Organization", name: "arXiv", url: "https://arxiv.org/" } }
      : { publication: { "@type": "PublicationEvent", name: paper.venueFull ?? paper.venue } }),
    keywords: paper.topics.join(", ") || undefined,
    ...(links[0] ? { url: links[0] } : {}),
    ...(links.length > 1 ? { sameAs: links.slice(1) } : {}),
    ...(paper.doi ? { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi } } : {}),
    ...(paper.image ? { image: absolute(paper.image) } : {}),
    sourceOrganization: { "@id": ORG_ID },
  };
}

/** "Payload Networks (owner)" as "Payload Networks": an organization's name only. */
const organizationName = (now: string) => now.replace(/\s*\([^)]*\)/g, "").trim();

export function personNode(member: TeamMember): Node {
  const profiles = member.links.filter((l) => !l.href.startsWith("mailto:")).map((l) => l.href);
  const alum = member.group === "alumni";
  const jobTitle = member.group === "pi" ? member.role : JOB_TITLE[member.group];
  return {
    "@type": "Person",
    "@id": personUrl(member.slug),
    url: personUrl(member.slug),
    name: member.name,
    ...(jobTitle ? { jobTitle } : {}),
    ...(member.image ? { image: absolute(member.image) } : {}),
    ...(alum
      ? {
          alumniOf: { "@id": ORG_ID },
          ...(member.now
            ? { worksFor: { "@type": "Organization", name: organizationName(member.now) } }
            : {}),
        }
      : { affiliation: { "@id": ORG_ID } }),
    ...(member.group === "pi" ? { worksFor: UNH } : {}),
    ...(profiles.length ? { sameAs: profiles } : {}),
  };
}

export function imageGalleryNode(photos: GalleryPhoto[]): Node {
  return {
    "@type": "ImageGallery",
    name: `${SITE.name} gallery`,
    url: absolute("/gallery"),
    about: { "@id": ORG_ID },
    image: photos.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: absolute(photo.image),
      description: photo.alt,
      width: photo.width,
      height: photo.height,
      dateCreated: photo.date,
      creditText: SITE.name,
      copyrightNotice: `© ${SITE.name}`,
    })),
  };
}
