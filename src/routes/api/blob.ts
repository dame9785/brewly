import { createFileRoute } from '@tanstack/react-router';
import { handleUpload } from '@vercel/blob/client';

import { getRequestHeaders } from '@tanstack/react-start/server';
import { auth } from '@/lib/auth/auth';

export const Route = createFileRoute('/api/blob')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const session = await auth.api.getSession({
          headers: getRequestHeaders(),
        });

        if (!session || session.user.role !== 'ADMIN') {
          return new Response('Unauthorized', { status: 401 });
        }

        const body = await request.json();

        const jsonResponse = await handleUpload({
          body,
          request,
          onBeforeGenerateToken: async () => ({
            allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp'],
            maximumSizeInBytes: 5 * 1024 * 1024,
            addRandomSuffix: true,
          }),
        });

        return Response.json(jsonResponse);
      },
    },
  },
});
