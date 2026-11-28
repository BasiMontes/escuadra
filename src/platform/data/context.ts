import { createContext } from 'react';
import type { Repository } from '@platform/domain/repository';

export const RepoContext = createContext<Repository | null>(null);
