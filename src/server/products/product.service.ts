import { getActiveProducts, getActiveProductBySlug } from '@/server/products/product.repository';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

// Get all active products for the webshop.
export async function getActiveProductsService() {
  return await getActiveProducts();
}

// Get one active product by slug.
export async function getActiveProductBySlugService(slug: string) {
  return await getActiveProductBySlug(slug);
}
