import { createCategory } from '@/server/categories/category.repository';

import type { Prisma } from '@/generated/prisma/client';

// Create a category using the repository layer.
export async function createCategoryService(data: Prisma.CategoryCreateInput) {
  // Save the category in the database.
  return await createCategory(data);
}
