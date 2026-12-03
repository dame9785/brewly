import { prisma } from '@/lib/prisma';
import type { ProductCatalog, ProductDetails } from '@/types/products';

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
