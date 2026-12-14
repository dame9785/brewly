import { createServerFn } from '@tanstack/react-start';

import {
  createProductService,
  getActiveProductBySlugService,
  getActiveProductsService,
  getAllProductsService,
} from '@/server/products/product.service';

import { productSchema } from '@/validations/products/product-schema';
import { requireAdmin } from '#/lib/auth/auth-guards';

import { errorHandlingMiddleware } from '@/server/middleware/error-handling.middleware';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

// Get all active products.
export const getActiveProductsFn = createServerFn({ method: 'GET' })
  .middleware([errorHandlingMiddleware])
  .handler(async () => {
    return await getActiveProductsService();
  });

// Get product by slug.
export const getActiveProductBySlugFn = createServerFn({ method: 'GET' })
  .middleware([errorHandlingMiddleware])
  .validator((slug: string) => slug)
  .handler(async ({ data }) => {
    return await getActiveProductBySlugService(data);
  });

// ==========================================
// ADMIN – PRODUCT MANAGEMENT
// ==========================================

// Create a new product.
export const createProductFn = createServerFn({ method: 'POST' })
  .middleware([errorHandlingMiddleware])
  .validator(productSchema)
  .handler(async ({ data }) => {
    await requireAdmin();

    return await createProductService(data);
  });

export const getAllProductsFn = createServerFn({ method: 'GET' })
  .middleware([errorHandlingMiddleware])
  .handler(async () => {
    await requireAdmin();
    return await getAllProductsService();
  });
