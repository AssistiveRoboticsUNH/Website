import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { areaLayouts, ResearchAreaSection } from "@/components/research/research-area";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbNode, graph } from "@/lib/structured-data";
import { getResearchAreas, RESEARCH_VISION } from "@/data/research";

export const metadata: Metadata = pageMetadata({
  title: "Research: Imitation Learning and Robot Safety",
  description:
    "Robot learning research at UNH: imitation learning from few demonstrations, visuomotor control, run-time safety monitoring of learned policies, and demonstration data quality.",
  path: "/research",
});

export default function ResearchPage() {
  const areas = getResearchAreas();
  const layouts = areaLayouts(areas);

  return (
    <>
      <JsonLd data={graph(breadcrumbNode("Research", "/research"))} />
      <PageHeader
        title="Research"
        lead={RESEARCH_VISION}
        aside={
          // The areas below, so the lead never sits beside an empty half-page.
          <ul aria-label="Research areas" className="border-t border-line">
            {areas.map((area) => (
              <li key={area.slug} className="border-b border-line">
                <a
                  href={`#${area.slug}`}
                  className="group flex items-center justify-between gap-4 py-3.5 text-ink-900"
                >
                  <span className="font-medium">{area.title}</span>
                  <span
                    aria-hidden
                    className="text-slate-400 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-ink-900"
                  >
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ul>
        }
      />

      <Container>
        {areas.map((area, i) => (
          <ResearchAreaSection key={area.slug} area={area} layout={layouts[i]} />
        ))}
      </Container>
    </>
  );
}
