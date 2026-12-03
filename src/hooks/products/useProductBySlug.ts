import { useQuery } from '@tanstack/react-query';

import { getActiveProductBySlugFn } from '@/server/products/product.functions';

// ==========================================
// PUBLIC – PRODUCT DETAILS
// ==========================================

export function useProductBySlug(slug: string) {
  return useQuery({
    queryKey: ['products', slug],
    queryFn: () => getActiveProductBySlugFn({ data: slug }),
    enabled: Boolean(slug),
  });
}
