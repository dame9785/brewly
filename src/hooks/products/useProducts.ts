import { useQuery } from '@tanstack/react-query';

import { getActiveProductsFn } from '@/server/products/product.functions';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => getActiveProductsFn(),
  });
}
