import sharp from "sharp";
import { readdirSync, statSync, renameSync } from "fs";
import { join, extname, basename, dirname } from "path";

const BASE = "./public/assets";

// Files to compress: [path, maxWidth, quality]
const targets = [
  // Large — high priority
  ["terapis/terapis-michael.png",  800, 85],  // 2.2 MB PNG → WebP
  ["env/env-4.jpg",               1920, 80],  // 1.4 MB
  ["founder/guruji.png",           600, 85],  // 520 KB PNG → WebP
  ["env/building.jpg",            1920, 80],  // 380 KB
  ["latihan/quantum.webp",        1200, 80],  // 349 KB
  ["env/env-6.jpg",               1920, 80],  // already deleted — skip
  ["founder/ma.jpg",               600, 85],  // 276 KB
  ["latihan/yoga.jpg",            1920, 80],  // 276 KB
  ["env/tim.JPG",                 1920, 80],  // 252 KB
  ["env/env-1.jpeg",              1920, 80],  // 243 KB
  ["latihan/meditasi.JPG",        1200, 82],  // 205 KB
  ["latihan/reiki.JPG",           1200, 82],  // 162 KB
  ["env/building-2.jpeg",         1920, 82],  // 163 KB
  // Doctor photos
  ["doctor/dokter-jeumpa.png",     400, 85],
  // Logo (PNG with transparency — keep PNG, just compress)
  ["logo/logo-colored.png",        400, 90],
  ["logo/logo-rec-colored.png",    600, 90],
  ["logo/logo-rec-white.png",      600, 90],
  ["logo/logo-white.png",          400, 90],
];

let totalBefore = 0;
let totalAfter  = 0;

for (const [rel, maxW, quality] of targets) {
  const src = join(BASE, rel);
  try { statSync(src); } catch { console.log(`SKIP (not found): ${rel}`); continue; }

  const sizeBefore = statSync(src).size;
  const ext = extname(src).toLowerCase();
  const tmp = src + ".tmp";

  try {
    let pipeline = sharp(src).resize({ width: maxW, withoutEnlargement: true });

    if ([".jpg", ".jpeg"].includes(ext)) {
      await pipeline.jpeg({ quality, mozjpeg: true }).toFile(tmp);
    } else if (ext === ".png") {
      // Convert PNG to WebP for photos, keep PNG for logos
      if (rel.startsWith("logo/")) {
        await pipeline.png({ quality, compressionLevel: 9 }).toFile(tmp);
      } else {
        // Convert to WebP — need to rename file
        const webpTmp = src.replace(/\.png$/i, ".webp.tmp");
        await pipeline.webp({ quality }).toFile(webpTmp);
        const webpDest = src.replace(/\.png$/i, ".webp");
        renameSync(webpTmp, webpDest);
        const sizeAfter = statSync(webpDest).size;
        const pct = Math.round((1 - sizeAfter / sizeBefore) * 100);
        console.log(`✓ ${rel} → .webp  ${(sizeBefore/1024).toFixed(0)}KB → ${(sizeAfter/1024).toFixed(0)}KB (-${pct}%)`);
        totalBefore += sizeBefore;
        totalAfter  += sizeAfter;
        // Remove original PNG
        import("fs").then(fs => fs.unlinkSync(src));
        continue;
      }
    } else if (ext === ".webp") {
      await pipeline.webp({ quality }).toFile(tmp);
    }

    renameSync(tmp, src);
    const sizeAfter = statSync(src).size;
    const pct = Math.round((1 - sizeAfter / sizeBefore) * 100);
    console.log(`✓ ${rel}  ${(sizeBefore/1024).toFixed(0)}KB → ${(sizeAfter/1024).toFixed(0)}KB (-${pct}%)`);
    totalBefore += sizeBefore;
    totalAfter  += sizeAfter;
  } catch (err) {
    console.error(`✗ ${rel}: ${err.message}`);
    try { import("fs").then(fs => fs.unlinkSync(tmp)); } catch {}
  }
}

console.log(`\nTotal: ${(totalBefore/1024/1024).toFixed(1)}MB → ${(totalAfter/1024/1024).toFixed(1)}MB (saved ${((totalBefore-totalAfter)/1024/1024).toFixed(1)}MB)`);
