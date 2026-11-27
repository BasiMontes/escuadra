import type { Repository } from '@platform/domain/repository';
import type { ReactNode } from 'react';
import { createMockRepository } from '@adapters/mock/mockRepository';
import { RepoContext } from '@platform/data/context';
import { useState } from 'react';

/**
 * Proporciona la fuente de datos a toda la app.
 * Por defecto usa los datos de ejemplo; los tests pueden pasar su propio repositorio.
 */
export function DataProvider({ children, repository }: { children: ReactNode, repository?: Repository }) {
  const [repo] = useState<Repository>(() => repository ?? createMockRepository());
  return <RepoContext.Provider value={repo}>{children}</RepoContext.Provider>;
}
