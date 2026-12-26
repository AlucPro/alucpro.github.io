import {
  validateProducts,
  type ProductCodeSnippet,
  type ProductConfig,
  type ProductDisclosure,
  type ProductFeature,
  type ProductHeroConfig,
  type ProductInstallConfig,
  type ProductLink,
  type ProductMedia,
  type ProductRequirement,
  type ProductSpecRow,
  type ProductSpecsConfig,
  type ProductToolbarConfig,
} from './schema.ts';
import { tabbymark } from './tabbymark.ts';

/**
 * Product registry.
 *
 * To register a new product:
 * 1. Create `src/content/products/<slug>.ts` exporting a `ProductConfig`.
 * 2. Import and append it to the array passed to `validateProducts([...])`.
 */
export const products: ProductConfig[] = validateProducts([tabbymark]);

export function getProductBySlug(slug: string): ProductConfig | undefined {
  return products.find((product) => product.slug === slug);
}

export { validateProducts };
export type {
  ProductCodeSnippet,
  ProductConfig,
  ProductDisclosure,
  ProductFeature,
  ProductHeroConfig,
  ProductInstallConfig,
  ProductLink,
  ProductMedia,
  ProductRequirement,
  ProductSpecRow,
  ProductSpecsConfig,
  ProductToolbarConfig,
};
