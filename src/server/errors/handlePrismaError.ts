import { Prisma } from '@/generated/prisma/client';

import { AppError } from './AppError';

export function handlePrismaError(error: unknown): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      // Unique constraint violation.
      case 'P2002':
        throw new AppError({
          statusCode: 409,
          code: 'CONFLICT',
          message: 'A record with this information already exists.',
        });

      // Record not found.
      case 'P2025':
        throw new AppError({
          statusCode: 404,
          code: 'NOT_FOUND',
          message: 'The requested record could not be found.',
        });

      // Foreign key constraint violation.
      case 'P2003':
        throw new AppError({
          statusCode: 409,
          code: 'CONFLICT',
          message: 'This operation cannot be completed because the record is being used elsewhere.',
        });
    }
  }

  // Unknown errors are handled by the global error handler.
  throw error;
}
