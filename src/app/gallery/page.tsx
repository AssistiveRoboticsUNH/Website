import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PhotoGrid } from "@/components/gallery/photo-grid";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { JsonLd } from "@/components/shared/json-ld";
import { getGalleryGroups } from "@/data/gallery";
import { breadcrumbNode, graph, imageGalleryNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Photo Gallery",
  description:
    "Photos of Cognitive Assistive Robotics Lab members and robots at the University of New Hampshire, from lab events, outreach workshops and conferences.",
  path: "/gallery",
});

export default function GalleryPage() {
  const groups = getGalleryGroups();
  const photos = groups.flatMap((group) => group.photos);

  return (
    <>
      <JsonLd data={graph(breadcrumbNode("Gallery", "/gallery"), imageGalleryNode(photos))} />
      <PageHeader title="Gallery" bordered={false} />
      <Container>
        <div className="pb-section">
          <PhotoGrid groups={groups} />
        </div>
      </Container>
    </>
  );
}
