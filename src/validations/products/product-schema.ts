import { z } from 'zod';

// ==========================================
// NUMBER HELPERS
// ==========================================

const requiredNumber = (schema: z.ZodNumber) =>
  z
    .string()
    .trim()
    .min(1, 'This field is required.')
    .refine((value) => Number.isFinite(Number(value)), 'Please enter a valid number.')
    .transform(Number)
    .pipe(schema);

const nullableNumber = (schema: z.ZodNumber) =>
  z
    .string()
    .trim()
    .transform((value) => (value === '' ? null : Number(value)))
    .pipe(schema.nullable());

// ==========================================
// TEXT HELPERS
// ==========================================

const optionalText = (maxLength: number, message: string) =>
  z
    .string()
    .trim()
    .max(maxLength, message)
    .transform((value) => (value === '' ? null : value));

// ==========================================
// PRODUCT SCHEMA
// ==========================================

export const productSchema = z.object({
  // Basic information.
  name: z
    .string()
    .trim()
    .min(2, 'Product name must contain at least 2 characters.')
    .max(100, 'Product name cannot exceed 100 characters.'),

  slug: z
    .string()
    .trim()
    .min(2, 'Slug must contain at least 2 characters.')
    .max(120, 'Slug cannot exceed 120 characters.')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug can only contain lowercase letters, numbers and hyphens.'),

  description: optionalText(2000, 'Description cannot exceed 2000 characters.'),

  sku: z.string().trim().min(2, 'SKU must contain at least 2 characters.').max(50, 'SKU cannot exceed 50 characters.'),

  imageUrl: z
    .string()
    .trim()
    .transform((value) => (value === '' ? null : value))
    .pipe(z.url('Please enter a valid image URL.').nullable()),

  brand: optionalText(100, 'Brand cannot exceed 100 characters.'),

  // Price and inventory.
  price: requiredNumber(
    z.number().positive('Price must be greater than 0.').max(99999999.99, 'Price exceeds the maximum allowed value.'),
  ),

  stock: requiredNumber(z.number().int('Stock must be a whole number.').min(0, 'Stock cannot be negative.')),

  weightGrams: nullableNumber(
    z.number().int('Weight must be a whole number.').positive('Weight must be a positive whole number.'),
  ),

  // Coffee information.
  originCountry: optionalText(100, 'Country cannot exceed 100 characters.'),

  originRegion: optionalText(100, 'Region cannot exceed 100 characters.'),

  beanType: z.enum(['ARABICA', 'ROBUSTA', 'BLEND', 'OTHER']).nullable(),

  roastLevel: z.enum(['LIGHT', 'MEDIUM', 'MEDIUM_DARK', 'DARK']).nullable(),

  processMethod: z.enum(['WASHED', 'NATURAL', 'HONEY', 'ANAEROBIC', 'OTHER']).nullable(),

  tastingNotes: z.array(z.string().trim().min(1)),

  acidity: nullableNumber(
    z.number().int().min(1, 'Acidity must be between 1 and 5.').max(5, 'Acidity must be between 1 and 5.'),
  ),

  body: nullableNumber(
    z.number().int().min(1, 'Body must be between 1 and 5.').max(5, 'Body must be between 1 and 5.'),
  ),

  recommendedMethods: z.array(z.string().trim().min(1)),

  // Admin and SEO.
  costPrice: nullableNumber(
    z
      .number()
      .min(0, 'Cost price cannot be negative.')
      .max(99999999.99, 'Cost price exceeds the maximum allowed value.'),
  ),

  barcode: z
    .string()
    .trim()
    .transform((value) => (value === '' ? null : value))
    .pipe(z.string().max(50, 'Barcode cannot exceed 50 characters.').nullable()),

  lowStockThreshold: requiredNumber(z.number().int().min(0, 'Low stock threshold cannot be negative.')),

  metaTitle: optionalText(70, 'Meta title cannot exceed 70 characters.'),

  metaDescription: optionalText(160, 'Meta description cannot exceed 160 characters.'),

  // Relations and status.
  categoryId: requiredNumber(z.number().int().positive('Please select a category.')),

  isActive: z.boolean(),

  isFeatured: z.boolean(),
});

// ==========================================
// TYPES
// ==========================================

export type ProductFormValues = z.input<typeof productSchema>;

export type ValidatedProductValues = z.output<typeof productSchema>;
