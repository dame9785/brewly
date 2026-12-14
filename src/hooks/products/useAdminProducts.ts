import { useQuery } from '@tanstack/react-query';

import { getAllProductsFn } from '@/server/products/product.functions';

export function useAdminProducts() {
  return useQuery({
    queryKey: ['products', 'admin'],
    queryFn: () => getAllProductsFn(),
  });
}
