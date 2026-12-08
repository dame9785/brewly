import { createServerFn } from '@tanstack/react-start';

import { getActiveProductBySlugService, getActiveProductsService } from '@/server/products/product.service';

// Middlewares for handling errors & global errorFn
import { errorHandlingMiddleware } from '@/server/middleware/error-handling.middleware';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

// Get actice products
export const getActiveProductsFn = createServerFn({ method: 'GET' }).handler(async () => {
  return await getActiveProductsService();
});

// Get product by slug
export const getActiveProductBySlugFn = createServerFn({ method: 'GET' })
  .middleware([errorHandlingMiddleware])
  .validator((slug: string) => slug)
  .handler(async ({ data }) => {
    return await getActiveProductBySlugService(data);
  });
