import { getActiveProducts, getActiveProductBySlug } from '@/server/products/product.repository';
import { handlePrismaError } from '../errors/handlePrismaError';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

// Get all active products for the webshop.
export async function getActiveProductsService() {
  try {
    return await getActiveProducts();
  } catch (error) {
    handlePrismaError(error);
  }
}

// Get one active product by slug.
export async function getActiveProductBySlugService(slug: string) {
  try {
    return await getActiveProductBySlug(slug);
  } catch (error) {
    handlePrismaError(error);
  }
}
