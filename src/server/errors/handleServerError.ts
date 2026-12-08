import { AppError } from './AppError';

export type SafeErrorResponse = {
  success: false;
  error: {
    code: string;
    message: string;
  };
};

const INTERNAL_ERROR_RESPONSE: SafeErrorResponse = {
  success: false,
  error: {
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Something went wrong. Please try again later.',
  },
};

export function handleServerError(error: unknown): SafeErrorResponse {
  if (error instanceof AppError) {
    return {
      success: false,
      error: {
        code: error.code,
        message: error.message,
      },
    };
  }

  // Log unexpected errors on the server only.
  console.error('[SERVER ERROR]', error);

  return INTERNAL_ERROR_RESPONSE;
}
