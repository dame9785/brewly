import type { Prisma } from '@/generated/prisma/client';

import { prisma } from '@/lib/prisma';

// Create a new category in the database.
export async function createCategory(data: Prisma.CategoryCreateInput) {
  return await prisma.category.create({
    data,
  });
}
