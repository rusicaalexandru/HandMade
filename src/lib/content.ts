import { z } from 'astro/zod';
import productsJson from '../data/products.json';
import categoriesJson from '../data/categories.json';
import latestJson from '../data/latest.json';

/**
 * Validation happens at build time. If a product references a category that
 * does not exist, or a required translated field is missing, the build stops
 * with a readable error instead of shipping a broken page.
 */

const localizedText = z.object({
  en: z.string().min(1, 'English text is required'),
  pt: z.string().min(1, 'Portuguese text is required'),
});

export const categorySchema = z.object({
  id: z
    .string()
    .regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers and dashes only'),
  name: localizedText,
  description: localizedText,
});

export const productSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers and dashes only'),
    category: z.string().min(1),
    name: localizedText,
    priceMin: z.number().positive(),
    priceMax: z.number().positive(),
    images: z.array(z.string().min(1)).min(1, 'Add at least one image filename'),
    description: localizedText,
    materials: localizedText,
    availability: z.enum(['available', 'made-to-order', 'sold']),
    featured: z.boolean().default(false),
    dateAdded: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'),
  })
  .refine((product) => product.priceMax >= product.priceMin, {
    message: 'priceMax must be greater than or equal to priceMin',
    path: ['priceMax'],
  });

export const latestMetaSchema = z.object({
  file: z.string().min(1),
  title: localizedText.optional(),
  description: localizedText.optional(),
  sold: z.boolean().default(false),
});

export type Category = z.infer<typeof categorySchema>;
export type Product = z.infer<typeof productSchema>;
export type LatestMeta = z.infer<typeof latestMetaSchema>;
export type Availability = Product['availability'];

function formatIssues(error: z.ZodError): string {
  return error.issues
    .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
    .join('\n');
}

function parseList<T>(
  schema: z.ZodType<T>,
  data: unknown,
  label: string,
): T[] {
  const result = schema.array().safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid ${label}:\n${formatIssues(result.error)}`);
  }
  return result.data;
}

function assertUniqueIds(items: Array<{ id: string }>, label: string): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      throw new Error(`Duplicate ${label} id "${item.id}" in the data file.`);
    }
    seen.add(item.id);
  }
}

export const categories = parseList(
  categorySchema,
  categoriesJson,
  'categories in src/data/categories.json',
);

assertUniqueIds(categories, 'category');

const categoryIds = new Set(categories.map((category) => category.id));

const parsedProducts = parseList(
  productSchema,
  productsJson,
  'products in src/data/products.json',
);

assertUniqueIds(parsedProducts, 'product');

for (const product of parsedProducts) {
  if (!categoryIds.has(product.category)) {
    throw new Error(
      `Product "${product.id}" uses category "${product.category}", but that category does not exist. Add it to src/data/categories.json first.`,
    );
  }
}

export const products: Product[] = [...parsedProducts].sort((a, b) =>
  b.dateAdded.localeCompare(a.dateAdded),
);

export const latestMeta: LatestMeta[] = parseList(
  latestMetaSchema,
  latestJson,
  'latest work metadata in src/data/latest.json',
);

const latestFiles = new Set<string>();
for (const meta of latestMeta) {
  if (latestFiles.has(meta.file)) {
    throw new Error(
      `src/data/latest.json lists "${meta.file}" more than once. Keep one entry per filename.`,
    );
  }
  latestFiles.add(meta.file);
}
