import { createMiddleware } from '@tanstack/react-start';

import { handleServerError } from '@/server/errors/handleServerError';

// Centralized error handling for Server Functions.
export const errorHandlingMiddleware = createMiddleware({
  type: 'function',
}).server(async ({ next }) => {
  try {
    return await next();
  } catch (error: unknown) {
    const safeError = handleServerError(error);

    // Create a new error without exposing the original error or its cause.
    throw new Error(safeError.error.message);
  }
});
