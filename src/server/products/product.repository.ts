import { prisma } from '@/lib/prisma';
import type { ProductCatalog } from '@/types/products';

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
