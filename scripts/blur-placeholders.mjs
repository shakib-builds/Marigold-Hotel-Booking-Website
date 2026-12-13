// Builds src/lib/blur.json: a tiny blurred preview (data URL) for every photo in public/images.
// Run after adding or changing photos:  node scripts/blur-placeholders.mjs
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public/images");
const out = {};
for (const f of (await readdir(dir)).sort()) {
  if (!/\.(jpe?g|png|webp)$/i.test(f)) continue;
  const buf = await sharp(path.join(dir, f)).resize(16).blur(1).jpeg({ quality: 50 }).toBuffer();
  out[`/images/${f}`] = `data:image/jpeg;base64,${buf.toString("base64")}`;
}
await writeFile(path.join(process.cwd(), "src/lib/blur.json"), JSON.stringify(out, null, 0) + "\n");
console.log(`${Object.keys(out).length} placeholders written`);
