import {
  createCategory,
  getCategories,
  getCategoryById,
  deleteCategory,
  getFeaturedCategories,
} from '@/server/categories/category.repository';

import type { Prisma } from '@/generated/prisma/client';
import type { FeaturedCategory } from '@/types/categories';

// Create a category using the repository layer. (ADMIN only).
export async function createCategoryService(data: Prisma.CategoryCreateInput) {
  // Save the category in the database.
  return await createCategory(data);
}

// Get all categories (ADMIN only).
export async function getCategoriesService() {
  return await getCategories();
}

// Delete a category after validating that it can be removed.
export async function deleteCategoryService(id: number) {
  // Find category and count its related products.
  const category = await getCategoryById(id);

  // Ensure the category exists.
  if (!category) {
    throw new Error('Category not found.');
  }

  // Prevent deletion if products are assigned to the category.
  if (category._count.products > 0) {
    throw new Error(`Cannot delete this category because it contains ${category._count.products} products.`);
  }

  // Delete category from database.
  return await deleteCategory(id);
}

// Get the first 3 active categories for the homepage.
export async function getFeaturedCategoriesService(): Promise<FeaturedCategory[]> {
  return await getFeaturedCategories();
}
