import { getActiveProducts } from '@/server/products/product.repository';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

// Get all active products for the webshop.
export async function getActiveProductsService() {
  return await getActiveProducts();
}
