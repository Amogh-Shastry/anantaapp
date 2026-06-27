import { QueryClient } from '@tanstack/react-query';

/**
 * Shared React Query client. Tuned for a calm, offline-friendly experience:
 * data stays fresh for a minute and is retried gently.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 30 * 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

/** Centralized query keys to keep cache invalidation consistent. */
export const queryKeys = {
  me: ['me'] as const,
  stats: ['stats'] as const,
  dashboard: ['dashboard'] as const,
  wisdomToday: ['wisdom', 'today'] as const,
  conversations: ['conversations'] as const,
  messages: (id: string) => ['messages', id] as const,
  journal: ['journal'] as const,
  meditations: ['meditations'] as const,
};
