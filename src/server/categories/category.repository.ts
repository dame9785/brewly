import type { Prisma } from '@/generated/prisma/client';

import { prisma } from '@/lib/prisma';

// Create a new category in the database. (ADMIN only).
export async function createCategory(data: Prisma.CategoryCreateInput) {
  return await prisma.category.create({
    data,
  });
}

// Get all categories (ADMIN only).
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

// Delete a category by ID.
export async function deleteCategory(id: number) {
  return await prisma.category.delete({
    where: { id },
  });
}

// Get the first 3 active categories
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
