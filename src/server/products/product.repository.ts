import { prisma } from '@/lib/prisma';
import type { ProductCatalog, ProductDetails, CreateProductInput } from '@/types/products';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

// Get all active products, including their category.
export async function getActiveProducts(): Promise<ProductCatalog> {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
    },
    include: {
      category: {
        select: {
          name: true,
          slug: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return products.map((product) => ({
    ...product,
    price: product.price.toString(),
  }));
}

// Get one active product by slug, including its category.
export async function getActiveProductBySlug(slug: string): Promise<ProductDetails> {
  const product = await prisma.product.findFirst({
    where: {
      slug,
      isActive: true,
    },
    include: {
      category: {
        select: {
          name: true,
          slug: true,
        },
      },
    },
  });

  if (!product) {
    return null;
  }

  return {
    ...product,
    price: product.price.toString(),
  };
}

// Create a new product.
export async function createProduct(data: CreateProductInput) {
  const product = await prisma.product.create({
    data: {
      ...data,
      description: data.description || null,
      imageUrl: data.imageUrl || null,
      brand: data.brand || null,
      originCountry: data.originCountry || null,
      originRegion: data.originRegion || null,
      barcode: data.barcode || null,
      metaTitle: data.metaTitle || null,
      metaDescription: data.metaDescription || null,
    },
  });

  return {
    ...product,
    price: product.price.toString(),
    costPrice: product.costPrice?.toString() ?? null,
  };
}

// Get all products, including their category (ADMIN ONLY).
export async function getAllProducts() {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
    },
    include: {
      category: {
        select: {
          name: true,
          slug: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return products.map((product) => ({
    ...product,
    price: product.price.toString(),
    costPrice: product.costPrice?.toString() ?? null,
  }));
}
