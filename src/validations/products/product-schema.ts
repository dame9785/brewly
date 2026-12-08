import { z } from 'zod';

// Converts form values into numbers and rejects empty values.
const requiredNumber = (schema: z.ZodNumber) =>
  z.preprocess((value) => {
    if (value === '' || value === null || value === undefined) {
      return Number.NaN;
    }

    return Number(value);
  }, schema);

// Converts empty form values into null.
const nullableNumber = (schema: z.ZodNumber) =>
  z.preprocess((value) => {
    if (value === '' || value === null || value === undefined) {
      return null;
    }

    return Number(value);
  }, schema.nullable());

/*
.name trims unwanted whitespace and ensures the product name contains between 2 and 100 characters.
.slug trims whitespace, limits the length and ensures the slug contains only lowercase letters, numbers and hyphens.
.description trims unwanted whitespace and limits the product description to 2000 characters.
.sku trims whitespace and ensures the product SKU contains between 2 and 50 characters.
.price converts the form value into a positive number.
.stock converts the form value into a non-negative integer.
.imageUrl trims unwanted whitespace from the image URL.
.brand trims whitespace and limits the brand name to 100 characters.
.weightGrams allows null values or requires a positive integer representing the product weight in grams.
.originCountry trims unwanted whitespace from the country of origin.
.originRegion trims unwanted whitespace from the region of origin.
.beanType allows null values or validates the bean type against the supported options.
.roastLevel allows null values or validates the roast level against the supported options.
.processMethod allows null values or validates the coffee processing method against the supported options.
.tastingNotes validates an array of tasting notes and ensures each entry contains at least one non-empty character.
.acidity allows null values or requires an integer between 1 and 5.
.body allows null values or requires an integer between 1 and 5.
.recommendedMethods validates an array of brewing methods and ensures each entry contains at least one non-empty character.
.costPrice allows null values or requires a non-negative number representing the product's purchase cost.
.barcode trims unwanted whitespace from the product barcode.
.lowStockThreshold ensures the low-stock threshold is a non-negative integer.
.metaTitle trims whitespace and limits the SEO title to 70 characters.
.metaDescription trims whitespace and limits the SEO description to 160 characters.
.categoryId ensures the product is assigned to a valid positive category ID.
.isActive ensures the product's active status is a boolean value.
.isFeatured ensures the product's featured status is a boolean value.
*/

// Product validation schema.
export const productSchema = z.object({
  // Basic information.
  name: z.string().trim().min(2).max(100),

  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  description: z.string().trim().max(2000),

  sku: z.string().trim().min(2).max(50),

  imageUrl: z.string().trim(),

  brand: z.string().trim().max(100),

  // Price and inventory.
  price: requiredNumber(z.number().positive()),

  stock: requiredNumber(z.number().int().min(0)),

  weightGrams: nullableNumber(z.number().int().positive()),

  // Coffee information.
  originCountry: z.string().trim(),

  originRegion: z.string().trim(),

  beanType: z.enum(['ARABICA', 'ROBUSTA', 'BLEND', 'OTHER']).nullable(),

  roastLevel: z.enum(['LIGHT', 'MEDIUM', 'MEDIUM_DARK', 'DARK']).nullable(),

  processMethod: z.enum(['WASHED', 'NATURAL', 'HONEY', 'ANAEROBIC', 'OTHER']).nullable(),

  tastingNotes: z.array(z.string().trim().min(1)),

  acidity: nullableNumber(z.number().int().min(1).max(5)),

  body: nullableNumber(z.number().int().min(1).max(5)),

  recommendedMethods: z.array(z.string().trim().min(1)),

  // Admin and SEO.
  costPrice: nullableNumber(z.number().min(0)),

  barcode: z.string().trim(),

  lowStockThreshold: requiredNumber(z.number().int().min(0)),

  metaTitle: z.string().trim().max(70),

  metaDescription: z.string().trim().max(160),

  // Relations and status.
  categoryId: requiredNumber(z.number().int().positive()),

  isActive: z.boolean(),

  isFeatured: z.boolean(),
});
