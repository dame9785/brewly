import { getActiveProducts, getActiveProductBySlug, createProduct } from '@/server/products/product.repository';
import { handlePrismaError } from '../errors/handlePrismaError';

import type { CreateProductInput } from '@/types/products';
import { Prisma } from '#/generated/prisma/client';

// ==========================================
// PUBLIC – PRODUCT CATALOG
// ==========================================

// Get all active products for the webshop.
export async function getActiveProductsService() {
  try {
    return await getActiveProducts();
  } catch (error) {
    handlePrismaError(error);
  }
}

// Get one active product by slug.
export async function getActiveProductBySlugService(slug: string) {
  try {
    return await getActiveProductBySlug(slug);
  } catch (error) {
    handlePrismaError(error);
  }
}

// Create a new product.
export async function createProductService(data: CreateProductInput) {
  try {
    return await createProduct(data);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      console.error('[PRODUCT CREATE ERROR]', {
        code: error.code,
        meta: error.meta,
        target: error.meta?.target,
        message: error.message,
      });
    } else {
      console.error('[PRODUCT CREATE UNKNOWN ERROR]', error);
    }

    handlePrismaError(error);
  }
}
