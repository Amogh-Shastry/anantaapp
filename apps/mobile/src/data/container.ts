import { createContext, useContext } from 'react';
import { USE_MOCKS } from '../lib/env';
import type { Repositories } from './repositories';
import { createMockRepositories } from './mock/mockRepositories';
import { createHttpRepositories } from './http/httpRepositories';

/**
 * Composition root / DI container. Builds the repository set once and exposes
 * it via React context so screens & hooks depend on interfaces, not concretes.
 * Swap the whole data layer (mock ⟷ real API) with a single env flag.
 */
export function buildRepositories(): Repositories {
  return USE_MOCKS ? createMockRepositories() : createHttpRepositories();
}

export const RepositoriesContext = createContext<Repositories | null>(null);

export function useRepositories(): Repositories {
  const repos = useContext(RepositoriesContext);
  if (!repos) {
    throw new Error('useRepositories must be used within <RepositoriesProvider>');
  }
  return repos;
}
