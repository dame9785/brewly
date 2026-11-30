import { z } from 'zod';

// Category validation schema
export const categorySchema = z.object({
  // Category name: Remove whitespace and enforce length limits.
  name: z
    .string()
    .trim()
    .min(2, 'Category name must be at least 2 characters')
    .max(50, 'Category name cannot exceed 50 characters'),

  // Slug: Only lowercase letters, numbers and hyphens are allowed.
  slug: z
    .string()
    .trim()
    .min(2, 'Slug must be at least 2 characters')
    .max(60, 'Slug cannot exceed 60 characters')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug can only contain lowercase letters, numbers and hyphens'),

  // Description: Optional content with a maximum length of 500 characters.
  description: z.string().trim().max(500, 'Description cannot exceed 500 characters'),

  // Image URL: Allow an empty value or a valid URL.
  imageUrl: z
    .string()
    .trim()
    .refine((value) => value === '' || z.url().safeParse(value).success, 'Please enter a valid image URL'),

  // Category status: Active by default.
  isActive: z.boolean(),
});
