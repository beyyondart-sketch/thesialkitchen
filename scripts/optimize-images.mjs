// Converts every JPG/PNG in /assets-src into an optimised WebP in /public/images.
// Usage: npm run images
// Next.js <Image> then serves AVIF/WebP at the right size for every device.
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("assets-src");
const OUT = path.resolve("public/images");
const MAX_WIDTH = 2000;

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const name = file.replace(/\.(jpe?g|png)$/i, "");
  const input = path.join(SRC, file);
  const output = path.join(OUT, `${name}.webp`);
  const info = await sharp(input)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(output);
  console.log(`✓ ${name}.webp  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);

  if (name === "hero-feast") {
    await sharp(input).resize(1200, 630, { fit: "cover", position: "right" }).jpeg({ quality: 82 }).toFile(path.resolve("public/og-image.jpg"));
    console.log("✓ og-image.jpg  1200×630");
  }
}
