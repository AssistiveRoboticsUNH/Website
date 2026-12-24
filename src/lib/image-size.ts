import fs from "node:fs";
import path from "node:path";

/**
 * Reads the pixel size of a JPEG or PNG under public/, so layouts can keep
 * each photo's real proportions without hard-coding them in content files.
 */
export function imageSize(publicPath: string): { width: number; height: number } {
  const file = path.join(process.cwd(), "public", publicPath);
  const buf = fs.readFileSync(file);

  // PNG: width and height are big-endian at bytes 16 and 20.
  if (buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  // JPEG: walk the segments to the first start-of-frame marker.
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      const length = buf.readUInt16BE(offset + 2);
      const isFrame =
        marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isFrame) {
        return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
      }
      offset += 2 + length;
    }
  }

  throw new Error(`Cannot read image size of ${publicPath}; use a JPEG or PNG`);
}
