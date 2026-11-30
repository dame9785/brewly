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
