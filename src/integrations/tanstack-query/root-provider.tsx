import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

type Props = {
  children: React.ReactNode;
};

export function TanStackQueryProvider({ children }: Props) {
  // Initialize a single QueryClient instance with default query settings.
  // - staleTime: Data is considered fresh for 5 minutes.
  // - gcTime: Inactive cached data is kept for 10 minutes.
  // - retry: Retry failed queries once.
  // - refetchOnWindowFocus: Disable automatic refetching when the browser regains focus.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            gcTime: 1000 * 60 * 10,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
