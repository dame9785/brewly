// ==========================================
// PUBLIC – PRODUCT TYPES
// ==========================================

import type { Prisma } from '#/generated/prisma/client';

// Product category information.
export type ProductCategory = {
  name: string;
  slug: string;
};

// Product information exposed to the webshop.
export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  sku: string;
  price: string;
  stock: number;
  imageUrl: string | null;
  brand: string | null;
  weightGrams: number | null;
  isFeatured: boolean;
  category: ProductCategory;
};

// Product data used when creating a new product.
export type CreateProductInput = {
  name: string;
  slug: string;
  description: string | null;
  sku: string;
  price: number;
  stock: number;
  imageUrl: string | null;
  brand: string | null;
  weightGrams: number | null;
  originCountry: string | null;
  originRegion: string | null;
  beanType: 'ARABICA' | 'ROBUSTA' | 'BLEND' | 'OTHER' | null;
  roastLevel: 'LIGHT' | 'MEDIUM' | 'MEDIUM_DARK' | 'DARK' | null;
  processMethod: 'WASHED' | 'NATURAL' | 'HONEY' | 'ANAEROBIC' | 'OTHER' | null;
  tastingNotes: string[];
  acidity: number | null;
  body: number | null;
  recommendedMethods: string[];
  costPrice: number | null;
  barcode: string | null;
  lowStockThreshold: number;
  metaTitle: string | null;
  metaDescription: string | null;
  categoryId: number;
  isActive: boolean;
  isFeatured: boolean;
};

export type CreatedProduct = Omit<Prisma.ProductGetPayload<object>, 'price' | 'costPrice'> & {
  price: string;
  costPrice: string | null;
};

// Product catalog response.
export type ProductCatalog = Product[];

// Single product response.
export type ProductDetails = Product | null;
