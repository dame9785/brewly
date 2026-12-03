import { createServerFn } from '@tanstack/react-start';
import { getRequestHeaders } from '@tanstack/react-start/server';

import { del } from '@vercel/blob';
import { z } from 'zod';

import { auth } from '@/lib/auth/auth';

import { categorySchema } from '@/validations/category/category-schema';

import {
  createCategoryService,
  getCategoriesService,
  getCategoryByIdService,
  updateCategoryService,
  deleteCategoryService,
  getFeaturedCategoriesService,
} from '@/server/categories/category.service';

// ==========================================
// SHARED – AUTHORIZATION
// ==========================================

// Ensure the current user has ADMIN access.
async function requireAdmin() {
  const session = await auth.api.getSession({
    headers: getRequestHeaders(),
  });

  if (!session || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized: Admin access required.');
  }

  return session;
}

// ==========================================
// ADMIN – CATEGORY MANAGEMENT
// ==========================================

// Get all categories.
export const getCategoriesFn = createServerFn({ method: 'GET' }).handler(async () => {
  await requireAdmin();

  return await getCategoriesService();
});

// Get a category by ID.
export const getCategoryByIdFn = createServerFn({ method: 'GET' })
  .validator(
    z.object({
      id: z.number().int().positive(),
    }),
  )
  .handler(async ({ data }) => {
    await requireAdmin();

    return await getCategoryByIdService(data.id);
  });

// Create a category.
export const createCategoryFn = createServerFn({ method: 'POST' })
  .validator(categorySchema)
  .handler(async ({ data }) => {
    await requireAdmin();

    return await createCategoryService({
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      imageUrl: data.imageUrl || null,
      isActive: data.isActive,
    });
  });

// Update an existing category.
export const updateCategoryFn = createServerFn({ method: 'POST' })
  .validator(
    categorySchema.extend({
      id: z.number().int().positive(),
    }),
  )
  .handler(async ({ data }) => {
    await requireAdmin();

    return await updateCategoryService(data.id, {
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      imageUrl: data.imageUrl || null,
      isActive: data.isActive,
    });
  });

// Delete a category.
export const deleteCategoryFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      id: z.number().int().positive(),
    }),
  )
  .handler(async ({ data }) => {
    await requireAdmin();

    const category = await deleteCategoryService(data.id);

    // Delete the category image from Vercel Blob if one exists.
    if (category.imageUrl) {
      await del(category.imageUrl);
    }

    return { success: true };
  });

// Delete a category image from Vercel Blob.
export const deleteCategoryImageFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      url: z.string().url(),
    }),
  )
  .handler(async ({ data }) => {
    await requireAdmin();

    const imageUrl = new URL(data.url);

    // Only allow deleting images from the category folder.
    if (
      !imageUrl.hostname.endsWith('.public.blob.vercel-storage.com') ||
      !imageUrl.pathname.startsWith('/categories/')
    ) {
      throw new Error('Invalid category image URL.');
    }

    await del(data.url);

    return { success: true };
  });

// ==========================================
// PUBLIC – CATEGORY DISPLAY
// ==========================================

// Get the first 3 active categories for the homepage.
export const getFeaturedCategoriesFn = createServerFn({ method: 'GET' }).handler(async () => {
  return await getFeaturedCategoriesService();
});
