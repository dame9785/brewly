import { createServerFn } from '@tanstack/react-start';

import { getActiveProductsService } from '@/server/products/product.service';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

export const getActiveProductsFn = createServerFn({ method: 'GET' }).handler(async () => {
  return await getActiveProductsService();
});
