import {
  createCategory,
  getCategories,
  getCategoryById,
  deleteCategory,
  getFeaturedCategories,
  updateCategory,
} from '@/server/categories/category.repository';

import { AppError } from '@/server/errors/AppError';
import { handlePrismaError } from '@/server/errors/handlePrismaError';

import type { Prisma } from '@/generated/prisma/client';
import type { FeaturedCategory } from '@/types/categories';

// Create a category.
export async function createCategoryService(data: Prisma.CategoryCreateInput) {
  try {
    return await createCategory(data);
  } catch (error) {
    handlePrismaError(error);
  }
}

// Get all categories. (ADMIN ONLY)
export async function getCategoriesService() {
  try {
    return await getCategories();
  } catch (error) {
    handlePrismaError(error);
  }
}

// Get a category by ID. (ADMIN ONLY)
export async function getCategoryByIdService(id: number) {
  try {
    const category = await getCategoryById(id);

    if (!category) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        message: 'The requested category could not be found.',
      });
    }

    return category;
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    handlePrismaError(error);
  }
}

// Delete a category after validating that it can be removed.
export async function deleteCategoryService(id: number) {
  const category = await getCategoryByIdService(id);

  if (category._count.products > 0) {
    throw new AppError({
      statusCode: 409,
      code: 'CONFLICT',
      message: 'This category cannot be deleted because it contains products.',
    });
  }

  try {
    return await deleteCategory(id);
  } catch (error) {
    handlePrismaError(error);
  }
}

// Get the first 3 active categories for the homepage.
export async function getFeaturedCategoriesService(): Promise<FeaturedCategory[]> {
  try {
    return await getFeaturedCategories();
  } catch (error) {
    handlePrismaError(error);
  }
}

// Update a category.
export async function updateCategoryService(id: number, data: Prisma.CategoryUpdateInput) {
  await getCategoryByIdService(id);

  try {
    return await updateCategory(id, data);
  } catch (error) {
    handlePrismaError(error);
  }
}
