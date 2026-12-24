import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { PublicationList } from "@/components/publications/publication-list";
import { JsonLd } from "@/components/shared/json-ld";
import { TextLink } from "@/components/ui/text-link";
import { getPublications, publicationYears } from "@/data/publications";
import { SITE } from "@/data/site";
import { getTeam } from "@/data/team";
import { breadcrumbNode, graph, scholarlyArticleNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Publications on Robot Learning and Imitation Learning",
  description:
    "Papers from CARL at UNH on imitation learning, visuomotor policies, robot safety monitoring and demonstration generation, at venues including RSS, IROS, ICRA, CoRL and ICLR.",
  path: "/publications",
});

export default function PublicationsPage() {
  const publications = getPublications();
  const years = publicationYears(publications);
  const team = getTeam();
  // Author name → /team anchor, for linking lab members in the author lines.
  const people = Object.fromEntries(team.map((member) => [member.name, member.slug]));

  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbNode("Publications", "/publications"),
          ...publications.map((paper) => scholarlyArticleNode(paper, team)),
        )}
      />

      <PageHeader
        title="Publications"
        lead="Papers and preprints from the lab, newest first."
        meta={
          <>
            {publications.length} papers · {years[years.length - 1]}–{years[0]} ·{" "}
            <TextLink href={SITE.scholar}>Google Scholar</TextLink>
          </>
        }
      />

      <Container>
        <div className="pt-heading pb-section">
          <PublicationList publications={publications} years={years} people={people} />
        </div>
      </Container>
    </>
  );
}
