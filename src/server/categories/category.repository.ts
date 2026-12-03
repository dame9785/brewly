import type { Prisma } from '@/generated/prisma/client';

import { prisma } from '@/lib/prisma';

// ==========================================
// ADMIN – CATEGORY MANAGEMENT
// ==========================================

// Create a new category.
export async function createCategory(data: Prisma.CategoryCreateInput) {
  return await prisma.category.create({
    data,
  });
}

// Get all categories.
export async function getCategories() {
  return await prisma.category.findMany();
}

// Get a category by ID, including its product count.
export async function getCategoryById(id: number) {
  return await prisma.category.findUnique({
    where: { id },
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
  });
}

// Update an existing category.
export async function updateCategory(id: number, data: Prisma.CategoryUpdateInput) {
  return await prisma.category.update({
    where: { id },
    data,
  });
}

// Delete a category by ID.
export async function deleteCategory(id: number) {
  return await prisma.category.delete({
    where: { id },
  });
}

// ==========================================
// PUBLIC – CATEGORY DISPLAY
// ==========================================

// Get the first 3 active categories for the homepage.
export async function getFeaturedCategories() {
  return await prisma.category.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      createdAt: 'asc',
    },
    select: {
      name: true,
      description: true,
      imageUrl: true,
    },
    take: 3,
  });
}
