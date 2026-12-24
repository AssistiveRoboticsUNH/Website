import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Loader for `content/`. Each `.md` file is one entry; files starting with `_`
 * are templates and skipped. Adding a file is enough, no code change needed.
 */
export type MarkdownEntry = {
  slug: string;
  data: Record<string, unknown>;
  body: string;
  relPath: string;
};

export function readMarkdownDir(dirName: string): MarkdownEntry[] {
  const dir = path.join(process.cwd(), "content", dirName);
  const files = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
    .sort();

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data, content } = matter(raw);
    return {
      slug: file.replace(/\.md$/, ""),
      data,
      body: content.trim(),
      relPath: `content/${dirName}/${file}`,
    };
  });
}

/** Required frontmatter string. Fails the build naming the file and field. */
export function requireString(
  data: Record<string, unknown>,
  field: string,
  filePath: string,
): string {
  const value = data[field];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Missing required frontmatter "${field}" in ${filePath}`);
  }
  return value;
}

export function requireNumber(
  data: Record<string, unknown>,
  field: string,
  filePath: string,
): number {
  const value = data[field];
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new Error(
      `Missing required numeric frontmatter "${field}" in ${filePath}`,
    );
  }
  return value;
}

export function optionalString(
  data: Record<string, unknown>,
  field: string,
): string | undefined {
  const value = data[field];
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

export function stringArray(
  data: Record<string, unknown>,
  field: string,
): string[] {
  const value = data[field];
  return Array.isArray(value)
    ? value.filter((v): v is string => typeof v === "string")
    : [];
}

/**
 * Optional frontmatter path to a file under public/, e.g. `/images/team/x.jpg`.
 * Fails the build naming the file and field when the path does not exist.
 */
export function optionalPublicFile(
  data: Record<string, unknown>,
  field: string,
  filePath: string,
): string | undefined {
  const value = optionalString(data, field);
  if (value && !fs.existsSync(path.join(process.cwd(), "public", value))) {
    throw new Error(
      `Missing file "public${value.startsWith("/") ? "" : "/"}${value}" for "${field}" in ${filePath}`,
    );
  }
  return value;
}
