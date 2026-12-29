import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PhotoGrid } from "@/components/gallery/photo-grid";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { JsonLd } from "@/components/shared/json-ld";
import { getGalleryGroups } from "@/data/gallery";
import { blurDataURL } from "@/lib/placeholder";
import { breadcrumbNode, graph, imageGalleryNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Photo Gallery",
  description:
    "Photos of Cognitive Assistive Robotics Lab members and robots at the University of New Hampshire, from lab events, outreach workshops and conferences.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const groups = await Promise.all(
    getGalleryGroups().map(async (group) => ({
      ...group,
      photos: await Promise.all(
        group.photos.map(async (photo) => ({ ...photo, blur: await blurDataURL(photo.image) })),
      ),
    })),
  );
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
