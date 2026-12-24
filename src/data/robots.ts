import { optionalPublicFile, readMarkdownDir, requireString } from "@/lib/markdown";

export type Robot = {
  slug: string;
  name: string;
  maker: string;
  use: string;
  image?: string;
};

/** One file per robot in content/robots/, listed by maker then model name. */
export function getRobots(): Robot[] {
  return readMarkdownDir("robots")
    .map(({ slug, data, relPath }) => ({
      slug,
      name: requireString(data, "name", relPath),
      maker: requireString(data, "maker", relPath),
      use: requireString(data, "use", relPath),
      image: optionalPublicFile(data, "image", relPath),
    }))
    .sort((a, b) => a.maker.localeCompare(b.maker) || a.name.localeCompare(b.name));
}
