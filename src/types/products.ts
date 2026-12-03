// ==========================================
// PUBLIC – PRODUCT TYPES
// ==========================================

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

// Product catalog response.
export type ProductCatalog = Product[];

// Single product response.
export type ProductDetails = Product | null;
