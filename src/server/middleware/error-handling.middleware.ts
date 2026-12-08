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

    // Preserve structured error information for the client.
    throw new Error(JSON.stringify(safeError));
  }
});
