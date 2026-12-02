// Converts the source photos in .raw/ to responsive WebP files in public/images/.
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { basename, extname, join } from 'node:path';

const SRC = '.raw';
const OUT = 'public/images';
const WIDTHS = [1600]; // source photos are ~735px wide, so one size is enough

for (const file of readdirSync(SRC)) {
  const name = basename(file, extname(file));
  for (const w of WIDTHS) {
    const info = await sharp(join(SRC, file))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile(join(OUT, `${name}.webp`));
    console.log(name, w, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
  }
}
