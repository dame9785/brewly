import { useQuery } from '@tanstack/react-query';

import { getFeaturedCategoriesFn } from '@/server/categories/category.functions';

export function useFeaturedCategories() {
  return useQuery({
    queryKey: ['categories', 'featured'],
    queryFn: () => getFeaturedCategoriesFn(),
  });
}
