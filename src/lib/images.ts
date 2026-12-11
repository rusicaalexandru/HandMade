import type { ImageMetadata } from 'astro';
import { latestMeta } from './content';
import type { Localized } from '../i18n/utils';
import aboutPhoto from '../assets/about.jpg';

/**
 * Drop product photos in src/assets/products/ and latest-work photos in
 * src/assets/latest/. Filenames are resolved automatically — no imports to add.
 */

const productModules = import.meta.glob<ImageMetadata>(
  '../assets/products/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' },
);

const latestModules = import.meta.glob<ImageMetadata>(
  '../assets/latest/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' },
);

function fileName(path: string): string {
  return path.split(/[\\/]/).pop() ?? path;
}

function titleFromFileName(file: string): string {
  return file
    .replace(/\.[^.]+$/, '')
    .replace(/^\d{4}-\d{2}-\d{2}-/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

const productImageMap = new Map(
  Object.entries(productModules).map(([path, image]) => [fileName(path), image]),
);

export function productImages(files: string[], productId: string): ImageMetadata[] {
  return files.map((file) => {
    const image = productImageMap.get(file);
    if (!image) {
      throw new Error(
        `Product "${productId}" references "${file}", but that file is not in src/assets/products/. Add the photo or update src/data/products.json.`,
      );
    }
    return image;
  });
}

export interface LatestEntry {
  file: string;
  image: ImageMetadata;
  date: string | null;
  autoTitle: string;
  title?: Localized;
  description?: Localized;
  sold: boolean;
}

const latestImageMap = new Map(
  Object.entries(latestModules).map(([path, image]) => [fileName(path), image]),
);

for (const meta of latestMeta) {
  if (!latestImageMap.has(meta.file)) {
    throw new Error(
      `src/data/latest.json mentions "${meta.file}", but that photo is not in src/assets/latest/. Add the photo or remove the metadata entry.`,
    );
  }
}

function dateFromFileName(file: string): string | null {
  const match = file.match(/^(\d{4}-\d{2}-\d{2})-/);
  return match ? match[1] : null;
}

export const latestEntries: LatestEntry[] = Array.from(
  latestImageMap.entries(),
)
  .map(([file, image]) => {
    const meta = latestMeta.find((entry) => entry.file === file);
    return {
      file,
      image,
      date: dateFromFileName(file),
      autoTitle: titleFromFileName(file),
      title: meta?.title,
      description: meta?.description,
      sold: meta?.sold ?? false,
    };
  })
  .sort((a, b) => {
    const dateCompare = (b.date ?? '').localeCompare(a.date ?? '');
    return dateCompare !== 0 ? dateCompare : b.file.localeCompare(a.file);
  });

export { aboutPhoto };
