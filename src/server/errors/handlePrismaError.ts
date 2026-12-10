import { Prisma } from '@/generated/prisma/client';

import { AppError } from './AppError';

const UNIQUE_FIELD_MESSAGES: Record<string, string> = {
  slug: 'This slug is already in use. Please choose another slug.',
  sku: 'This SKU already exists. Please enter a different SKU.',
  barcode: 'This barcode already exists. Please enter a different barcode.',
};

function getUniqueField(error: Prisma.PrismaClientKnownRequestError): string | undefined {
  const searchableError = JSON.stringify({
    target: error.meta?.target,
    meta: error.meta,
    message: error.message,
  }).toLowerCase();

  return Object.keys(UNIQUE_FIELD_MESSAGES).find((field) => {
    const pattern = new RegExp(`(^|[^a-z0-9])${field}([^a-z0-9]|$)`);
    return pattern.test(searchableError);
  });
}

export function handlePrismaError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002': {
        console.error('[PRISMA UNIQUE CONSTRAINT]', {
          meta: error.meta,
          message: error.message,
        });

        const field = getUniqueField(error);

        console.error('[DETECTED UNIQUE FIELD]', field);

        if (field) {
          throw new AppError({
            statusCode: 409,
            code: 'CONFLICT',
            message: UNIQUE_FIELD_MESSAGES[field],
            field,
          });
        }

        throw new AppError({
          statusCode: 409,
          code: 'CONFLICT',
          message: 'A unique field already exists, but the field could not be identified.',
        });
      }

      case 'P2025':
        throw new AppError({
          statusCode: 404,
          code: 'NOT_FOUND',
          message: 'The requested record could not be found.',
        });

      case 'P2003':
        throw new AppError({
          statusCode: 409,
          code: 'CONFLICT',
          message: 'This operation cannot be completed because the record is being used elsewhere.',
        });
    }
  }

  throw error;
}
