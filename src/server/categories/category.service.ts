import {
  createCategory,
  getCategories,
  getCategoryById,
  deleteCategory,
  getFeaturedCategories,
  updateCategory,
} from '@/server/categories/category.repository';

import type { Prisma } from '@/generated/prisma/client';
import type { FeaturedCategory } from '@/types/categories';

// Create a category.
export async function createCategoryService(data: Prisma.CategoryCreateInput) {
  return await createCategory(data);
}

// Get all categories. (ADMIN ONLU)
export async function getCategoriesService() {
  return await getCategories();
}

// Get a category by ID. (ADMIN ONLY)
export async function getCategoryByIdService(id: number) {
  const category = await getCategoryById(id);

  if (!category) {
    throw new Error('Category not found.');
  }

  return category;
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

  return await deleteCategory(id);
}

// Get the first 3 active categories for the homepage.
export async function getFeaturedCategoriesService(): Promise<FeaturedCategory[]> {
  return await getFeaturedCategories();
}

// Update a category.
export async function updateCategoryService(id: number, data: Prisma.CategoryUpdateInput) {
  // Ensure the category exists.
  const category = await getCategoryById(id);

  if (!category) {
    throw new Error('Category not found.');
  }

  // Update category in database.
  return await updateCategory(id, data);
}
