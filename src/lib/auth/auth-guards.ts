import { getRequestHeaders } from '@tanstack/react-start/server';

import { auth } from '@/lib/auth/auth';
import { AppError } from '@/server/errors/AppError';

// Require an authenticated user.
export async function requireAuth() {
  const session = await auth.api.getSession({
    headers: getRequestHeaders(),
  });

  if (!session) {
    throw new AppError({
      statusCode: 401,
      code: 'UNAUTHORIZED',
      message: 'Please log in to continue.',
    });
  }

  return session;
}

// Require ADMIN access.
export async function requireAdmin() {
  const session = await requireAuth();

  if (session.user.role !== 'ADMIN') {
    throw new AppError({
      statusCode: 403,
      code: 'FORBIDDEN',
      message: 'You do not have permission to perform this action.',
    });
  }

  return session;
}
