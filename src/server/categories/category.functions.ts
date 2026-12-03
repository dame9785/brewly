import { createServerFn } from '@tanstack/react-start';
import { getRequestHeaders } from '@tanstack/react-start/server';

import { del } from '@vercel/blob';
import { z } from 'zod';

import { auth } from '@/lib/auth/auth';

import { categorySchema } from '@/validations/category/category-schema';
import {
  createCategoryService,
  getCategoriesService,
  deleteCategoryService,
  getFeaturedCategoriesService,
  updateCategoryService,
  getCategoryByIdService,
} from '@/server/categories/category.service';

// Get all categories (ADMIN only).
export const getCategoriesFn = createServerFn({ method: 'GET' }).handler(async () => {
  // Get the current authenticated session.
  const session = await auth.api.getSession({
    headers: getRequestHeaders(),
  });

  // Ensure the user is authenticated and has ADMIN role.
  if (!session || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized: Admin access required.');
  }

  // Get all categories through the service layer.
  return await getCategoriesService();
});

// Create a category (ADMIN only).
export const createCategoryFn = createServerFn({ method: 'POST' })
  .validator(categorySchema)
  .handler(async ({ data }) => {
    // Get the current authenticated session.
    const session = await auth.api.getSession({
      headers: getRequestHeaders(),
    });

    // Ensure the user is authenticated and has ADMIN role.
    if (!session || session.user.role !== 'ADMIN') {
      throw new Error('Unauthorized: Admin access required.');
    }

    // Create the category through the service layer.
    return await createCategoryService({
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      imageUrl: data.imageUrl || null,
      isActive: data.isActive,
    });
  });

// Delete a category image from Vercel Blob (ADMIN only).
export const deleteCategoryImageFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      url: z.string().url(),
    }),
  )
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({
      headers: getRequestHeaders(),
    });

    if (!session || session.user.role !== 'ADMIN') {
      throw new Error('Unauthorized: Admin access required.');
    }

    const imageUrl = new URL(data.url);

    // Only allow deleting images from the category folder in Vercel Blob.
    if (
      !imageUrl.hostname.endsWith('.public.blob.vercel-storage.com') ||
      !imageUrl.pathname.startsWith('/categories/')
    ) {
      throw new Error('Invalid category image URL.');
    }

    await del(data.url);

    return { success: true };
  });

// Delete a category (ADMIN only).
export const deleteCategoryFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      id: z.number().int().positive(),
    }),
  )
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({
      headers: getRequestHeaders(),
    });

    if (!session || session.user.role !== 'ADMIN') {
      throw new Error('Unauthorized: Admin access required.');
    }

    // Delete category through the service layer.
    const category = await deleteCategoryService(data.id);

    // Delete category image from Vercel Blob if one exists.
    if (category.imageUrl) {
      await del(category.imageUrl);
    }

    return { success: true };
  });

// Get the first 3 active categories (PUBLIC).
export const getFeaturedCategoriesFn = createServerFn({ method: 'GET' }).handler(async () => {
  return await getFeaturedCategoriesService();
});

// Update a category (ADMIN only).
export const updateCategoryFn = createServerFn({ method: 'POST' })
  .validator(
    categorySchema.extend({
      id: z.number().int().positive(),
    }),
  )
  .handler(async ({ data }) => {
    // Get the current authenticated session.
    const session = await auth.api.getSession({
      headers: getRequestHeaders(),
    });

    // Ensure the user is authenticated and has ADMIN role.
    if (!session || session.user.role !== 'ADMIN') {
      throw new Error('Unauthorized: Admin access required.');
    }

    // Update category through the service layer.
    return await updateCategoryService(data.id, {
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      imageUrl: data.imageUrl || null,
      isActive: data.isActive,
    });
  });

// Get a category by ID (ADMIN only).
export const getCategoryByIdFn = createServerFn({ method: 'GET' })
  .validator(
    z.object({
      id: z.number().int().positive(),
    }),
  )
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({
      headers: getRequestHeaders(),
    });

    if (!session || session.user.role !== 'ADMIN') {
      throw new Error('Unauthorized: Admin access required.');
    }

    return await getCategoryByIdService(data.id);
  });
