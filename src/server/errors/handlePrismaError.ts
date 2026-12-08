import { Prisma } from '@/generated/prisma/client';

import { AppError } from './AppError';

const UNIQUE_FIELD_MESSAGES: Record<string, string> = {
  slug: 'This slug is already in use. Please choose another slug.',
  sku: 'This SKU already exists. Please enter a different SKU.',
  barcode: 'This barcode already exists. Please enter a different barcode.',
};

function getUniqueField(target: unknown): string | undefined {
  if (!target) return undefined;

  const targets = Array.isArray(target) ? target : [target];

  const normalizedTargets = targets
    .filter((value): value is string => typeof value === 'string')
    .map((value) => value.toLowerCase().split(/[^a-z0-9]+/));

  return Object.keys(UNIQUE_FIELD_MESSAGES).find((field) => normalizedTargets.some((parts) => parts.includes(field)));
}

export function handlePrismaError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002': {
        console.error('[PRISMA P2002 DEBUG]', {
          code: error.code,
          meta: error.meta,
          target: error.meta?.target,
          message: error.message,
        });

        const field = getUniqueField(error.meta?.target);

        console.log('[DETECTED UNIQUE FIELD]', field);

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
          message: 'A record with this information already exists.',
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
