import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import { TanStackDevtools } from '@tanstack/react-devtools';
import { TanStackQueryProvider } from '@/integrations/tanstack-query/root-provider';

// TOAST POP UP ALERT
import { Toaster } from 'sonner';

import appCss from '../styles.css?url';

import Navbar from '@/components/layout/Navbar';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TanStack Start Starter',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-dvh flex-col">
        <TanStackQueryProvider>
          <Navbar />
          {children}
        </TanStackQueryProvider>

        <Toaster
          position="top-right"
          duration={3000}
          closeButton
          theme="light"
          toastOptions={{
            classNames: {
              toast: 'font-sans',
              title: 'font-semibold text-foreground',
              description: 'text-foreground/70',
            },
          }}
        />

        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />

        <Scripts />
      </body>
    </html>
  );
}
