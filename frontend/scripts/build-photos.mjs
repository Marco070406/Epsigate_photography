/**
 * Prepares the photos of /public for the web: light WebP copies in several
 * widths (public/photos), their size and a tiny blurred preview (lib/photo-manifest.json).
 * Run `npm run photos` after adding or replacing a photo in /public.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import sharp from "sharp";

const SOURCE = "public";
const OUTPUT = "public/photos";
const MANIFEST = "lib/photo-manifest.json";
const WIDTHS = [400, 640, 960, 1440];
const QUALITY = 72;
const PREVIEW_WIDTH = 16;

async function buildPhoto(file) {
  const source = await readFile(`${SOURCE}/${file}`);
  // The hash changes with the photo or the settings: browsers can cache for good
  const hash = createHash("sha256").update(source).update(`${WIDTHS}${QUALITY}`).digest("hex").slice(0, 8);
  const base = `${file.replace(/\.jpg$/, "")}.${hash}`;
  const { width: original, height } = await sharp(source).metadata();
  const widths = [...WIDTHS.filter((width) => width < original), Math.min(original, WIDTHS.at(-1))];

  await Promise.all(
    [...new Set(widths)].map((width) =>
      sharp(source).resize({ width }).webp({ quality: QUALITY, effort: 6 }).toFile(`${OUTPUT}/${base}-${width}.webp`)
    )
  );
  const preview = await sharp(source).resize({ width: PREVIEW_WIDTH }).webp({ quality: 40 }).toBuffer();
  return [`/${file}`, { base, width: original, height, widths: [...new Set(widths)], blur: `data:image/webp;base64,${preview.toString("base64")}` }];
}

await rm(OUTPUT, { recursive: true, force: true });
await mkdir(OUTPUT, { recursive: true });
const files = (await readdir(SOURCE)).filter((file) => file.endsWith(".jpg")).sort();
const entries = [];
for (const file of files) entries.push(await buildPhoto(file));
await writeFile(MANIFEST, `${JSON.stringify(Object.fromEntries(entries), null, 1)}\n`);
console.log(`${files.length} photos prêtes dans ${OUTPUT}`);
