// Builds lib/blur-data.json: a tiny blurred WebP (as a data URL) for every
// photo under public/images and public/gallery/full, keyed by its public src.
// Heroes pass these to next/image as `blurDataURL`, so the page paints the
// photo's colours immediately instead of a black box while the full image
// loads. Re-run after adding or replacing photos: `npm run blur`.
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const DIRS = ["images", "gallery/full"];
const OUT = path.join(ROOT, "lib", "blur-data.json");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const files = await Promise.all(
    entries.map((e) => {
      const full = path.join(dir, e.name);
      return e.isDirectory() ? walk(full) : [full];
    })
  );
  return files.flat();
}

const files = (await Promise.all(DIRS.map((d) => walk(path.join(PUBLIC, d)))))
  .flat()
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort();

const out = {};
for (const file of files) {
  const buf = await sharp(file).resize(24).webp({ quality: 50 }).toBuffer();
  const src = "/" + path.relative(PUBLIC, file).split(path.sep).join("/");
  out[src] = `data:image/webp;base64,${buf.toString("base64")}`;
}

await writeFile(OUT, JSON.stringify(out, null, 2) + "\n");
console.log(`wrote ${Object.keys(out).length} placeholders to ${path.relative(ROOT, OUT)}`);
