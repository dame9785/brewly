import { useQuery } from '@tanstack/react-query';

import { getCategoriesFn } from '@/server/categories/category.functions';

import type { CategoryList } from '@/types/categories';

const useAdminCategories = () => {
  return useQuery<CategoryList>({
    queryKey: ['admin', 'categories'],
    queryFn: getCategoriesFn,
  });
};

export default useAdminCategories;
