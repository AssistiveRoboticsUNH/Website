import {
  optionalPublicFile,
  optionalString,
  readMarkdownDir,
  requireString,
} from "@/lib/markdown";

/**
 * Groups in the order the Team page lists them. Nobody sets an order by hand:
 * within a group, people sort by last name; alumni sort by level, then last name.
 */
export const GROUPS = ["pi", "phd", "masters", "researcher", "undergrad", "alumni"] as const;
export type Group = (typeof GROUPS)[number];

function isGroup(value: string): value is Group {
  return (GROUPS as readonly string[]).includes(value);
}

/** Levels an alumni `degree` may take, in the order alumni are listed. */
export const LEVELS = ["phd", "masters", "researcher", "undergrad"] as const;
export type Level = (typeof LEVELS)[number];

function isLevel(value: string): value is Level {
  return (LEVELS as readonly string[]).includes(value);
}

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  group: Group;
  image?: string;
  funFact?: string;
  /** Alumni only: the level they held in the lab. */
  level?: Level;
  now?: string;
  bio: string;
  links: { label: string; href: string }[];
};

const LINK_FIELDS: { field: string; label: string; href: (v: string) => string }[] = [
  { field: "email", label: "Email", href: (v) => `mailto:${v}` },
  { field: "scholar", label: "Scholar", href: (v) => v },
  { field: "linkedin", label: "LinkedIn", href: (v) => v },
  { field: "github", label: "GitHub", href: (v) => v },
  { field: "twitter", label: "X", href: (v) => v },
  { field: "orcid", label: "ORCID", href: (v) => v },
  { field: "website", label: "Website", href: (v) => v },
];

/** Label for each group, shown under the name; alumni show the label of their level. */
export const DEFAULT_ROLE: Record<Group, string> = {
  pi: "Principal Investigator",
  phd: "Doctor of Philosophy",
  masters: "Masters",
  researcher: "Researcher",
  undergrad: "Undergraduate",
  alumni: "Alumni",
};

const lastName = (name: string) => name.trim().split(/\s+/).pop() ?? name;

const levelRank = (m: TeamMember) => (m.level ? LEVELS.indexOf(m.level) : LEVELS.length);

function compare(a: TeamMember, b: TeamMember): number {
  const byGroup = GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group);
  if (byGroup) return byGroup;
  if (a.group === "alumni") {
    const byLevel = levelRank(a) - levelRank(b);
    if (byLevel) return byLevel;
  }
  return lastName(a.name).localeCompare(lastName(b.name)) || a.name.localeCompare(b.name);
}

export function getTeam(): TeamMember[] {
  return readMarkdownDir("team")
    .map(({ slug, data, body, relPath }) => {
      const group = requireString(data, "group", relPath);
      if (!isGroup(group)) {
        throw new Error(
          `Unknown group "${group}" in ${relPath}, expected one of ${GROUPS.join(", ")}`,
        );
      }
      const role = optionalString(data, "role");
      if (role && group !== "pi") {
        throw new Error(
          `"role" is set in ${relPath}, but only the PI may set it; the label comes from the group`,
        );
      }
      const degree = optionalString(data, "degree");
      if (group !== "alumni" && degree) {
        throw new Error(`"degree" is set in ${relPath}, but it is for alumni only`);
      }
      if (group === "alumni" && !(degree && isLevel(degree))) {
        throw new Error(
          `Alumni "degree" in ${relPath} is "${degree ?? ""}", expected one of ${LEVELS.join(", ")}`,
        );
      }
      return {
        slug,
        name: requireString(data, "name", relPath),
        role: role ?? DEFAULT_ROLE[group],
        group,
        image: optionalPublicFile(data, "image", relPath),
        funFact: optionalString(data, "funFact"),
        level: degree && isLevel(degree) ? degree : undefined,
        now: optionalString(data, "now"),
        bio: body,
        links: LINK_FIELDS.flatMap(({ field, label, href }) => {
          const value = optionalString(data, field);
          return value ? [{ label, href: href(value) }] : [];
        }),
      };
    })
    .sort(compare);
}
