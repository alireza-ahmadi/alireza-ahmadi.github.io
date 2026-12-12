import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';

const [source, destination] = process.argv.slice(2);
if (!source || !destination?.endsWith('.webp') || resolve(source) === resolve(destination)) {
  throw new Error('usage: npm run recipe-photo -- <original> <output.webp>');
}

await mkdir(dirname(destination), { recursive: true });
await sharp(source)
  .autoOrient()
  .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 88, effort: 5 })
  .toFile(destination);
