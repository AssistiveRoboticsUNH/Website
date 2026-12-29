import path from "node:path";
import sharp from "sharp";

const cache = new Map<string, Promise<string>>();

/**
 * A tiny blurred stand-in for a photo under public/, as a data URL for
 * next/image's `placeholder="blur"`. It is made at build time (every page is
 * static), so a photo that is still loading shows its own colours instead of
 * an empty box. About 150 bytes each.
 */
export function blurDataURL(publicPath: string): Promise<string> {
  let result = cache.get(publicPath);
  if (!result) {
    result = sharp(path.join(process.cwd(), "public", publicPath))
      .resize(12, 12, { fit: "inside" })
      .webp({ quality: 60 })
      .toBuffer()
      .then((buf) => `data:image/webp;base64,${buf.toString("base64")}`);
    cache.set(publicPath, result);
  }
  return result;
}
